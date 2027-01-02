import { createHash } from "node:crypto";
import react from "@vitejs/plugin-react";

/* Writes dist/_headers, which Netlify reads. The one inline script in index.html is allowed by its hash,
   worked out from the built page, so editing that script never breaks the policy. */
const headers = (html) => {
  const inline = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => `'sha256-${createHash("sha256").update(m[1]).digest("base64")}'`);
  const csp = [
    "default-src 'self'",
    `script-src 'self' ${inline.join(" ")}`,
    "style-src 'self' 'unsafe-inline'", // framer-motion adds a style element when project cards are filtered
    "img-src 'self' data:",
    "object-src 'none'",
    "base-uri 'none'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    "upgrade-insecure-requests",
  ].join("; ");
  return `/*
  Content-Security-Policy: ${csp}
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=()
  Cross-Origin-Opener-Policy: same-origin
# File names in assets change whenever their content does, so browsers can keep them for good.
/assets/*
  Cache-Control: public,max-age=31536000,immutable
/logos/*
  Cache-Control: public,max-age=604800
/favicon_io/*
  Cache-Control: public,max-age=604800
/favicon.svg
  Cache-Control: public,max-age=604800
/arslan.webp
  Cache-Control: public,max-age=604800
`;
};

/* Each page is a separate file. This tells the browser which ones the address needs before the app has even started.
   Naming every page here also lets public/sw.js save them all. */
const early = (bundle) => {
  const chunks = Object.values(bundle).filter((c) => c.type === "chunk"), entry = chunks.find((c) => c.isEntry);
  const needs = (c, out = new Set()) => { if (!out.has(c.fileName)) { out.add(c.fileName); c.imports.forEach((i) => bundle[i] && needs(bundle[i], out)); } return out; };
  const ready = needs(entry), pages = {}, parts = new Set();
  for (const c of chunks) {
    const m = /src\/pages\/(home\/)?(\w+)\.jsx$/.exec(c.facadeModuleId || "");
    if (!m) continue;
    const files = [...needs(c)].filter((f) => !ready.has(f)).map((f) => "/" + f);
    if (m[1]) files.forEach((f) => parts.add(f));
    else pages[m[2] === "Home" ? "/" : m[2] === "ProjectPage" ? "/projects/" : "/" + m[2].toLowerCase()] = files;
  }
  return `(function(p,parts){var a=location.pathname;(p[a]||(a.indexOf("/projects/")?p["/notfound"]:p["/projects/"])).forEach(function(f){var l=document.createElement("link");l.rel="modulepreload";l.href=f;document.head.appendChild(l)})})(${JSON.stringify(pages)},${JSON.stringify([...parts])})`;
};

const netlify = () => ({
  name: "netlify-output",
  apply: "build",
  enforce: "post",
  transformIndexHtml: {
    order: "post",
    // Fetch the two fonts every page uses straight away, instead of after the stylesheet has been read.
    handler: (_, { bundle }) => [
      ...Object.keys(bundle)
        .filter((f) => /(figtree|kode-mono)-latin-wght-normal-.*\.woff2$/.test(f))
        .map((f) => ({ tag: "link", attrs: { rel: "preload", as: "font", type: "font/woff2", href: "/" + f, crossorigin: "" }, injectTo: "head-prepend" })),
      { tag: "script", children: early(bundle), injectTo: "head" },
    ],
  },
  generateBundle(_, bundle) {
    this.emitFile({ type: "asset", fileName: "_headers", source: headers(String(bundle["index.html"].source)) });
  },
});

export default {
  plugins: [react(), netlify()],
  build: {
    assetsInlineLimit: 0, // fonts stay separate files, so the policy does not need to allow data: fonts
    rollupOptions: { output: { manualChunks: (id) => (id.includes("node_modules") && !/\.(css|woff2)/.test(id) ? "vendor" : undefined) } }, // libraries change rarely, so they stay cached when the site is edited
  },
};
