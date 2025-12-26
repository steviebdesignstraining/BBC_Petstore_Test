#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const K6_DIR = path.join(ROOT, 'performance-tests', 'k6');
const RESULTS_DIR = path.join(K6_DIR, 'results');
const TEMPLATES_DIR = path.join(K6_DIR, 'reports-templates');
const REPORTS_DIR = path.join(K6_DIR, 'reports');

const TESTS = [
  { key: 'load', template: 'Load.html', summary: 'load-summary.json', output: 'load-test-report.html' },
  { key: 'stress', template: 'Stress.html', summary: 'stress-summary.json', output: 'stress-test-report.html' },
  { key: 'security', template: 'Security.html', summary: 'security-summary.json', output: 'security-test-report.html' },
  { key: 'performance', template: 'Performance.html', summary: 'performance-summary.json', output: 'performance-test-report.html' },
];

function ensureDir(dir) {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

function readJsonSafe(filePath) {
  if (!fs.existsSync(filePath)) {
    throw new Error(`Missing summary file: ${filePath}. Did you run k6 with --summary-export?`);
  }
  const raw = fs.readFileSync(filePath, 'utf8');
  return JSON.parse(raw);
}

function injectSummary(templateHtml, summaryObj) {
  const markerStart = 'window.__K6_SUMMARY__ =';
  const idx = templateHtml.indexOf(markerStart);
  if (idx === -1) {
    throw new Error('Template does not contain window.__K6_SUMMARY__ marker.');
  }

  // Replace the entire assignment line (up to trailing semicolon)
  const before = templateHtml.slice(0, idx);
  const after = templateHtml.slice(idx);
  const semicolonIdx = after.indexOf('};');
  if (semicolonIdx === -1) {
    throw new Error('Could not find end of window.__K6_SUMMARY__ assignment in template.');
  }

  const afterRemainder = after.slice(semicolonIdx + 2); // keep rest after "};"
  const injected = `${markerStart} ${JSON.stringify(summaryObj)};`;
  return before + injected + afterRemainder;
}

function main() {
  ensureDir(RESULTS_DIR);
  ensureDir(REPORTS_DIR);

  const results = [];

  for (const t of TESTS) {
    const templatePath = path.join(TEMPLATES_DIR, t.template);
    const summaryPath = path.join(RESULTS_DIR, t.summary);
    const outputPath = path.join(REPORTS_DIR, t.output);

    if (!fs.existsSync(templatePath)) {
      throw new Error(`Missing template: ${templatePath}`);
    }

    const templateHtml = fs.readFileSync(templatePath, 'utf8');
    const summaryObj = readJsonSafe(summaryPath);
    const finalHtml = injectSummary(templateHtml, summaryObj);

    fs.writeFileSync(outputPath, finalHtml, 'utf8');
    results.push({ test: t.key, report: outputPath });
    console.log(`✅ Generated: ${path.relative(ROOT, outputPath)}`);
  }

  console.log('🎉 k6 HTML reports generated successfully');
  return results;
}

if (require.main === module) {
  try {
    main();
  } catch (err) {
    console.error('❌', err.message);
    process.exit(1);
  }
}
