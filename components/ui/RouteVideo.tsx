"use client";
import { useState } from "react";
export default function RouteVideo({ id, station }: { id: string; station: string }) {
  const [open, setOpen] = useState(false);
  const title = `Як дістатися від м. ${station}`;
  return (
    <div style={{ marginTop: 16 }}>
      <button
        className="btn btn-secondary"
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {open ? "Сховати відео" : `${title} ▶`}
      </button>
      {open && (
        <div style={{ marginTop: 12 }}>
          <iframe
            title={title}
            src={`https://www.youtube-nocookie.com/embed/${id}`}
            allow="encrypted-media;picture-in-picture;fullscreen"
            allowFullScreen
            loading="lazy"
            style={{ width: "100%", aspectRatio: "16/9", border: 0, borderRadius: 12 }}
          />
          <a href={`https://www.youtube.com/watch?v=${id}`} target="_blank" rel="noreferrer">
            Дивитись на YouTube ↗
          </a>
        </div>
      )}
    </div>
  );
}
