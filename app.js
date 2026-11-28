const guides = {
  en: {
    welcome: "Welcome! Choose a place to see simple guidance.",
    hospital: "Hospital guide\n\nStep 1: Find the Registration or Check-in desk.\nStep 2: Ask how to register.\nStep 3: Keep your documents ready.\n\nProcedures may vary by location.",
    airport: "Airport guide\n\nStep 1: Find the Check-in sign.\nStep 2: Check your airline and flight number.\nStep 3: Follow airport signs to your next step.",
    transport: "Public transportation guide\n\nStep 1: Find your destination.\nStep 2: Check the route and ticket information.\nStep 3: Confirm your stop before boarding.",
    government: "Government office guide\n\nStep 1: Find the correct service counter.\nStep 2: Ask which documents are required.\nStep 3: Follow the staff instructions."

  },

  gu: {

    welcome: "સ્વાગત છે! સરળ માર્ગદર્શન માટે કોઈ સ્થળ પસંદ કરો.",

    hospital: "હોસ્પિટલ માર્ગદર્શન\n\nપગલું 1: Registration અથવા Check-in ડેસ્ક શોધો.\nપગલું 2: નોંધણી કેવી રીતે કરવી તે પૂછો.\nપગલું 3: તમારા દસ્તાવેજો તૈયાર રાખો.\n\nપ્રક્રિયા સ્થળ પ્રમાણે અલગ હોઈ શકે છે.",

    airport: "એરપોર્ટ માર્ગદર્શન\n\nપગલું 1: Check-inનું ચિહ્ન શોધો.\nપગલું 2: તમારી એરલાઇન અને ફ્લાઇટ નંબર તપાસો.\nપગલું 3: આગળ જવા માટે એરપોર્ટનાં ચિહ્નો અનુસરો.",

    transport: "જાહેર પરિવહન માર્ગદર્શન\n\nપગલું 1: તમારું ગંતવ્ય શોધો.\nપગલું 2: માર્ગ અને ટિકિટની માહિતી તપાસો.\nપગલું 3: બસ અથવા ટ્રેનમાં બેસતા પહેલાં તમારું સ્ટોપ ખાતરી કરો.",

    government: "સરકારી કચેરી માર્ગદર્શન\n\nપગલું 1: યોગ્ય સેવા કાઉન્ટર શોધો.\nપગલું 2: કયા દસ્તાવેજો જરૂરી છે તે પૂછો.\nપગલું 3: કર્મચારીઓની સૂચનાઓ અનુસરો."

  }

};

let currentLanguage = "en";

function showGuide(place) {

  const message = document.getElementById("message");

  message.textContent =

    guides[currentLanguage][place] || guides[currentLanguage].welcome;

}

function changeLanguage() {

  const selector = document.getElementById("language");

  currentLanguage = selector.value;

  document.getElementById("message").textContent =

    guides[currentLanguage].welcome;

}

document.addEventListener("DOMContentLoaded", function () {

  const selector = document.getElementById("language");

  if (selector) {

    selector.addEventListener("change", changeLanguage);

  }

});
