// All references are in the HTML. Search only filters the existing list.
const search = document.querySelector("#filter");
const papers = document.querySelector("#papers");
const normalize = (text) => text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
const entries = Array.from(papers.children, (item) => ({
  item,
  text: normalize(item.textContent),
}));

function filterPapers() {
  const terms = normalize(search.value).trim().split(/\s+/);
  let visible = 0;
  for (const { item, text } of entries) {
    item.hidden = !terms.every((term) => text.includes(term));
    if (!item.hidden) visible++;
  }
  document.querySelector("#matches").textContent = visible + " / " + entries.length;
  document.querySelector(".empty").hidden = visible > 0;
  papers.hidden = visible === 0;
}

document.querySelector(".search").hidden = false;
search.addEventListener("input", filterPapers);
window.addEventListener("pageshow", filterPapers);
filterPapers();
