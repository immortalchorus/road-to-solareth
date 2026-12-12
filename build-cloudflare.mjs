import { copyFile, cp, mkdir, rm, writeFile } from "node:fs/promises";

await rm("dist", { recursive: true, force: true });
await mkdir("dist", { recursive: true });

await Promise.all([
  copyFile("index.html", "dist/index.html"),
  copyFile("style.css", "dist/style.css"),
  copyFile("main.js", "dist/main.js"),
  cp("assets", "dist/assets", { recursive: true, force: true })
]);

const headers = `/
  Cache-Control: public, max-age=0, must-revalidate

/index.html
  Cache-Control: public, max-age=0, must-revalidate

/assets/*
  Cache-Control: public, max-age=86400
`;

await writeFile("dist/_headers", headers);
console.log("Built Cloudflare static bundle in dist/.");
