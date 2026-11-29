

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
