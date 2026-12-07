import fs from 'node:fs';
import path from 'node:path';

function readEntry(readmePath: string): string {
  const readmeContent = fs.readFileSync(path.resolve(readmePath), 'utf8');
  const lines = readmeContent.split(/\r?\n/);

  let entryLine = '';
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].startsWith('# ')) {
      for (let j = i + 1; j < lines.length; j++) {
        if (lines[j].trim() !== '') {
          entryLine = lines[j].trim();
          break;
        }
      }
      break;
    }
  }
  return entryLine;
}

async function main() {
  const readmePath = 'README.md';
  const licensePath = 'LICENSE';

  const entryLine = readEntry(readmePath);
  console.log(entryLine);

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (outputDir) {
    const resolvedOutputDir = path.resolve(outputDir);
    fs.mkdirSync(resolvedOutputDir, { recursive: true });

    if (fs.existsSync(readmePath)) {
      fs.copyFileSync(readmePath, path.join(resolvedOutputDir, 'README.md'));
    }
    if (fs.existsSync(licensePath)) {
      fs.copyFileSync(licensePath, path.join(resolvedOutputDir, 'LICENSE'));
    }

    const dossier = { entry: entryLine };
    fs.writeFileSync(
      path.join(resolvedOutputDir, 'dossier.json'),
      JSON.stringify(dossier, null, 2) + '\n',
      'utf8'
    );
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
