import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { mkdir, writeFile } from "node:fs/promises";
import { chromium, firefox, webkit } from "playwright";

const port = Number(process.env.RESPONSIVE_TEST_PORT || 4393);
const url = `http://127.0.0.1:${port}/brovchak-clinic/`;
const output = "responsive-results";
const server = spawn(process.execPath, ["scripts/preview.mjs"], {
  env: { ...process.env, PORT: String(port) },
  stdio: "ignore",
});
const selected = process.argv.find((arg) => arg.startsWith("--browser="))?.split("=")[1];
const allBrowsers =
  process.argv.includes("--all-browsers") || selected
    ? [
        ["Chromium", chromium, { channel: "chrome" }],
        ["WebKit", webkit, {}],
        ["Firefox", firefox, {}],
      ]
    : [["Chromium", chromium, { channel: "chrome" }]];
const browsers = selected
  ? allBrowsers.filter(([name]) => name.toLowerCase() === selected.toLowerCase())
  : allBrowsers;
const widths = [
  320, 360, 375, 390, 414, 430, 479, 480, 481, 540, 600, 640, 767, 768, 769, 820, 912, 1023, 1024,
  1025, 1100, 1200, 1263, 1264, 1265, 1280, 1366, 1440, 1536, 1600, 1920, 2048, 2560,
];
const sizeCases = [
  ...widths.map((width) => ({ width, height: width < 768 ? 844 : 960, scale: 1 })),
  ...[
    [568, 320],
    [667, 375],
    [844, 390],
    [1024, 600],
  ].map(([width, height]) => ({ width, height, scale: 1 })),
  ...[1.25, 1.5, 2].flatMap((scale) =>
    [
      [320, 640],
      [390, 844],
      [768, 1024],
      [1440, 960],
      [2560, 1440],
    ].map(([width, height]) => ({ width, height, scale })),
  ),
];
const groups = [
  "header [class*='headerContainer']",
  "header [class*='headerActions']",
  "header [class*='nav']",
  "#hero [class*='heroContent']",
  "#hero [class*='trustBadges']",
  "#hero [class*='heroActions']",
  "#hero [class*='tabToggle']",
  "#hero [class*='formRow']",
  "#why-us [class*='grid']",
  "#why-us dl div",
  "#services [class*='servicesContainer']",
  "#services [class*='servicesGrid']",
  "#services dl div",
  "#team [class*='teamGrid']",
  "#team [class*='credentialGrid']",
  "#team [class*='badges']",
  "#portfolio [class*='portfolioGrid']",
  "#portfolio [class*='filterContainer']",
  "#testimonials [class*='reviewsGrid']",
  "#testimonials [class*='textReviewsGrid']",
  "#testimonials [class*='tabsContainer']",
  "#testimonials [class*='textReviewHeader']",
  "#contacts [class*='locationContainer']",
  "#contacts [class*='contactGrid']",
  "#contacts [class*='contactItem']",
  "footer [class*='footerContainer']",
  "footer [class*='social']",
  "footer [class*='contact_']",
  "#faq [class*='faqList']",
];
const boundaries = [
  "header [class*='logo']",
  "header [class*='navLink']",
  "#hero [class*='heroContent']",
  "#hero [class*='formCard']",
  "#why-us [class*='card']",
  "#why-us dl div",
  "#services [class*='serviceCard']",
  "#services dl div",
  "#team [class*='doctorCard']",
  "#team [class*='credentialCard']",
  "#portfolio [class*='portfolioItem']",
  "#testimonials [class*='reviewCard']",
  "#testimonials [class*='textReviewCard']",
  "#testimonials aside",
  "#contacts [class*='contactItem']",
  "#contacts [class*='locationCard']",
  "#faq [class*='faqItem']",
  "footer [class*='column']",
  "footer [class*='contact_']",
  "footer [class*='bottom']",
  "[class*='ctaContent']",
];
const findings = [];
const unavailable = [];
const checked = [];
async function bounded(promise, label, ms = 12000) {
  let timer;
  try {
    return await Promise.race([
      promise,
      new Promise((_, reject) => {
        timer = setTimeout(() => reject(new Error(`${label} timed out`)), ms);
      }),
    ]);
  } finally {
    clearTimeout(timer);
  }
}
async function settle(page) {
  await page.evaluate(() =>
    Promise.race([
      new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))),
      new Promise((done) => setTimeout(done, 80)),
    ]),
  );
}
async function layout(page, testCase, kind, engine) {
  await page.setViewportSize({ width: testCase.width, height: testCase.height });
  await page.evaluate((scale) => {
    document.documentElement.style.fontSize = `${16 * scale}px`;
    window.scrollTo(0, 0);
  }, testCase.scale);
  await settle(page);
  const issues = await page.evaluate(
    ({ groups, boundaries }) => {
      const problems = [];
      const seen = new Set();
      const add = (message) => {
        if (!seen.has(message)) {
          seen.add(message);
          problems.push(message);
        }
      };
      const rect = (el) => el.getBoundingClientRect();
      const visible = (el) => {
        const r = rect(el);
        return r.width > 0.1 && r.height > 0.1 && getComputedStyle(el).visibility !== "hidden";
      };
      const label = (el) =>
        `${el.tagName.toLowerCase()}.${String(el.className).split(" ")[0].slice(0, 54)}`;
      const intersects = (a, b) =>
        Math.min(a.right, b.right) - Math.max(a.left, b.left) > 2 &&
        Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 2;
      if (
        document.documentElement.scrollWidth > innerWidth + 1 ||
        document.body.scrollWidth > innerWidth + 1
      ) {
        add(
          `viewport overflow ${document.documentElement.scrollWidth}/${document.body.scrollWidth} > ${innerWidth}`,
        );
        for (const node of document.querySelectorAll("main * , footer *, header *")) {
          if (
            !visible(node) ||
            node.closest("[class*='categoryNav'],[class*='decoration'],[class*='bgGradient']")
          )
            continue;
          const r = rect(node);
          if (r.right > innerWidth + 2 || r.left < -2)
            add(`overflowing element ${label(node)} ${Math.round(r.left)}..${Math.round(r.right)}`);
        }
      }
      for (const selector of groups) {
        for (const group of document.querySelectorAll(selector)) {
          if (!visible(group)) continue;
          const b = rect(group);
          if (b.left < -1 || b.right > innerWidth + 1)
            add(`outside viewport: ${selector} ${Math.round(b.left)}..${Math.round(b.right)}`);
          const children = [...group.children].filter(visible);
          for (let i = 0; i < children.length; i++) {
            const a = rect(children[i]);
            if (a.left < b.left - 2 || a.right > b.right + 2)
              add(`child outside ${selector}: ${label(children[i])}`);
            for (let j = i + 1; j < children.length; j++) {
              if (intersects(a, rect(children[j])))
                add(`collision ${selector}: ${label(children[i])} / ${label(children[j])}`);
            }
          }
        }
      }
      for (const selector of boundaries) {
        for (const section of document.querySelectorAll(selector)) {
          if (!visible(section)) continue;
          const parent = rect(section);
          if (parent.left < -1 || parent.right > innerWidth + 1)
            add(`bounds outside viewport: ${selector}`);
          if (
            getComputedStyle(section).overflowX !== "auto" &&
            section.scrollWidth > section.clientWidth + 2
          )
            add(`internal overflow ${selector}: ${section.scrollWidth} > ${section.clientWidth}`);
          const walker = document.createTreeWalker(section, NodeFilter.SHOW_TEXT);
          while (walker.nextNode()) {
            const text = walker.currentNode;
            if (!text.textContent?.trim() || !text.parentElement || !visible(text.parentElement))
              continue;
            const range = document.createRange();
            range.selectNodeContents(text);
            for (const r of range.getClientRects()) {
              if (r.width < 1 || r.height < 1) continue;
              if (r.left < parent.left - 2 || r.right > parent.right + 2)
                add(`text clips ${selector}: ${label(text.parentElement)}`);
            }
          }
        }
      }
      const headerBar = document.querySelector("[data-header-bar]");
      const hero = document.querySelector("#hero [class*='heroContent']");
      if (headerBar && hero && scrollY < 5 && rect(hero).top < rect(headerBar).bottom - 1) {
        add("hero content starts underneath header");
      }
      const email = document.querySelector("#contacts a[href^='mailto:']");
      const emailTile = email?.closest("[class*='contactItem']");
      const icon = document
        .querySelector("#contacts a[href^='https://t.me/']")
        ?.closest("[class*='contactItem']")
        ?.querySelector("[class*='contactIcon']");
      if (email && emailTile && icon && visible(email) && visible(icon)) {
        const range = document.createRange();
        range.selectNodeContents(email);
        for (const r of range.getClientRects()) {
          if (intersects(r, rect(icon))) add("email overlaps Telegram icon");
          if (r.right > rect(emailTile).right + 1 || r.left < rect(emailTile).left - 1)
            add("email outside its own tile");
        }
      }
      const importantButtons = document.querySelectorAll(
        "header button, #hero button, #services button, #portfolio button, #testimonials button, #faq button, footer button, footer [class*='socialLink']",
      );
      for (const button of importantButtons) {
        if (!visible(button)) continue;
        const r = rect(button);
        if (r.width < 24 || r.height < 24)
          add(`small target ${label(button)} ${Math.round(r.width)}x${Math.round(r.height)}`);
      }
      return problems;
    },
    { groups, boundaries },
  );
  const id = `${engine} ${kind} ${testCase.width}x${testCase.height} text ${testCase.scale * 100}%`;
  checked.push(id);
  if (issues.length) findings.push({ id, issues });
}
async function contrast(page) {
  return page.evaluate(() => {
    const failures = [];
    const luminance = (rgb) => {
      const v = rgb
        .map((c) => c / 255)
        .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
      return v[0] * 0.2126 + v[1] * 0.7152 + v[2] * 0.0722;
    };
    const rgb = (text) => (text.match(/\d+(?:\.\d+)?/g) ?? []).slice(0, 3).map(Number);
    const backgrounds = (root) =>
      (getComputedStyle(root).backgroundImage.match(/rgba?\([^)]+\)/g) ?? []).map(rgb);
    for (const [root, selector] of [
      ["#contacts [class*='contactInfo']", "h4,p,a"],
      [
        "footer",
        "p,h4,a:not([class*='socialLink']),button,[class*='logoName'],[class*='logoTagline']",
      ],
      ["[class*='ctaSection']", "h2,h3,p,[class*='phoneLink'] a,[class*='patientForms'] a"],
    ]) {
      const element = document.querySelector(root);
      if (!element) {
        failures.push(`missing ${root}`);
        continue;
      }
      const bg = backgrounds(element);
      if (!bg.length) {
        failures.push(`missing gradient in ${root}`);
        continue;
      }
      for (const node of element.querySelectorAll(selector)) {
        const style = getComputedStyle(node);
        const foreground = rgb(style.color);
        const opacity = Number(style.opacity);
        if (foreground.length !== 3) continue;
        const ratio = Math.min(
          ...bg.map((b) => {
            const blended = foreground.map((f, i) => f * opacity + b[i] * (1 - opacity));
            const a = luminance(blended),
              c = luminance(b);
            return (Math.max(a, c) + 0.05) / (Math.min(a, c) + 0.05);
          }),
        );
        if (ratio < 4.5) failures.push(`${root} ${node.tagName} contrast ${ratio.toFixed(2)}`);
      }
    }
    return failures;
  });
}
async function mobileNavigation(page, engine) {
  for (const [width, height, scale] of [
    [320, 568, 1],
    [390, 844, 1],
    [568, 320, 1],
    [768, 1024, 1],
    [1024, 600, 1],
    [1440, 960, 2],
  ]) {
    await page.setViewportSize({ width, height });
    await page.evaluate((factor) => {
      document.documentElement.style.fontSize = `${factor * 16}px`;
      window.scrollTo({ top: 0, behavior: "instant" });
    }, scale);
    await settle(page);
    const toggle = page.getByRole("button", { name: "Відкрити меню" });
    await toggle.click();
    const menu = page
      .locator("header [class*='mobileMenu']")
      .filter({ has: page.getByRole("button", { name: "Контакти", exact: true }) })
      .first();
    await menu.waitFor({ state: "visible" });
    await page.waitForTimeout(350);
    const result = await menu.evaluate((el) => {
      const r = el.getBoundingClientRect();
      const links = [...el.querySelectorAll("button,a")];
      return (
        r.left >= -1 &&
        r.right <= innerWidth + 1 &&
        r.top >= 0 &&
        r.bottom <= innerHeight + 1 &&
        links.length === 9 &&
        links.every((link) => link.getBoundingClientRect().height >= 24) &&
        (el.scrollHeight <= el.clientHeight + 1 || getComputedStyle(el).overflowY === "auto")
      );
    });
    const id = `${engine} mobile navigation ${width}x${height} ${scale * 100}%`;
    checked.push(id);
    if (!result) findings.push({ id, issues: ["menu not reachable within viewport"] });
    await menu.getByRole("button", { name: "Контакти", exact: true }).click();
    await menu.waitFor({ state: "detached" });
  }
}
async function routeVideos(page, engine) {
  for (const [width, height] of [
    [320, 568],
    [568, 320],
    [768, 1024],
    [1440, 960],
  ]) {
    await page.setViewportSize({ width, height });
    await page.evaluate(() => {
      document.documentElement.style.fontSize = "16px";
    });
    await page.getByRole("button", { name: "Як дістатися від м. Деміївська ▶" }).click();
    const player = page.locator("iframe[src$='/ma02KPaZ8ZE']");
    await player.waitFor({ state: "visible" });
    const result = await player.evaluate((el) => {
      const r = el.getBoundingClientRect();
      return r.left >= 0 && r.right <= innerWidth + 1 && r.width >= 100 && r.height >= 75;
    });
    const id = `${engine} route video ${width}x${height}`;
    checked.push(id);
    if (!result) findings.push({ id, issues: ["route video overflows"] });
    await page.getByRole("button", { name: "Сховати відео" }).click();
    await player.waitFor({ state: "detached" });
  }
}
async function dialogs(page, engine) {
  await page.getByRole("button", { name: /Відеовідгуки/ }).click();
  for (const caseSize of [
    [320, 568],
    [568, 320],
    [390, 844],
    [1440, 960],
  ]) {
    for (const index of [0, 9]) {
      await page.setViewportSize({ width: caseSize[0], height: caseSize[1] });
      await page.evaluate(() => {
        document.documentElement.style.fontSize = "16px";
      });
      await page.locator("#testimonials button[aria-label^='Відкрити відео']").nth(index).click();
      const dialog = page.getByRole("dialog");
      await dialog.waitFor();
      await settle(page);
      const result = await dialog.evaluate((el) => {
        const r = el.getBoundingClientRect();
        const button = el.querySelector("button").getBoundingClientRect();
        const frame = el.querySelector("iframe").getBoundingClientRect();
        return (
          r.left >= -1 &&
          r.right <= innerWidth + 1 &&
          r.top >= -1 &&
          r.bottom <= innerHeight + 1 &&
          button.left >= 0 &&
          button.right <= innerWidth &&
          button.top >= 0 &&
          button.bottom <= innerHeight &&
          frame.width > 100 &&
          frame.height > 70
        );
      });
      const id = `${engine} dialog ${caseSize.join("x")} card ${index}`;
      checked.push(id);
      if (!result) findings.push({ id, issues: ["dialog or close control clipped"] });
      await page.getByRole("button", { name: "Закрити відео" }).click();
      await dialog.waitFor({ state: "detached" });
    }
  }
}
try {
  await mkdir(output, { recursive: true });
  for (let i = 0; i < 50; i++) {
    try {
      if ((await fetch(url)).ok) break;
    } catch {}
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  for (const [name, type, options] of browsers) {
    console.log(name, "launch");
    const browser = await type.launch({ ...options, timeout: 15000 });
    console.log(name, "new page");
    let page;
    try {
      page = await bounded(
        browser.newPage({ viewport: { width: 1440, height: 960 }, reducedMotion: "reduce" }),
        `${name} newPage`,
      );
    } catch (error) {
      unavailable.push({ name, reason: error.message });
      console.error(error.message);
      await bounded(browser.close(), `${name} close`, 3000).catch(() => {});
      continue;
    }
    page.setDefaultTimeout(12000);
    page.setDefaultNavigationTimeout(12000);
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.route(
      /https:\/\/(?:www\.)?(?:youtube-nocookie\.com|youtube\.com|maps\.google\.com|google\.com)\//,
      (route) => route.fulfill({ contentType: "text/html", body: "<html>Embed UI test</html>" }),
    );
    await page.route(/https:\/\/img\.youtube\.com\//, (route) => route.abort());
    console.log(name, "navigation");
    await page.goto(url, { waitUntil: "domcontentloaded" });
    console.log(name, "loaded");
    await page.evaluate(() =>
      Promise.race([document.fonts.ready, new Promise((done) => setTimeout(done, 1000))]),
    );
    console.log(name, "opening details");
    await page.locator("#why-us details summary").click();
    await page.locator("#team details summary").click();
    await page.locator("#services > div > details > summary").click();
    await page.evaluate(() =>
      document.querySelectorAll("#services details details").forEach((el) => {
        el.open = true;
      }),
    );
    console.log(name, "video matrix");
    for (const testCase of sizeCases) await layout(page, testCase, "video", name);
    await page.getByRole("button", { name: /Текстові відгуки/ }).click();
    await page.getByRole("button", { name: "Обрати дату/час" }).click();
    console.log(name, "text/advanced matrix");
    for (const testCase of sizeCases) await layout(page, testCase, "text/advanced", name);
    const ratios = await contrast(page);
    checked.push(`${name} contrast`);
    if (ratios.length) findings.push({ id: `${name} contrast`, issues: ratios });
    console.log(name, "menus and media");
    await mobileNavigation(page, name);
    await routeVideos(page, name);
    await dialogs(page, name);
    if (errors.length) findings.push({ id: `${name} uncaught errors`, issues: errors });
    if (name === "Chromium") {
      await page.getByRole("button", { name: "Швидкий запис" }).click();
      await page.evaluate(() =>
        document.querySelectorAll("main details").forEach((el) => {
          el.open = false;
        }),
      );
      for (const width of [320, 390, 768, 1024, 1280, 1440, 1920]) {
        await page.setViewportSize({ width, height: width < 768 ? 844 : 960 });
        await page.evaluate(() => {
          document.documentElement.style.fontSize = "16px";
        });
        for (const [section, selector] of [
          ["contact", "#contacts [class*='contactInfo']"],
          ["footer", "footer"],
          ["header", "header"],
        ]) {
          await page.locator("header").evaluate((el, hide) => {
            el.style.visibility = hide ? "hidden" : "";
          }, section !== "header");
          const locator = page.locator(selector).first();
          await locator.scrollIntoViewIfNeeded();
          await locator.screenshot({
            path: `${output}/${width}-${section}.png`,
            animations: "disabled",
            timeout: 10000,
          });
        }
        if (width === 390 || width === 1440) {
          await page.evaluate(async () => {
            for (const el of document.querySelectorAll("main section")) {
              el.scrollIntoView({ behavior: "instant" });
              await new Promise((done) => setTimeout(done, 80));
            }
            window.scrollTo({ top: 0, behavior: "instant" });
          });
          await page.screenshot({
            path: `${output}/${width}-full.png`,
            fullPage: true,
            animations: "disabled",
          });
        }
      }
    }
    console.log(
      `${name} ${browser.version()}: ${checked.filter((s) => s.startsWith(name)).length} checks; ${findings.filter((f) => f.id.startsWith(name)).length} failing states`,
    );
    await writeFile(
      `${output}/${name}-report.json`,
      JSON.stringify(
        {
          checked: checked.filter((s) => s.startsWith(name)),
          findings: findings.filter((f) => f.id.startsWith(name)),
        },
        null,
        2,
      ),
    );
    await browser.close();
  }
  await writeFile(
    `${output}/report.json`,
    JSON.stringify({ checked, findings, unavailable }, null, 2),
  );
  for (const finding of findings.slice(0, 15)) console.log(finding.id, finding.issues.slice(0, 8));
  assert.equal(unavailable.length, 0, "One or more requested browser engines could not be tested");
  assert.equal(findings.length, 0, `${findings.length} responsive states failed; see report.json`);
} finally {
  server.kill();
}
