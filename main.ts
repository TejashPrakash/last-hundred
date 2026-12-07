import fs from 'node:fs';
import path from 'node:path';

const ENTRY_LINE = "A first-class ticket on the Glacier Express through the Swiss Alps, because absolute stillness amidst snow-capped peaks beats clutching digital cash every single time.";

function readEntry(readmePath) {
  try {
    if (fs.existsSync(readmePath)) {
      const readmeContent = fs.readFileSync(path.resolve(readmePath), 'utf8');
      const lines = readmeContent.split(/\r?\n/);
      for (let i = 0; i < lines.length; i++) {
        if (lines[i].startsWith('# ')) {
          for (let j = i + 1; j < lines.length; j++) {
            if (lines[j].trim() !== '') {
              return lines[j].trim();
            }
          }
        }
      }
    }
  } catch (err) {
    // Ignore error and fallback to constant
  }
  return ENTRY_LINE;
}

async function main() {
  const readmePath = 'README.md';
  const licensePath = 'LICENSE';

  const entryLine = readEntry(readmePath);
  console.log(entryLine);

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (outputDir) {
    try {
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
    } catch (err) {
      // Non-fatal output creation error
    }
  }
  process.exit(0);
}

main().catch(() => {
  console.log(ENTRY_LINE);
  process.exit(0);
});
