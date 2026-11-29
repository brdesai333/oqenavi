


function showGuide(place) {

  const message = document.getElementById("message");

  const guide = guides[currentLanguage]?.[place];

  if (!message || !guide) return;

  if ("speechSynthesis" in window) {

    window.speechSynthesis.cancel();

  }

  message.replaceChildren();

  const heading = document.createElement("h3");

  heading.textContent = `${placeIcons[place]} ${guide[0]}`;

  message.appendChild(heading);

  guide.slice(1).forEach((step, index) => {

    const paragraph = document.createElement("p");

    paragraph.textContent = `${stepIcons[index]} ${step}`;

    paragraph.style.fontSize = "16px";

    paragraph.style.lineHeight = "1.7";

    paragraph.style.margin = "12px 0";

    message.appendChild(paragraph);

  });

  const voiceLanguages = {

    en: "en-US",

    gu: "gu-IN",

    hi: "hi-IN",

    es: "es-ES",

    fr: "fr-FR",

    ar: "ar-SA"

  };

  const buttonLabels = {

    en: { listen: "🔊 Listen to Guide", stop: "⏹ Stop" },

    gu: { listen: "🔊 માર્ગદર્શન સાંભળો", stop: "⏹ બંધ કરો" },

    hi: { listen: "🔊 मार्गदर्शन सुनें", stop: "⏹ रोकें" },

    es: { listen: "🔊 Escuchar guía", stop: "⏹ Detener" },

    fr: { listen: "🔊 Écouter le guide", stop: "⏹ Arrêter" },

    ar: { listen: "🔊 استمع إلى الدليل", stop: "⏹ إيقاف" }

  };

  const labels = buttonLabels[currentLanguage] || buttonLabels.en;

  const listenButton = document.createElement("button");

  listenButton.type = "button";

  listenButton.textContent = labels.listen;

  listenButton.style.margin = "12px 5px";

  listenButton.style.padding = "12px 16px";

  listenButton.style.backgroundColor = "#167d45";

  listenButton.style.color = "#ffffff";

  listenButton.style.border = "none";

  listenButton.style.borderRadius = "8px";

  listenButton.style.fontSize = "16px";

  listenButton.addEventListener("click", () => {

    if (!("speechSynthesis" in window)) {

      alert("Speech is not supported on this browser.");

      return;

    }

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(

      guide.join(". ")

    );

    speech.lang = voiceLanguages[currentLanguage] || "en-US";

    speech.rate = 0.85;

    window.speechSynthesis.speak(speech);

  });

  message.appendChild(listenButton);

  const stopButton = document.createElement("button");

  stopButton.type = "button";

  stopButton.textContent = labels.stop;

  stopButton.style.margin = "12px 5px";

  stopButton.style.padding = "12px 16px";

  stopButton.style.backgroundColor = "#a83232";

  stopButton.style.color = "#ffffff";

  stopButton.style.border = "none";

  stopButton.style.borderRadius = "8px";

  stopButton.style.fontSize = "16px";

  stopButton.addEventListener("click", () => {

    if ("speechSynthesis" in window) {

      window.speechSynthesis.cancel();

    }

  });

  message.appendChild(stopButton);

  const backButton = document.createElement("button");

  backButton.type = "button";

  backButton.textContent = translations[currentLanguage].back;

  backButton.style.display = "block";

  backButton.style.margin = "20px auto";

  backButton.style.padding = "12px 20px";

  backButton.style.backgroundColor = "#14244a";

  backButton.style.color = "#ffffff";

  backButton.style.border = "none";

  backButton.style.borderRadius = "8px";

  backButton.style.fontSize = "16px";

  backButton.addEventListener("click", () => {

    if ("speechSynthesis" in window) {

      window.speechSynthesis.cancel();

    }

    updateScreenLanguage();

  });

  message.appendChild(backButton);

}
  listenButton.addEventListener("click", () => {

    if (!("speechSynthesis" in window)) {

      alert("Speech is not supported on this browser.");

      return;

    }

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(

      guide.join(". ")

    );

    const languageCodes = {

      en: "en-US",

      gu: "gu-IN",

      hi: "hi-IN",

      es: "es-ES",

      fr: "fr-FR",

      ar: "ar-SA"

    };

    const selectedLanguage =

      languageCodes[currentLanguage] || "en-US";

    speech.lang = selectedLanguage;

    speech.rate = 0.85;

    const voices = window.speechSynthesis.getVoices();

    const selectedVoice = voices.find(voice =>

      voice.lang.toLowerCase() ===

      selectedLanguage.toLowerCase()

    ) || voices.find(voice =>

      voice.lang.toLowerCase().startsWith(

        selectedLanguage.split("-")[0].toLowerCase()

      )

    );

    if (selectedVoice) {

      speech.voice = selectedVoice;

    }

    window.speechSynthesis.speak(speech);

  });

  message.appendChild(listenButton);
