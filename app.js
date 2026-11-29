

const translations = {

  en: {

    subtitle: "GLOBAL LIFE NAVIGATOR",

    tagline: "Understand anywhere. Navigate everywhere.",

    description: "Simple step-by-step guidance for places, signs, documents and public services.",

    languageLabel: "Choose your language",

    helpHeading: "Where do you need help?",

    hospital: "Hospital",

    airport: "Airport",

    transport: "Public Transportation",

    government: "Government Office",

    welcome: "Welcome! Choose a place to see simple guidance.",

    listen: "🔊 Listen to Guide",

    stop: "⏹ Stop",

    back: "← Back",

    emergency: "If you need urgent help, tell staff immediately."

  },

  gu: {

    subtitle: "વૈશ્વિક જીવન માર્ગદર્શક",

    tagline: "ક્યાંય સમજો. દરેક જગ્યાએ માર્ગ મેળવો.",

    description: "જગ્યાઓ, ચિહ્નો, દસ્તાવેજો અને જાહેર સેવાઓ માટે સરળ પગલાંવાર માર્ગદર્શન.",

    languageLabel: "તમારી ભાષા પસંદ કરો",

    helpHeading: "તમને ક્યાં મદદ જોઈએ છે?",

    hospital: "હોસ્પિટલ",

    airport: "એરપોર્ટ",

    transport: "જાહેર પરિવહન",

    government: "સરકારી કચેરી",

    welcome: "આપનું સ્વાગત છે! સરળ માર્ગદર્શન મેળવવા માટે કોઈ જગ્યા પસંદ કરો.",

    listen: "🔊 માર્ગદર્શન સાંભળો",

    stop: "⏹ બંધ કરો",

    back: "← પાછા જાઓ",

    emergency: "તાત્કાલિક મદદની જરૂર હોય તો તરત જ સ્ટાફને જણાવો."

  },

  hi: {

    subtitle: "वैश्विक जीवन मार्गदर्शक",

    tagline: "कहीं भी समझें। हर जगह रास्ता पाएँ।",

    description: "स्थानों, संकेतों, दस्तावेज़ों और सार्वजनिक सेवाओं के लिए सरल चरण-दर-चरण मार्गदर्शन।",

    languageLabel: "अपनी भाषा चुनें",

    helpHeading: "आपको कहाँ सहायता चाहिए?",

    hospital: "अस्पताल",

    airport: "हवाई अड्डा",

    transport: "सार्वजनिक परिवहन",

    government: "सरकारी कार्यालय",

    welcome: "आपका स्वागत है! सरल मार्गदर्शन पाने के लिए कोई स्थान चुनें।",

    listen: "🔊 मार्गदर्शन सुनें",

    stop: "⏹ रोकें",

    back: "← वापस जाएँ",

    emergency: "तत्काल सहायता की आवश्यकता हो तो तुरंत कर्मचारियों को बताएँ।"

  },

  es: {

    subtitle: "NAVEGADOR GLOBAL DE LA VIDA",

    tagline: "Comprende en cualquier lugar. Oriéntate en todas partes.",

    description: "Guía sencilla paso a paso para lugares, señales, documentos y servicios públicos.",

    languageLabel: "Elige tu idioma",

    helpHeading: "¿Dónde necesitas ayuda?",

    hospital: "Hospital",

    airport: "Aeropuerto",

    transport: "Transporte público",

    government: "Oficina gubernamental",

    welcome: "¡Bienvenido! Elige un lugar para ver una guía sencilla.",

    listen: "🔊 Escuchar guía",

    stop: "⏹ Detener",

    back: "← Volver",

    emergency: "Si necesitas ayuda urgente, informa al personal inmediatamente."

  },

  fr: {

    subtitle: "NAVIGATEUR MONDIAL DE LA VIE",

    tagline: "Comprendre partout. Se repérer partout.",

    description: "Un guide simple étape par étape pour les lieux, les panneaux, les documents et les services publics.",

    languageLabel: "Choisissez votre langue",

    helpHeading: "Où avez-vous besoin d'aide ?",

    hospital: "Hôpital",

    airport: "Aéroport",

    transport: "Transports publics",

    government: "Bureau gouvernemental",

    welcome: "Bienvenue ! Choisissez un lieu pour consulter un guide simple.",

    listen: "🔊 Écouter le guide",

    stop: "⏹ Arrêter",

    back: "← Retour",

    emergency: "Si vous avez besoin d'une aide urgente, informez immédiatement le personnel."

  },

  ar: {

    subtitle: "دليل الحياة العالمي",

    tagline: "افهم في كل مكان. اعرف طريقك أينما كنت.",

    description: "إرشادات بسيطة خطوة بخطوة للأماكن واللافتات والوثائق والخدمات العامة.",

    languageLabel: "اختر لغتك",

    helpHeading: "أين تحتاج إلى المساعدة؟",

    hospital: "المستشفى",

    airport: "المطار",

    transport: "المواصلات العامة",

    government: "مكتب حكومي",

    welcome: "مرحباً! اختر مكاناً لعرض إرشادات بسيطة.",

    listen: "🔊 استمع إلى الإرشادات",

    stop: "⏹ إيقاف",

    back: "← رجوع",

    emergency: "إذا كنت بحاجة إلى مساعدة عاجلة، فأخبر الموظفين فوراً."

  }

};

const guides = {

  en: {

    hospital: {

      title: "🏥 Hospital Registration Guide",

      steps: [

        "Enter the hospital and look for Registration or Patient Check-in.",

        "Tell the staff that you need to register.",

        "Show your identification and required documents when asked.",

        "Ask where you should wait.",

        "If you need urgent medical help, tell the staff immediately."

      ]

    },

    airport: {

      title: "✈️ Airport Guide",

      steps: [

        "Enter the airport and look for your airline's check-in counter.",

        "Keep your passport, ticket and travel documents ready.",

        "Check in and receive your boarding pass.",

        "Follow the signs to Security and then to your departure gate.",

        "Check the flight information screens for updates."

      ]

    },

    transport: {

      title: "🚌 Public Transportation Guide",

      steps: [

        "Find the bus stop, train station or transit entrance.",

        "Check the route number and destination before boarding.",

        "Buy or validate your ticket if required.",

        "Ask the driver or staff if you are unsure about the route.",

        "Watch for your stop and exit safely."

      ]

    },

    government: {

      title: "🏢 Government Office Guide",

      steps: [

        "Enter the office and look for Reception or Information.",

        "Tell the staff which service you need.",

        "Take a queue number if required.",

        "Keep your identification and documents ready.",

        "Ask the staff if you need help completing a form."

      ]

    }

  },

  gu: {

    hospital: {

      title: "🏥 હોસ્પિટલ નોંધણી માર્ગદર્શિકા",

      steps: [

        "હોસ્પિટલમાં પ્રવેશો અને નોંધણી અથવા દર્દી નોંધણી વિભાગ શોધો.",

        "સ્ટાફને કહો કે તમારે નોંધણી કરાવવી છે.",

        "માગવામાં આવે ત્યારે ઓળખપત્ર અને જરૂરી દસ્તાવેજો બતાવો.",

        "તમારે ક્યાં રાહ જોવી તે પૂછો.",

        "તાત્કાલિક તબીબી મદદની જરૂર હોય તો તરત જ સ્ટાફને જણાવો."

      ]

    },

    airport: {

      title: "✈️ એરપોર્ટ માર્ગદર્શિકા",

      steps: [

        "એરપોર્ટમાં પ્રવેશો અને તમારી એરલાઇનનું ચેક-ઇન કાઉન્ટર શોધો.",

        "પાસપોર્ટ, ટિકિટ અને મુસાફરીના દસ્તાવેજો તૈયાર રાખો.",

        "ચેક-ઇન કરાવો અને બોર્ડિંગ પાસ મેળવો.",

        "સુરક્ષા તપાસ અને ત્યારબાદ તમારા પ્રસ્થાન ગેટના ચિહ્નો અનુસરો.",

        "ફ્લાઇટની નવી માહિતી માટે માહિતી સ્ક્રીન તપાસો."

      ]

    },

    transport: {

      title: "🚌 જાહેર પરિવહન માર્ગદર્શિકા",

      steps: [

        "બસ સ્ટોપ, રેલવે સ્ટેશન અથવા પરિવહન પ્રવેશદ્વાર શોધો.",

        "બસ અથવા ટ્રેનમાં ચઢતાં પહેલાં રૂટ નંબર અને ગંતવ્ય તપાસો.",

        "જરૂર હોય તો ટિકિટ ખરીદો અથવા માન્ય કરાવો.",

        "માર્ગ વિશે ખાતરી ન હોય તો ડ્રાઇવર અથવા સ્ટાફને પૂછો.",

        "તમારું સ્ટોપ આવે ત્યારે ધ્યાનથી અને સુરક્ષિત રીતે ઉતરો."

      ]

    },

    government: {

      title: "🏢 સરકારી કચેરી માર્ગદર્શિકા",

      steps: [

        "કચેરીમાં પ્રવેશો અને સ્વાગત કક્ષ અથવા માહિતી વિભાગ શોધો.",

        "તમારે કઈ સેવા જોઈએ છે તે સ્ટાફને જણાવો.",

        "જરૂર હોય તો કતારનો નંબર મેળવો.",

        "તમારું ઓળખપત્ર અને જરૂરી દસ્તાવેજો તૈયાર રાખો.",

        "ફોર્મ ભરવામાં મદદ જોઈએ તો સ્ટાફને પૂછો."

      ]

    }

  },

  hi: {

    hospital: {

      title: "🏥 अस्पताल पंजीकरण मार्गदर्शिका",

      steps: [

        "अस्पताल में प्रवेश करें और पंजीकरण या मरीज चेक-इन विभाग खोजें।",

        "कर्मचारियों को बताएँ कि आपको पंजीकरण कराना है।",

        "माँगे जाने पर पहचान पत्र और आवश्यक दस्तावेज़ दिखाएँ।",

        "पूछें कि आपको कहाँ इंतज़ार करना चाहिए।",

        "तत्काल चिकित्सा सहायता की आवश्यकता हो तो तुरंत कर्मचारियों को बताएँ।"

      ]

    },

    airport: {

      title: "✈️ हवाई अड्डा मार्गदर्शिका",

      steps: [

        "हवाई अड्डे में प्रवेश करें और अपनी एयरलाइन का चेक-इन काउंटर खोजें।",

        "पासपोर्ट, टिकट और यात्रा दस्तावेज़ तैयार रखें।",

        "चेक-इन करें और बोर्डिंग पास प्राप्त करें।",

        "सुरक्षा जाँच और फिर अपने प्रस्थान द्वार के संकेतों का पालन करें।",

        "उड़ान की जानकारी के लिए सूचना स्क्रीन देखते रहें।"

      ]

    },

    transport: {

      title: "🚌 सार्वजनिक परिवहन मार्गदर्शिका",

      steps: [

        "बस स्टॉप, रेलवे स्टेशन या परिवहन प्रवेश द्वार खोजें।",

        "चढ़ने से पहले मार्ग संख्या और गंतव्य जाँचें।",

        "आवश्यक होने पर टिकट खरीदें या मान्य कराएँ।",

        "मार्ग के बारे में संदेह हो तो चालक या कर्मचारियों से पूछें।",

        "अपने स्टॉप पर ध्यान दें और सुरक्षित रूप से उतरें।"

      ]

    },

    government: {

      title: "🏢 सरकारी कार्यालय मार्गदर्शिका",

      steps: [

        "कार्यालय में प्रवेश करें और स्वागत कक्ष या सूचना विभाग खोजें।",

        "कर्मचारियों को बताएँ कि आपको कौन-सी सेवा चाहिए।",

        "आवश्यक होने पर कतार का नंबर लें।",

        "अपना पहचान पत्र और आवश्यक दस्तावेज़ तैयार रखें।",

        "फॉर्म भरने में सहायता चाहिए तो कर्मचारियों से पूछें।"

      ]

    }

  },

  es: {

    hospital: {

      title: "🏥 Guía de registro en el hospital",

      steps: [

        "Entre al hospital y busque Registro o Admisión de pacientes.",

        "Diga al personal que necesita registrarse.",

        "Muestre su identificación y los documentos necesarios cuando se los pidan.",

        "Pregunte dónde debe esperar.",

        "Si necesita atención médica urgente, informe al personal inmediatamente."

      ]

    },

    airport: {

      title: "✈️ Guía del aeropuerto",

      steps: [

        "Entre al aeropuerto y busque el mostrador de su aerolínea.",

        "Tenga preparado su pasaporte, billete y documentos de viaje.",

        "Realice el registro y reciba su tarjeta de embarque.",

        "Siga las señales de seguridad y después las de su puerta de salida.",

        "Consulte las pantallas de información para conocer los cambios del vuelo."

      ]

    },

    transport: {

      title: "🚌 Guía del transporte público",

      steps: [

        "Busque la parada de autobús, estación de tren o entrada de transporte.",

        "Compruebe el número de ruta y el destino antes de subir.",

        "Compre o valide su billete si es necesario.",

        "Pregunte al conductor o al personal si tiene dudas sobre la ruta.",

        "Preste atención a su parada y salga con cuidado."

      ]

    },

    government: {

      title: "🏢 Guía de la oficina gubernamental",

      steps: [

        "Entre en la oficina y busque Recepción o Información.",

        "Explique al personal qué servicio necesita.",

        "Tome un número de turno si es necesario.",

        "Tenga preparados su identificación y documentos.",

        "Pida ayuda al personal si necesita completar un formulario."

      ]

    }

  },

  fr: {

    hospital: {

      title: "🏥 Guide d'inscription à l'hôpital",

      steps: [

        "Entrez dans l'hôpital et cherchez l'accueil ou l'inscription des patients.",

        "Dites au personnel que vous devez vous inscrire.",

        "Présentez votre pièce d'identité et les documents demandés.",

        "Demandez où vous devez attendre.",

        "Si vous avez besoin de soins urgents, prévenez immédiatement le personnel."

      ]

    },

    airport: {

      title: "✈️ Guide de l'aéroport",

      steps: [

        "Entrez dans l'aéroport et cherchez le comptoir de votre compagnie aérienne.",

        "Préparez votre passeport, votre billet et vos documents de voyage.",

        "Enregistrez-vous et récupérez votre carte d'embarquement.",

        "Suivez les panneaux vers le contrôle de sécurité puis votre porte d'embarquement.",

        "Consultez les écrans d'information pour connaître les changements de vol."

      ]

    },

    transport: {

      title: "🚌 Guide des transports publics",

      steps: [

        "Trouvez l'arrêt de bus, la gare ou l'entrée des transports.",

        "Vérifiez le numéro de ligne et la destination avant de monter.",

        "Achetez ou validez votre billet si nécessaire.",

        "Demandez au conducteur ou au personnel si vous avez un doute.",

        "Surveillez votre arrêt et descendez prudemment."

      ]

    },

    government: {

      title: "🏢 Guide du bureau gouvernemental",

      steps: [

        "Entrez dans le bureau et cherchez l'accueil ou le service d'information.",

        "Expliquez au personnel le service dont vous avez besoin.",

        "Prenez un numéro de file d'attente si nécessaire.",

        "Préparez votre pièce d'identité et vos documents.",

        "Demandez de l'aide pour remplir un formulaire si nécessaire."

      ]

    }

  },

  ar: {

    hospital: {

      title: "🏥 دليل التسجيل في المستشفى",

      steps: [

        "ادخل المستشفى وابحث عن قسم التسجيل أو استقبال المرضى.",

        "أخبر الموظفين أنك بحاجة إلى التسجيل.",

        "قدّم بطاقة الهوية والوثائق المطلوبة عند الطلب.",

        "اسأل أين يجب أن تنتظر.",

        "إذا كنت بحاجة إلى رعاية طبية عاجلة، فأخبر الموظفين فوراً."

      ]

    },

    airport: {

      title: "✈️ دليل المطار",

      steps: [

        "ادخل المطار وابحث عن مكتب تسجيل شركة الطيران الخاصة بك.",

        "جهّز جواز السفر والتذكرة ووثائق السفر.",

        "أكمل إجراءات التسجيل واستلم بطاقة الصعود إلى الطائرة.",

        "اتبع اللافتات إلى التفتيش الأمني ثم إلى بوابة المغادرة.",

        "تابع شاشات المعلومات لمعرفة أي تغييرات في الرحلة."

      ]

    },

    transport: {

      title: "🚌 دليل المواصلات العامة",

      steps: [

        "ابحث عن موقف الحافلات أو محطة القطار أو مدخل النقل.",

        "تحقق من رقم المسار والوجهة قبل الصعود.",

        "اشترِ التذكرة أو اعتمدها إذا كان ذلك مطلوباً.",

        "اسأل السائق أو الموظفين إذا لم تكن متأكداً من الطريق.",

        "انتبه إلى محطتك وانزل بأمان."

      ]

    },

    government: {

      title: "🏢 دليل المكتب الحكومي",

      steps: [

        "ادخل المكتب وابحث عن الاستقبال أو قسم المعلومات.",

        "أخبر الموظفين بالخدمة التي تحتاج إليها.",

        "خذ رقم انتظار إذا كان ذلك مطلوباً.",

        "جهّز بطاقة الهوية والوثائق المطلوبة.",

        "اطلب المساعدة إذا كنت بحاجة إلى مساعدة في تعبئة نموذج."

      ]

    }

  }

};

let currentLanguage = "en";

let currentPlace = null;

const languageVoices = {

  en: "en-US",

  gu: "gu-IN",

  hi: "hi-IN",

  es: "es-ES",

  fr: "fr-FR",

  ar: "ar-SA"

};

function getText(id) {

  return document.getElementById(id);

}

function updateScreenLanguage() {

  const t = translations[currentLanguage] || translations.en;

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

  Object.keys(textElements).forEach(function(id) {

    const element = getText(id);

    if (element) {

      element.textContent = textElements[id];

    }

  });

  const languageSelect = getText("language");

  if (languageSelect) {

    languageSelect.value = currentLanguage;

  }

  document.documentElement.lang = currentLanguage;

  document.documentElement.dir =

    currentLanguage === "ar" ? "rtl" : "ltr";

  if (currentPlace) {

    showGuide(currentPlace);

  } else {

    showWelcome();

  }

}

function showWelcome() {

  stopSpeaking();

  currentPlace = null;

  const message = getText("message");

  if (!message) return;

  const t = translations[currentLanguage] || translations.en;

  message.innerHTML = "";

  const welcome = document.createElement("p");

  welcome.textContent = t.welcome;

  message.appendChild(welcome);

}

function showGuide(place) {

  stopSpeaking();

  const languageGuides = guides[currentLanguage] || guides.en;

  const guide = languageGuides[place];

  if (!guide) return;

  currentPlace = place;

  const t = translations[currentLanguage] || translations.en;

  const message = getText("message");

  if (!message) return;

  message.innerHTML = "";

  const heading = document.createElement("h2");

  heading.textContent = guide.title;

  message.appendChild(heading);

  const list = document.createElement("ol");

  guide.steps.forEach(function(step) {

    const item = document.createElement("li");

    item.textContent = step;

    list.appendChild(item);

  });

  message.appendChild(list);

  const emergency = document.createElement("p");

  emergency.textContent = "⚠️ " + t.emergency;

  message.appendChild(emergency);

  const listenButton = document.createElement("button");

  listenButton.type = "button";

  listenButton.textContent = t.listen;

  listenButton.addEventListener("click", function() {

    speakGuide(guide);

  });

  message.appendChild(listenButton);

  const stopButton = document.createElement("button");

  stopButton.type = "button";

  stopButton.textContent = t.stop;

  stopButton.addEventListener("click", stopSpeaking);

  message.appendChild(stopButton);

  const backButton = document.createElement("button");

  backButton.type = "button";

  backButton.textContent = t.back;

  backButton.addEventListener("click", showWelcome);

  message.appendChild(backButton);

}

function speakGuide(guide) {

  stopSpeaking();

  if (!("speechSynthesis" in window)) {

    alert("Speech is not supported by this browser.");

    return;

  }

  const text = guide.title + ". " + guide.steps.join(". ");

  const speech = new SpeechSynthesisUtterance(text);

  speech.lang = languageVoices[currentLanguage] || "en-US";

  speech.rate = 0.85;

  speech.pitch = 1;

  const voices = window.speechSynthesis.getVoices();

  const matchingVoice = voices.find(function(voice) {

    return voice.lang.toLowerCase().startsWith(

      speech.lang.toLowerCase().split("-")[0]

    );

  });

  if (matchingVoice) {

    speech.voice = matchingVoice;

  }

  window.speechSynthesis.speak(speech);

}

function stopSpeaking() {

  if ("speechSynthesis" in window) {

    window.speechSynthesis.cancel();

  }

}

function changeLanguage(language) {

  if (!translations[language]) {

    language = "en";

  }

  currentLanguage = language;

  updateScreenLanguage();

}

document.addEventListener("DOMContentLoaded", function() {

  const languageSelect = getText("language");

  if (languageSelect) {

    languageSelect.addEventListener("change", function() {

      changeLanguage(this.value);

    });

    currentLanguage = languageSelect.value || "en";

  }

  const hospitalButton = getText("hospital-button");

  const airportButton = getText("airport-button");

  const transportButton = getText("transport-button");

  const governmentButton = getText("government-button");

  if (hospitalButton) {

    hospitalButton.addEventListener("click", function() {

      showGuide("hospital");

    });

  }

  if (airportButton) {

    airportButton.addEventListener("click", function() {

      showGuide("airport");

    });

  }

  if (transportButton) {

    transportButton.addEventListener("click", function() {

      showGuide("transport");

    });

  }

  if (governmentButton) {

    governmentButton.addEventListener("click", function() {

      showGuide("government");

    });

  }

  updateScreenLanguage();

});

// Make guide functions available to HTML onclick attributes.

window.showGuide = showGuide;

window.updateScreenLanguage = updateScreenLanguage;

window.changeLanguage = changeLanguage;

window.stopSpeaking = stopSpeaking;
