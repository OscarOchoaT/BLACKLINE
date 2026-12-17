// En Windows, Next exporta los datos de precarga como __next.x/y/z.txt en lugar de
// __next.x.y.z.txt y la navegación da 404. Este paso los deja con el nombre correcto.
import { copyFileSync, readdirSync, rmSync } from "node:fs";
import { join, relative, sep } from "node:path";

function walk(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    if (!e.isDirectory()) continue;
    const full = join(dir, e.name);
    if (!e.name.startsWith("__next.")) { walk(full); continue; }
    for (const f of readdirSync(full, { recursive: true, withFileTypes: true })) {
      if (!f.isFile()) continue;
      const src = join(f.parentPath, f.name);
      copyFileSync(src, join(dir, `${e.name}.${relative(full, src).split(sep).join(".")}`));
    }
    rmSync(full, { recursive: true });
  }
}
walk("out");
