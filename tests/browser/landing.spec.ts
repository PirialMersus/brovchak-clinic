import { test, expect } from "@playwright/test";
const landing = "/brovchak-clinic/";
test.beforeEach(async ({ context }) => {
  await context.route(
    /https:\/\/(?:www\.)?(youtube-nocookie\.com|youtube\.com|maps\.google\.com|google\.com)\//,
    (route) =>
      route.fulfill({
        status: 200,
        contentType: "text/html",
        body: "<html><title>Test of official embed only</title><body>Embed destination</body></html>",
      }),
  );
  await context.route("https://t.me/**", (route) =>
    route.fulfill({ status: 200, contentType: "text/plain", body: "No external message sent" }),
  );
});
test("all original sections, images and local works navigation", async ({ page }, info) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto(landing);
  await expect(page.locator("main section")).toHaveCount(9);
  await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
  await expect(page.locator("html")).toHaveAttribute("lang", "uk");
  await page.getByRole("link", { name: "Переглянути роботи клініки" }).click();
  await expect(page).toHaveURL(/#portfolio$/);
  const localImages = page.locator("#portfolio img");
  await expect(localImages).toHaveCount(4);
  await expect
    .poll(() =>
      localImages.evaluateAll((imgs) =>
        imgs.every(
          (i) => (i as HTMLImageElement).complete && (i as HTMLImageElement).naturalWidth > 0,
        ),
      ),
    )
    .toBe(true);
  await page.getByRole("button", { name: "Вініри", exact: true }).click();
  await expect(localImages).toHaveCount(1);
  await page.getByRole("button", { name: "Всі роботи", exact: true }).click();
  await expect(localImages).toHaveCount(4);
  await page.locator("#team").scrollIntoViewIfNeeded();
  await expect(page.locator("#team img")).toHaveCount(3);
  await expect
    .poll(() =>
      page
        .locator("#team img")
        .evaluateAll((imgs) =>
          imgs.every(
            (i) => (i as HTMLImageElement).complete && (i as HTMLImageElement).naturalWidth > 0,
          ),
        ),
    )
    .toBe(true);
  await page.locator("#services").scrollIntoViewIfNeeded();
  await page.getByRole("button", { name: "Дитяча стоматологія", exact: true }).click();
  await expect(page.getByText("Герметизація фісур", { exact: true })).toBeVisible();
  await page.getByText("Орієнтовні ціни на популярні послуги").click();
  await expect(
    page
      .locator("dl div")
      .filter({ has: page.getByText("Професійна гігієна", { exact: true }) })
      .getByText("2 500 грн", { exact: true }),
  ).toBeVisible();
  await page.getByText("Орієнтовні ціни на популярні послуги").click();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(
    true,
  );
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await page.waitForTimeout(2000);
  await page.screenshot({ path: info.outputPath("hero.png") });
  expect(errors).toEqual([]);
});
test("all eleven original video cards open locally and close", async ({ page }) => {
  await page.goto(landing);
  const cards = page.locator("#testimonials button[aria-label^='Відкрити відео']");
  await expect(cards).toHaveCount(11);
  for (let i = 0; i < 11; i++) {
    await cards.nth(i).click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await expect(page.getByRole("dialog").locator("iframe")).toHaveAttribute(
      "src",
      /^https:\/\/www.youtube-nocookie.com\/embed\/[\w-]{11}$/,
    );
    await page.getByRole("button", { name: "Закрити відео" }).click();
    await expect(page.getByRole("dialog")).toHaveCount(0);
  }
  await page.getByRole("button", { name: /Текстові відгуки/ }).click();
  await expect(page.locator("#testimonials").getByText("Мария", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: /Відеовідгуки/ }).click();
  await expect(cards).toHaveCount(11);
});
test("two new official route video players", async ({ page }) => {
  await page.goto(landing);
  for (const [station, id] of [
    ["Деміївська", "ma02KPaZ8ZE"],
    ["Голосіївська", "WhLOMjmi63o"],
  ]) {
    const button = page.getByRole("button", { name: `Як дістатися від м. ${station} ▶` });
    await button.click();
    await expect(page.locator(`iframe[src$="/${id}"]`)).toHaveCount(1);
    await page.getByRole("button", { name: "Сховати відео" }).click();
    await expect(page.locator(`iframe[src$="/${id}"]`)).toHaveCount(0);
  }
});
test("quick booking invalid then verified draft and no delivery", async ({ page, context }) => {
  await page.goto(landing);
  const form = page.locator("#hero form");
  const submit = form.getByRole("button", { name: "Записатися на прийом" });
  await submit.click();
  await expect(form.getByLabel("Ім'я *")).toBeFocused();
  await form.getByLabel("Ім'я *").fill("Тест Олена");
  await form.getByLabel("Телефон *").fill("067 123 45 67");
  await form.getByLabel("Оберіть послугу *").selectOption("Консультація");
  await submit.click();
  await expect(page.getByRole("status")).toContainText("Заявку ще не надіслано.");
  const link = page.getByRole("link", { name: "Відкрити Telegram для запису" });
  const url = new URL((await link.getAttribute("href")) ?? "");
  expect(url.origin + url.pathname).toBe("https://t.me/Brovchak_clinic");
  expect(url.searchParams.get("text")).toContain("+380671234567");
  const pending = context.waitForEvent("page");
  await link.click();
  const popup = await pending;
  await popup.waitForLoadState();
  await expect(popup.locator("body")).toHaveText("No external message sent");
  await popup.close();
  await page.getByRole("button", { name: "Змінити дані" }).click();
  await expect(form.getByLabel("Ім'я *")).toHaveValue("Тест Олена");
});
test("advanced booking validates day, available window, date change and draft", async ({
  page,
}) => {
  await page.goto(landing);
  await page.getByRole("button", { name: "Обрати дату/час" }).click();
  const form = page.locator("#hero form");
  await form.getByLabel("Ім'я *").fill("Тест Олена");
  await form.getByLabel("Телефон *").fill("0671234567");
  await form.getByLabel("Оберіть послугу *").selectOption("Консультація");
  await form.getByLabel("Дата *").fill("2030-01-06");
  await form.getByRole("button", { name: "Підготувати запис на час" }).click();
  await expect(form.getByLabel("Дата *")).toBeFocused();
  await form.getByLabel("Дата *").fill("2030-01-05");
  expect(await form.getByLabel("Час *").locator("option").count()).toBe(13);
  await form.getByLabel("Час *").selectOption("14:30");
  await form.getByLabel("Дата *").fill("2030-01-07");
  await expect(form.getByLabel("Час *")).toHaveValue("");
  await form.getByLabel("Час *").selectOption("20:30");
  await form.getByRole("button", { name: "Підготувати запис на час" }).click();
  await expect(page.getByRole("status")).toContainText("2030-01-07, 20:30");
});

test("expanded official content, warranties and patient form links", async ({ page }) => {
  await page.goto(landing);
  await page.getByText("Орієнтовні ціни на популярні послуги", { exact: true }).click();
  const prices = page.locator("#services details dl");
  await expect(prices.locator("dt")).toHaveCount(78);
  await page.getByText("Ортодонтія", { exact: true }).click();
  await expect(
    prices
      .locator("div")
      .filter({ has: page.getByText("Елайнери: до 10 пар кап", { exact: true }) })
      .getByText("Уточнюйте"),
  ).toBeVisible();
  await page.getByText("Орієнтовні ціни на популярні послуги", { exact: true }).click();
  await page.getByText("Гарантії на стоматологічні роботи", { exact: true }).click();
  await expect(page.locator("#why-us dl dt")).toHaveCount(6);
  await expect(page.getByText("Не передбачено", { exact: true })).toBeVisible();
  await page.getByText("Навчання та професійні сертифікати (8)", { exact: true }).click();
  await expect(page.locator("#team article")).toHaveCount(8);
  await expect(page.getByText("Guided Biofilm Therapy", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: /Текстові відгуки/ }).click();
  await expect(page.getByLabel("Огляд опублікованих відгуків")).toContainText("44");
  await expect(page.getByRole("link", { name: /Анкета дорослого пацієнта/ })).toHaveAttribute(
    "href",
    "https://brovchak-clinic.com.ua/anketa-pacziyenta/",
  );
  await expect(page.getByRole("link", { name: /Анкета пацієнта до 18 років/ })).toHaveAttribute(
    "href",
    "https://brovchak-clinic.com.ua/anketa-pacziyenta-copy/",
  );
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(
    true,
  );
});
