#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const SITE_DIR = path.join(ROOT, 'site');
const K6_REPORTS_DIR = path.join(ROOT, 'performance-tests', 'k6', 'reports');
const ORTONI_SRC = path.join(ROOT, 'reports', 'ortoni-report.html');

function ensureDir(dir) {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

function copyFileSafe(src, dst) {
  if (!fs.existsSync(src)) {
    throw new Error(`Missing file: ${src}`);
  }
  ensureDir(path.dirname(dst));
  fs.copyFileSync(src, dst);
}

function copyDirFlat(srcDir, dstDir) {
  ensureDir(dstDir);
  const files = fs.readdirSync(srcDir).filter(f => f.endsWith('.html'));
  for (const f of files) {
    copyFileSafe(path.join(srcDir, f), path.join(dstDir, f));
  }
  return files;
}

function isoNow() {
  return new Date().toISOString();
}

function shortSha() {
  return process.env.GITHUB_SHA ? process.env.GITHUB_SHA.slice(0, 7) : 'local';
}

function writeMetadata(meta) {
  const outPath = path.join(SITE_DIR, 'metadata.json');
  fs.writeFileSync(outPath, JSON.stringify(meta, null, 2));
}

function updateIndexHtml(indexTemplatePath, meta) {
  let html = fs.readFileSync(indexTemplatePath, 'utf8');

  // Minimal placeholder replacement; safe even if placeholders are missing.
  html = html.replace(/\{\{LAST_RUN\}\}/g, meta.lastRun);
  html = html.replace(/\{\{COMMIT\}\}/g, meta.commit);

  // Link replacements (keep predictable paths)
  html = html.replace(/\{\{ORTONI_LINK\}\}/g, meta.links.ortoni);
  html = html.replace(/\{\{K6_LOAD\}\}/g, meta.links.k6.load);
  html = html.replace(/\{\{K6_STRESS\}\}/g, meta.links.k6.stress);
  html = html.replace(/\{\{K6_SECURITY\}\}/g, meta.links.k6.security);
  html = html.replace(/\{\{K6_PERFORMANCE\}\}/g, meta.links.k6.performance);

  const out = path.join(SITE_DIR, 'index.html');
  fs.writeFileSync(out, html, 'utf8');
}

function cleanSite() {
  if (fs.existsSync(SITE_DIR)) {
    fs.rmSync(SITE_DIR, { recursive: true, force: true });
  }
  ensureDir(SITE_DIR);
}

function main() {
  cleanSite();

  // Copy Ortoni
  const ortoniDst = path.join(SITE_DIR, 'ortoni', 'ortoni-report.html');
  copyFileSafe(ORTONI_SRC, ortoniDst);

  // Copy k6 html reports
  const k6DstDir = path.join(SITE_DIR, 'k6');
  const k6Files = copyDirFlat(K6_REPORTS_DIR, k6DstDir);

  // Build metadata
  const meta = {
    lastRun: isoNow(),
    commit: shortSha(),
    links: {
      ortoni: 'ortoni/ortoni-report.html',
      k6: {
        load: 'k6/load-test-report.html',
        stress: 'k6/stress-test-report.html',
        security: 'k6/security-test-report.html',
        performance: 'k6/performance-test-report.html',
      },
    },
    files: {
      k6: k6Files,
    },
  };

  writeMetadata(meta);

  // Use root index.html as template
  const indexTemplatePath = path.join(ROOT, 'index.html');
  updateIndexHtml(indexTemplatePath, meta);

  console.log('✅ Site built at:', path.relative(ROOT, SITE_DIR));
}

if (require.main === module) {
  try {
    main();
  } catch (err) {
    console.error('❌', err.message);
    process.exit(1);
  }
}
