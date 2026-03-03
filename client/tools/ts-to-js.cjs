const fs = require('fs');
const path = require('path');
const ts = require('typescript');

const ROOT = process.cwd();
const IGNORES = ['node_modules', 'dist', 'build', '.git', 'public'];

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  for (const file of list) {
    const full = path.join(dir, file);
    const stat = fs.statSync(full);
    const rel = path.relative(ROOT, full);
    if (IGNORES.some((p) => rel.split(path.sep).includes(p))) continue;
    if (stat && stat.isDirectory()) {
      results = results.concat(walk(full));
    } else {
      if (/\.(ts|tsx)$/.test(full) && !/\.d\.ts$/.test(full)) {
        results.push(full);
      }
    }
  }
  return results;
}

function transpileFile(filePath) {
  const source = fs.readFileSync(filePath, 'utf8');
  const isTsx = filePath.endsWith('.tsx');
  const outExt = isTsx ? '.jsx' : '.js';
  const outPath = filePath.replace(/\.tsx?$/, outExt);

  const transpileOptions = {
    compilerOptions: {
      jsx: ts.JsxEmit.Preserve,
      target: ts.ScriptTarget.ES2020,
      module: ts.ModuleKind.ESNext,
      esModuleInterop: true,
      allowJs: true,
      noEmitHelpers: true,
    },
    fileName: filePath,
  };

  try {
    const output = ts.transpileModule(source, transpileOptions).outputText;

    fs.writeFileSync(outPath, output, 'utf8');
    console.log('Wrote', path.relative(ROOT, outPath));
    return true;
  } catch (err) {
    console.error('Failed to transpile', filePath, err && err.message);
    return false;
  }
}

function main() {
  console.log('Scanning for .ts/.tsx files...');
  const files = walk(ROOT);
  console.log('Found', files.length, 'files');

  let success = 0;
  for (const f of files) {
    if (transpileFile(f)) success++;
  }

  console.log(`Transpiled ${success}/${files.length} files.`);
  console.log('NOTE: This script writes .js/.jsx files next to originals. Review changes and remove TypeScript config/deps manually or after verification.');
}

main();
