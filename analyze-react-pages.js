const fs = require("fs");
const path = require("path");
const glob = require("glob");
const XLSX = require("xlsx");

function analyzeFile(filePath) {
  const content = fs.readFileSync(filePath, "utf8");

  const routeMatches = [...content.matchAll(/<Route[^>]*path=["']([^"']+)["']/g)];
  const routes = routeMatches.map(m => m[1]);

  const clickMatches = [
    ...content.matchAll(/<([A-Za-z0-9_]+)[^>]*onClick=[^>]*>(.*?)<\/\1>/gs),
    ...content.matchAll(/<([A-Za-z0-9_]+)[^>]*onClick=[^>]*label=["']([^"']+)["']/g),
    ...content.matchAll(/<a[^>]*onClick=[^>]*>(.*?)<\/a>/gs)
  ];

  const clickActions = clickMatches.map(m => {
    const inner = (m[2] || m[3] || "").replace(/<[^>]+>/g, "").trim();
    return inner || "(no visible text)";
  });

  const eventMatches = [...content.matchAll(/on([A-Z][a-zA-Z]+)=/g)];
  const otherEvents = eventMatches
    .map(m => m[1])
    .filter(e => e.toLowerCase() !== "click");

  const actions = [];
  if (clickActions.length) {
    actions.push(...clickActions.map(t => `click:${t}`));
  }
  actions.push(...otherEvents.map(e => `event:${e}`));

  return { routes, actions };
}

const files = glob.sync("src/**/*.{js,jsx,ts,tsx}", { absolute: true });
const results = {};

for (const filePath of files) {
  const relPath = path.relative(process.cwd(), filePath);
  const analysis = analyzeFile(filePath);
  if (analysis.routes.length || analysis.actions.length) {
    results[relPath] = analysis;
  }
}

console.log(JSON.stringify(results, null, 2));

const excelData = [];
for (const [file, { routes, actions }] of Object.entries(results)) {
  routes.forEach(route => excelData.push({ File: file, Route: route, Action: "" }));
  actions.forEach(action => excelData.push({ File: file, Route: "", Action: action }));
}

const worksheet = XLSX.utils.json_to_sheet(excelData);
const workbook = XLSX.utils.book_new();
XLSX.utils.book_append_sheet(workbook, worksheet, "Page Analysis");
XLSX.writeFile(workbook, "page-analysis.xlsx");

console.log("\n✅ Analysis complete! Saved as 'page-analysis.xlsx'");
