import { copyFile, mkdir } from "node:fs/promises";

const dist = new URL("../dist/", import.meta.url);
const entry = new URL("index.html", dist);

// GitHub Pages serves these files when a visitor opens a React route directly.
for (const route of ["about", "contact"]) {
  const directory = new URL(`${route}/`, dist);
  await mkdir(directory, { recursive: true });
  await copyFile(entry, new URL("index.html", directory));
}
