

let currentLanguage = "en";

let currentPlace = null;

function getText(id) {

  return translations[currentLanguage]?.[id] || translations.en[id] || "";

}

function showWelcome() {

  currentPlace = null;

  const mainMenu = document.getElementById("main-menu");

  if (mainMenu) {

    mainMenu.style.display = "block";

  }

  const message = document.getElementById("message");

  if (!message) return;

  message.innerHTML = "";

  const welcome = document.createElement("p");

  welcome.textContent = getText("welcome");

  message.appendChild(welcome);

}

function showGuide(place) {

  const message = document.getElementById("message");

  if (!message) return;

  const languageGuides = guides[currentLanguage] || guides.en;

  const selectedGuide = languageGuides[place] || guides.en[place];

  if (!selectedGuide) return;

  currentPlace = place;

  const mainMenu = document.getElementById("main-menu");

  if (mainMenu) {

    mainMenu.style.display = "none";

  }

  message.innerHTML = "";

  const title = document.createElement("h3");

  title.textContent = getText(place);

  message.appendChild(title);

  selectedGuide.forEach((section) => {

    const sectionBox = document.createElement("section");

    sectionBox.className = "guide-section";

    const heading = document.createElement("h4");

    heading.textContent = section[0];

    sectionBox.appendChild(heading);

    const list = document.createElement("ol");

    section[1].forEach((step) => {

      const item = document.createElement("li");

      item.textContent = step;

      list.appendChild(item);

    });

    sectionBox.appendChild(list);

    message.appendChild(sectionBox);

  });

  const notice = document.createElement("p");

  notice.textContent = getText("emergency");

  notice.className = "guide-notice";

  message.appendChild(notice);

  const backButton = document.createElement("button");

  backButton.type = "button";

  backButton.textContent = getText("back");

  backButton.addEventListener("click", showWelcome);

  message.appendChild(backButton);

  message.scrollIntoView({

    behavior: "smooth",

    block: "start"

  });

}

function updateScreenLanguage() {

  const t = translations[currentLanguage] || translations.en;

  document.documentElement.lang = currentLanguage;

  document.documentElement.dir =

    currentLanguage === "ar" ? "rtl" : "ltr";

  const textElements = {

    "app-subtitle": t.subtitle,

    "app-tagline": t.tagline,

    "app-description": t.description,

    "language-label": t.languageLabel,

    "help-heading": t.helpHeading,

    "hospital-button": t.hospital,

    "airport-button": t.airport,

    "transport-button": t.transport,

    "government-button": t.government

  };

  Object.entries(textElements).forEach(([id, value]) => {

    const element = document.getElementById(id);

    if (element) {

      element.textContent = value;

    }

  });

  if (currentPlace) {

    showGuide(currentPlace);

  } else {

    showWelcome();

  }

}

function changeLanguage(language) {

  if (!translations[language]) return;

  currentLanguage = language;

  updateScreenLanguage();

}

document.addEventListener("DOMContentLoaded", () => {

  const languageSelector = document.getElementById("language");

  if (languageSelector) {

    currentLanguage = translations[languageSelector.value]

      ? languageSelector.value

      : "en";

    languageSelector.addEventListener("change", (event) => {

      changeLanguage(event.target.value);

    });

  }

  updateScreenLanguage();

});

window.showGuide = showGuide;

window.changeLanguage = changeLanguage;

window.updateScreenLanguage = updateScreenLanguage;
