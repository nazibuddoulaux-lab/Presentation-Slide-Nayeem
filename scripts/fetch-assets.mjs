// Downloads every temporary Figma asset URL referenced in src/slides into public/assets/fig
// and rewrites the source to the local copy. Safe to re-run.
import fs from "node:fs";
import path from "node:path";

const dir = "src/slides";
const out = "public/assets/fig";
const re = /https:\/\/www\.figma\.com\/api\/mcp\/asset\/([0-9a-f-]{36})(\.(svg|png|jpe?g))?/g;
const extFor = (ct) => (ct.includes("svg") ? "svg" : ct.includes("jpeg") ? "jpg" : ct.includes("webp") ? "webp" : ct.includes("gif") ? "gif" : "png");

let n = 0;
for (const f of fs.readdirSync(dir).filter((f) => f.endsWith(".jsx"))) {
  const file = path.join(dir, f);
  let src = fs.readFileSync(file, "utf8");
  const urls = [...new Set([...src.matchAll(re)].map((m) => m[0]))];
  for (const url of urls) {
    const id = url.match(/asset\/([0-9a-f-]{36})/)[1];
    const res = await fetch(url);
    if (!res.ok) { console.error("FAILED", res.status, f, url); continue; }
    const ext = extFor(res.headers.get("content-type") || "");
    const name = `${id}.${ext}`;
    fs.writeFileSync(path.join(out, name), Buffer.from(await res.arrayBuffer()));
    src = src.split(url).join(`/assets/fig/${name}`);
    n++;
  }
  fs.writeFileSync(file, src);
}
console.log("downloaded", n);
