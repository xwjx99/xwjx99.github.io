/* Website navigation and teaching feedback (existing features). */
const menuButton = document.getElementById("menuButton");
const navigation = document.getElementById("navigation");

if (menuButton && navigation) {
  const setMenuOpen = (open) => {
    navigation.classList.toggle("open", open);
    menuButton.setAttribute("aria-expanded", String(open));
  };
  menuButton.setAttribute("aria-controls", "navigation");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.addEventListener("click", () => setMenuOpen(!navigation.classList.contains("open")));
  navigation.querySelectorAll("a").forEach(link => link.addEventListener("click", () => setMenuOpen(false)));
}
const footerYear = document.getElementById("currentYear");
if (footerYear) footerYear.textContent = new Date().getFullYear();

function toggleFeedback() {
  const content = document.getElementById("feedback-content");
  const arrow = document.getElementById("feedback-arrow");
  if (!content || !arrow) return;
  const open = content.classList.toggle("show");
  arrow.style.transform = open ? "rotate(180deg)" : "rotate(0deg)";
  document.querySelector(".feedback-toggle")?.setAttribute("aria-expanded", String(open));
}

/* Keep citation keys in sync with the HTML Cite buttons.
   HICSS-59: final DOI/pagination not independently verified; use DBLP record.
   PACIS: repository entry 2 is not a page number or a verified article number. */
const citations = {
  xin2027alignment: {
    type: "inproceedings",
    authors: ["Xin, Wangjiaxuan", "Yin, Shuhua", "Ge, Yaorong", "Chen, Shi"],
    year: 2027,
    title: "Document topic alignment metrics for evaluating topic models of short-text public health communications on social media",
    venue: "Proceedings of the 60th Hawaii International Conference on System Sciences",
    pages: "2546–2555",
    url: "https://hdl.handle.net/10125/113959"
  },
  guo2026hpv: {
    type: "article",
    authors: ["Guo, Yuqi", "Xin, Wangjiaxuan"],
    year: 2026,
    title: "Digital health communication patterns and human papillomavirus vaccination in the United States: An analysis of social media discourse",
    venue: "Preventive Medicine",
    status: "Advance online publication",
    doi: "10.1016/j.ypmed.2026.108746"
  },
  xin2026jmir: {
    type: "article",
    authors: ["Xin, Wangjiaxuan", "Yin, Shuhua", "Park, Albert", "Ge, Yaorong", "Chen, Shi"],
    year: 2026,
    title: "Identifying public response topics to the Centers for Disease Control and Prevention’s COVID-19 communications on social media: Infoveillance study using large language model–based rephrasing",
    venue: "JMIR Infodemiology",
    volume: "6", article: "e98319", doi: "10.2196/98319"
  },
  wang2026tora: {
    type: "article",
    authors: ["Wang, Kanlun", "Fu, Zhe", "Xin, Wangjiaxuan", "Hanson, Kevin", "Zhou, Lina"],
    year: 2026,
    title: "TORA: Topic-based rule affinity for content moderation in social media communities",
    venue: "Decision Support Systems", volume: "211", article: "114750",
    doi: "10.1016/j.dss.2026.114750"
  },
  chen2026forecast: {
    type: "article",
    authors: ["Chen, Shi", "Klibanov, Michael V.", "McGoff, Kevin", "Truong, Trung", "Xin, Wangjiaxuan", "Yin, Shuhua"],
    year: 2026,
    title: "Toward practical forecasts of public sentiments via convexification for mean field games: Evidence from real world COVID-19 discussion data",
    venue: "Computers & Mathematics with Applications", volume: "215", pages: "101–121",
    doi: "10.1016/j.camwa.2026.04.020"
  },
  yin2026alignment: {
    type: "article",
    authors: ["Yin, Shuhua", "Xin, Wangjiaxuan", "Ge, Yaorong", "Chen, Shi"],
    year: 2026,
    title: "Dynamic topic alignment and sentiment between official health communication and general public discourse during COVID-19: A comprehensive infoveillance framework",
    venue: "Information", volume: "17", issue: "7", article: "656",
    doi: "10.3390/info17070656"
  },
  wang2026survival: {
    type: "inproceedings",
    authors: ["Wang, Kanlun", "Fu, Zhe", "Xin, Wangjiaxuan", "Zhou, Lina", "Chandrappa, Shashi Kiran"],
    year: 2026,
    title: "Digital voices of survival: From social media disclosures to support provisions for domestic violence victims",
    venue: "Proceedings of the 59th Hawaii International Conference on System Sciences",
    url: "https://dblp.org/rec/conf/hicss/WangFXZC26"
  },
  fu2024multimd: {
    type: "inproceedings",
    authors: ["Fu, Zhe", "Wang, Kanlun", "Xin, Wangjiaxuan", "Zhou, Lina", "Chen, Shi", "Ge, Yaorong", "Janies, Daniel", "Zhang, Dongsong"],
    year: 2024,
    title: "Detecting misinformation in multimedia content through cross-modal entity consistency: A dual learning approach",
    venue: "PACIS 2024 Proceedings",
    url: "https://aisel.aisnet.org/pacis2024/track07_secprivacy/track07_secprivacy/2/"
  }
};

let currentCitation = null;
let currentCitationFormat = "apa";
let copyTimer;

function formatAPAAuthors(authors) {
  const formatted = authors.map(author => {
    const [lastName, firstNames] = author.split(", ");
    const initials = firstNames.trim().split(/\s+/).map(name =>
      name.split("-").map(part => part[0] + ".").join("-")
    ).join(" ");
    return `${lastName}, ${initials}`;
  });
  if (formatted.length === 1) return formatted[0];
  if (formatted.length > 20) return formatted.slice(0, 19).join(", ") + ", … " + formatted.at(-1);
  return formatted.slice(0, -1).join(", ") + ", & " + formatted.at(-1);
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, c => ({"&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"}[c]));
}

function generateAPA(pub) {
  const e = escapeHTML;
  let citation = `${e(formatAPAAuthors(pub.authors))} (${e(pub.year)}). ${e(pub.title)}. `;
  if (pub.type === "inproceedings") {
    citation += `In `;
    if (pub.editors?.length) {
      // Editor strings should be supplied in APA initials-first form.
      citation += `${e(pub.editors.join(", "))} (${pub.editors.length === 1 ? "Ed." : "Eds."}), `;
    }
    citation += `<i>${e(pub.venue)}</i>`;
    if (pub.pages) citation += ` (pp. ${e(pub.pages)})`;
    citation += ".";
    if (pub.publisher) citation += ` ${e(pub.publisher)}.`;
  } else {
    const journal = e(pub.venue) + (pub.volume ? `, ${e(pub.volume)}` : "");
    citation += `<i>${journal}</i>`;
    if (pub.issue) citation += `(${e(pub.issue)})`;
    if (pub.pages) citation += `, ${e(pub.pages)}`;
    if (pub.article) citation += `, Article ${e(pub.article)}`;
    citation += ".";
    if (pub.status) citation += ` ${e(pub.status)}.`;
  }
  const link = pub.doi ? `https://doi.org/${pub.doi}` : pub.url;
  if (link) citation += ` ${e(link)}`;
  return citation;
}

function generateBibTeX(key, pub) {
  const escapeBib = value => String(value).replace(/[&%$#_]/g, c => "\\" + c);
  const protectedTitle = escapeBib(pub.title).replace(
    /\b(Centers for Disease Control and Prevention|United States|COVID-19|TORA|CDC|HPV)\b/g,
    "{$1}"
  );
  const fields = {
    author: escapeBib(pub.authors.join(" and ")),
    title: protectedTitle,
    [pub.type === "article" ? "journal" : "booktitle"]: escapeBib(pub.venue),
    year: String(pub.year)
  };
  if (pub.volume) fields.volume = escapeBib(pub.volume);
  if (pub.issue) fields.number = escapeBib(pub.issue);
  if (pub.pages) fields.pages = escapeBib(pub.pages.replace(/[–—]/g, "--"));
  // Conventional BibTeX uses pages for article locators, including e-numbers.
  if (pub.article) fields.pages = escapeBib(pub.article);
  if (pub.publisher) fields.publisher = escapeBib(pub.publisher);
  if (pub.status) fields.note = escapeBib(pub.status);
  if (pub.doi) fields.doi = pub.doi;
  if (pub.url) fields.url = pub.url;
  return `@${pub.type}{${key},\n${Object.entries(fields).map(([name,value]) => `  ${name} = {${value}}`).join(",\n")}\n}`;
}

function resetCopyButton() {
  clearTimeout(copyTimer);
  const button = document.getElementById("copyCitationButton");
  if (button) button.innerHTML = '<i class="fa-regular fa-copy" aria-hidden="true"></i> Copy citation';
}

function openCitation(key) {
  if (!Object.prototype.hasOwnProperty.call(citations, key)) return;
  const modal = document.getElementById("citationModal");
  if (!modal) return;
  currentCitation = key;
  setCitationFormat("apa");
  if (!modal.open) modal.showModal();
}

function setCitationFormat(format) {
  if (!currentCitation || !["apa", "bibtex"].includes(format)) return;
  currentCitationFormat = format;
  const pub = citations[currentCitation];
  const textBox = document.getElementById("citationText");
  if (!textBox) return;
  textBox.classList.toggle("bibtex", format === "bibtex");
  if (format === "apa") textBox.innerHTML = generateAPA(pub);
  else textBox.textContent = generateBibTeX(currentCitation, pub);
  document.querySelectorAll(".citation-tabs button").forEach((button, index) => {
    const active = format === (index === 0 ? "apa" : "bibtex");
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  resetCopyButton();
}

function closeCitation() {
  document.getElementById("citationModal")?.close();
  resetCopyButton();
}

async function copyCitation() {
  const textBox = document.getElementById("citationText");
  const button = document.getElementById("copyCitationButton");
  if (!textBox || !button) return;
  const plain = textBox.textContent;
  let copied = false;
  try {
    if (currentCitationFormat === "apa" && window.ClipboardItem && navigator.clipboard?.write) {
      const html = `<p>${textBox.innerHTML}</p>`;
      await navigator.clipboard.write([new ClipboardItem({
        "text/plain": new Blob([plain], {type: "text/plain"}),
        "text/html": new Blob([html], {type: "text/html"})
      })]);
      copied = true;
    }
  } catch (error) { /* Fall back to plain text. */ }
  if (!copied) {
    try {
      await navigator.clipboard.writeText(plain);
      copied = true;
    } catch (error) { /* Fall back to selection. */ }
  }
  if (!copied) {
    const range = document.createRange();
    range.selectNodeContents(textBox);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    button.textContent = "Selected — press Ctrl+C or Cmd+C";
    return;
  }
  clearTimeout(copyTimer);
  button.innerHTML = '<i class="fa-solid fa-check" aria-hidden="true"></i> Copied!';
  copyTimer = setTimeout(resetCopyButton, 1800);
}

const citationModal = document.getElementById("citationModal");
if (citationModal) {
  citationModal.addEventListener("click", event => {
    if (event.target !== citationModal) return;
    const r = citationModal.getBoundingClientRect();
    if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) closeCitation();
  });
  citationModal.addEventListener("close", resetCopyButton);
}
