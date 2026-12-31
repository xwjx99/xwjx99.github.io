const menuButton = document.getElementById("menuButton");
const navigation = document.getElementById("navigation");
const navigationLinks = navigation.querySelectorAll("a");

menuButton.addEventListener("click", () => {
  navigation.classList.toggle("open");
});

navigationLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
  });
});

document.getElementById("currentYear").textContent =
  new Date().getFullYear();


function toggleFeedback(){

    const content =
        document.getElementById("feedback-content");

    const arrow =
        document.getElementById("feedback-arrow");


    content.classList.toggle("show");


    if(content.classList.contains("show")){

        arrow.style.transform="rotate(180deg)";

    }

    else{

        arrow.style.transform="rotate(0deg)";

    }

}

const citations = {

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
    authors: [
      "Xin, Wangjiaxuan",
      "Yin, Shuhua",
      "Park, Albert",
      "Ge, Yaorong",
      "Chen, Shi"
    ],
    year: 2026,
    title: "Identifying public response topics to the Centers for Disease Control and Prevention’s COVID-19 communications on social media: Infoveillance study using large language model–based rephrasing",
    venue: "JMIR Infodemiology",
    volume: "6",
    article: "e98319",
    doi: "10.2196/98319"
  },

  wang2026tora: {
    type: "article",
    authors: [
      "Wang, Kanlun",
      "Fu, Zhe",
      "Xin, Wangjiaxuan",
      "Hanson, Kevin",
      "Zhou, Lina"
    ],
    year: 2026,
    title: "TORA: Topic-based rule affinity for content moderation in social media communities",
    venue: "Decision Support Systems",
    volume: "211",
    article: "114750",
    doi: "10.1016/j.dss.2026.114750"
  },

  chen2026forecast: {
    type: "article",
    authors: [
      "Chen, Shi",
      "Klibanov, Michael V.",
      "McGoff, Kevin",
      "Truong, Trung",
      "Xin, Wangjiaxuan",
      "Yin, Shuhua"
    ],
    year: 2026,
    title: "Toward practical forecasts of public sentiments via convexification for mean field games: Evidence from real world COVID-19 discussion data",
    venue: "Computers & Mathematics with Applications",
    volume: "215",
    pages: "101–121",
    doi: "10.1016/j.camwa.2026.04.020"
  },

  yin2026alignment: {
    type: "article",
    authors: [
      "Yin, Shuhua",
      "Xin, Wangjiaxuan",
      "Ge, Yaorong",
      "Chen, Shi"
    ],
    year: 2026,
    title: "Dynamic topic alignment and sentiment between official health communication and general public discourse during COVID-19: A comprehensive infoveillance framework",
    venue: "Information",
    volume: "17",
    issue: "7",
    article: "656",
    doi: "10.3390/info17070656"
  },

  wang2026survival: {
    type: "inproceedings",
    authors: [
      "Wang, Kanlun",
      "Fu, Zhe",
      "Xin, Wangjiaxuan",
      "Zhou, Lina",
      "Chandrappa, Shashi Kiran"
    ],
    year: 2026,
    title: "Digital voices of survival: From social media disclosures to support provisions for domestic violence victims",
    venue: "Proceedings of the 59th Hawaii International Conference on System Sciences",
    url: "https://dblp.org/rec/conf/hicss/WangFXZC26"
  },

  fu2024multimd: {
    type: "inproceedings",
    authors: [
      "Fu, Zhe",
      "Wang, Kanlun",
      "Xin, Wangjiaxuan",
      "Zhou, Lina",
      "Chen, Shi",
      "Ge, Yaorong",
      "Janies, Daniel",
      "Zhang, Dongsong"
    ],
    year: 2024,
    title: "Detecting misinformation in multimedia content through cross-modal entity consistency: A dual learning approach",
    venue: "PACIS 2024 Proceedings",
    url: "https://aisel.aisnet.org/pacis2024/track07_secprivacy/track07_secprivacy/2/"
  }

};

let currentCitation = null;
let currentCitationFormat = "apa";


/* Format APA author names */

function formatAPAAuthors(authors) {

  const formatted = authors.map(author => {

    const [lastName, firstNames] = author.split(", ");

    const initials = firstNames
      .split(/\s+/)
      .map(name => name.charAt(0) + ".")
      .join(" ");

    return `${lastName}, ${initials}`;

  });

  if (formatted.length === 1) {
    return formatted[0];
  }

  if (formatted.length === 2) {
    return formatted.join(", & ");
  }

  return formatted.slice(0, -1).join(", ")
    + ", & " + formatted.at(-1);
}


/* Generate APA citation HTML */

function generateAPA(pub) {

  let citation =
    `${formatAPAAuthors(pub.authors)} (${pub.year}). ` +
    `${pub.title}. `;

  if (pub.type === "inproceedings") {
    citation += `In <i>${pub.venue}</i>`;
  } else {
    citation += `<i>${pub.venue}</i>`;
  }

  if (pub.volume) {
    citation += `, <i>${pub.volume}</i>`;
  }

  if (pub.issue) {
    citation += `(${pub.issue})`;
  }

  if (pub.pages) {
    citation += `, ${pub.pages}`;
  }

  if (pub.article) {
    citation += `, Article ${pub.article}`;
  }

  citation += ".";

  if (pub.status) {
    citation += ` ${pub.status}.`;
  }

  if (pub.doi) {
    citation += ` https://doi.org/${pub.doi}`;
  } else if (pub.url) {
    citation += ` ${pub.url}`;
  }

  return citation;
}


/* Generate BibTeX citation */

function generateBibTeX(key, pub) {

  const escapeBibTeX = value =>
    String(value).replace(/&/g, "\\&");

  const protectedTitle = pub.title.replace(
    /\b(COVID-19|TORA|CDC|HPV)\b/g,
    "{$1}"
  );

  const fields = {
    author: pub.authors.join(" and "),
    title: protectedTitle,

    [pub.type === "article" ? "journal" : "booktitle"]:
      pub.venue,

    year: pub.year
  };

  if (pub.volume) fields.volume = pub.volume;
  if (pub.issue) fields.number = pub.issue;

  if (pub.pages) {
    fields.pages = pub.pages.replace(/–/g, "--");
  }

  if (pub.article) {
    fields.pages = pub.article;
  }

  if (pub.status) fields.note = pub.status;
  if (pub.doi) fields.doi = pub.doi;
  if (pub.url) fields.url = pub.url;

  const body = Object.entries(fields)
    .map(([name, value]) =>
      `  ${name} = {${escapeBibTeX(value)}}`
    )
    .join(",\n");

  return `@${pub.type}{${key},\n${body}\n}`;
}


/* Open citation modal */

function openCitation(key) {

  if (!citations[key]) return;

  currentCitation = key;
  currentCitationFormat = "apa";

  setCitationFormat("apa");

  document
    .getElementById("citationModal")
    .showModal();
}


/* Switch citation format */

function setCitationFormat(format) {

  if (!currentCitation) return;

  currentCitationFormat = format;

  const pub = citations[currentCitation];

  const textBox =
    document.getElementById("citationText");

  textBox.classList.toggle(
    "bibtex",
    format === "bibtex"
  );

  if (format === "apa") {
    textBox.innerHTML = generateAPA(pub);
  } else {
    textBox.textContent =
      generateBibTeX(currentCitation, pub);
  }

  document
    .querySelectorAll(".citation-tabs button")
    .forEach((button, index) => {

      button.classList.toggle(
        "active",
        format === (index === 0 ? "apa" : "bibtex")
      );

    });
}


/* Close citation modal */

function closeCitation() {

  document
    .getElementById("citationModal")
    .close();
}


/* Copy citation to clipboard */

async function copyCitation() {

  const textBox =
    document.getElementById("citationText");

  const button =
    document.getElementById("copyCitationButton");

  try {

    await navigator.clipboard.writeText(
      textBox.innerText
    );

    button.innerHTML =
      '<i class="fa-solid fa-check"></i> Copied!';

    setTimeout(() => {

      button.innerHTML =
        '<i class="fa-regular fa-copy"></i> Copy citation';

    }, 1800);

  } catch (error) {

    alert("Please select and copy the citation manually.");

  }
}


/* Close modal when clicking outside */

document
  .getElementById("citationModal")
  .addEventListener("click", function(event) {

    if (event.target === this) {
      closeCitation();
    }

  });
