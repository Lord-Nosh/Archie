// Produce one portable HTML file, including the print stylesheet and the prompt.
import {readFileSync,writeFileSync} from "node:fs";
const root=new URL("../",import.meta.url);
const read=path=>readFileSync(new URL(path,root),"utf8").replace(/\r\n/g,"\n").trim();
const literal=path=>JSON.stringify(read(path)).replaceAll("<","\\u003c");
const modules=["example","catalog","model","thumbs","design","layouts","plan","render","materials","furniture","scene","report","ui","start","scan","export","interact","custom"];
const script=modules.map(name=>"// src/"+name+".js\n"+read("src/"+name+".js")).join("\n\n");
const doc=`<!doctype html>
<html lang="en">
<head>
<!--
${read("LICENSE")}
-->
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Archie · Design studio · 3D room planner</title>
<meta name="description" content="Design your room in 3D. Try five interiors, compare furniture and prices in India and create a draft from a walkthrough.">
<meta name="theme-color" content="#faf8f2">
<meta property="og:title" content="Archie · Try three room layouts in 3D">
<meta property="og:description" content="Compare floor plans, check the view from bed, and turn your room video into a custom planner with Codex.">
<meta property="og:image" content="https://lord-nosh.github.io/Archie/examples/cover.png">
<meta property="og:type" content="website">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 44 44'%3E%3Crect width='44' height='44' rx='9' fill='%23155e52'/%3E%3Cpath stroke='%23faf8f2' stroke-width='3' fill='none' d='M26 36H8V8H36V36M8 23H17V14H8M25 8V18H36'/%3E%3C/svg%3E">
<style>
${read("src/base.css")}
${read("src/extra.css")}
${read("src/studio.css")}
</style>
</head>
<body>
<noscript>Enable JavaScript to use Archie.</noscript>
${read("src/main.html")}
${read("src/dialogs.html")}
<script>/*
${read("vendor/three.LICENSE")}
*/
${read("vendor/three.min.js")}
</script>
<script type="application/json" id="saved">null</script>
<script>
const basePrompt=${literal("PROMPT.md")};
const printStyle=${literal("src/print.css")};
${script}
</script>
</body>
</html>\n`;
if(process.argv.includes("--check")){
 if(doc.trim()!==read("index.html"))throw Error("Run node scripts/build.mjs to update index.html");
}else writeFileSync(new URL("index.html",root),doc);
