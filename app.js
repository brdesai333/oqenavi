const translations = {
  en: {
    subtitle: "Global Life Navigator",
    tagline: "Understand anywhere. Navigate everywhere.",
    description: "Simple guidance for everyday places and services.",
    languageLabel: "Choose your language:",
    helpHeading: "Where do you need help?",
    hospital: "Hospital",
    airport: "Airport",
    transport: "Public Transportation",
    government: "Government Office",
    welcome: "Welcome! Choose a place to see simple guidance."
  },
  gu: {
    subtitle: "વૈશ્વિક જીવન માર્ગદર્શક",
    tagline: "ક્યાંય પણ સમજો. દરેક જગ્યાએ માર્ગ શોધો.",
    description: "રોજિંદા સ્થળો અને સેવાઓ માટે સરળ માર્ગદર્શન.",
    languageLabel: "તમારી ભાષા પસંદ કરો:",
    helpHeading: "તમને ક્યાં મદદ જોઈએ છે?",
    hospital: "હોસ્પિટલ",
    airport: "એરપોર્ટ",
    transport: "જાહેર પરિવહન",
    government: "સરકારી કચેરી",
    welcome: "સ્વાગત છે! સરળ માર્ગદર્શન માટે કોઈ સ્થળ પસંદ કરો."
  }
};
const guides = {
  en: {
    hospital: "Hospital guide\n\nStep 1: Find the Registration or Check-in desk.\nStep 2: Ask how to register.\nStep 3: Keep your documents ready.\n\nProcedures may vary by location.",
    airport: "Airport guide\n\nStep 1: Find the Check-in sign.\nStep 2: Check your airline and flight number.\nStep 3: Follow airport signs to your next step.",

    transport: "Public transportation guide\n\nStep 1: Find your destination.\nStep 2: Check the route and ticket information.\nStep 3: Confirm your stop before boarding.",

    government: "Government office guide\n\nStep 1: Find the correct service counter.\nStep 2: Ask which documents are required.\nStep 3: Follow the staff instructions."

  },

  gu: {

    hospital: "હોસ્પિટલ માર્ગદર્શન\n\nપગલું 1: Registration અથવા Check-in ડેસ્ક શોધો.\nપગલું 2: નોંધણી કેવી રીતે કરવી તે પૂછો.\nપગલું 3: તમારા દસ્તાવેજો તૈયાર રાખો.\n\nપ્રક્રિયા સ્થળ પ્રમાણે અલગ હોઈ શકે છે.",

    airport: "એરપોર્ટ માર્ગદર્શન\n\nપગલું 1: Check-inનું ચિહ્ન શોધો.\nપગલું 2: તમારી એરલાઇન અને ફ્લાઇટ નંબર તપાસો.\nપગલું 3: આગળ જવા માટે એરપોર્ટનાં ચિહ્નો અનુસરો.",

    transport: "જાહેર પરિવહન માર્ગદર્શન\n\nપગલું 1: તમારું ગંતવ્ય શોધો.\nપગલું 2: માર્ગ અને ટિકિટની માહિતી તપાસો.\nપગલું 3: બેસતા પહેલાં તમારું સ્ટોપ ખાતરી કરો.",

    government: "સરકારી કચેરી માર્ગદર્શન\n\nપગલું 1: યોગ્ય સેવા કાઉન્ટર શોધો.\nપગલું 2: કયા દસ્તાવેજો જરૂરી છે તે પૂછો.\nપગલું 3: કર્મચારીઓની સૂચનાઓ અનુસરો."

  }

};

let currentLanguage = "en";

function showGuide(place) {

  const message = document.getElementById("message");

  message.textContent =

    guides[currentLanguage][place] || translations[currentLanguage].welcome;

}

function updateScreenLanguage() {

  const t = translations[currentLanguage];

  document.documentElement.lang = currentLanguage;

  document.getElementById("app-subtitle").textContent = t.subtitle;

  document.getElementById("app-tagline").textContent = t.tagline;

  document.getElementById("app-description").textContent = t.description;

  document.getElementById("language-label").textContent = t.languageLabel;

  document.getElementById("help-heading").textContent = t.helpHeading;

  document.getElementById("hospital-button").textContent = t.hospital;

  document.getElementById("airport-button").textContent = t.airport;

  document.getElementById("transport-button").textContent = t.transport;

  document.getElementById("government-button").textContent = t.government;

  document.getElementById("message").textContent = t.welcome;

}

document.addEventListener("DOMContentLoaded", function () {

  const selector = document.getElementById("language");

  if (selector) {

    selector.addEventListener("change", function () {

      currentLanguage = selector.value;

      updateScreenLanguage();

    });

  }

  updateScreenLanguage();

});
