// Shared navigation bar and footer, injected into every page.
const GITHUB = "https://github.com/Namazli009/Namazli009.github.io";
const pages = [["index.html","Home"],["about.html","About"],["olympiad.html","Olympiad"],["projects.html","Projects"],["game.html","Play"]];
const here = location.pathname.split("/").pop() || "index.html";
const links = pages.map(([h,t]) => `<a href="${h}"${h===here?' aria-current="page"':""}>${t}</a>`).join("");
const icon = '<svg width="20" height="20" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" style="vertical-align:-4px"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.5 7.5 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg>';
document.getElementById("site-header").innerHTML =
  `<div class="wrap"><a class="brand" href="index.html">Jabrayil Namazli</a><nav aria-label="Main">${links}<a href="${GITHUB}" target="_blank" rel="noopener" aria-label="GitHub repository">${icon}</a></nav></div>`;
document.getElementById("site-footer").innerHTML =
  `<div class="wrap"><span>© ${new Date().getFullYear()} Jabrayil Namazli, ADA University, Baku</span><a href="${GITHUB}" target="_blank" rel="noopener">Source code on GitHub</a></div>`;
