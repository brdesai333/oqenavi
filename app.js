

const translations = {

  en: {

    subtitle: "GLOBAL LIFE NAVIGATOR",

    tagline: "Understand anywhere. Navigate everywhere.",

    description: "Simple step-by-step guidance for places, signs, documents and public services.",

    languageLabel: "Choose your language",

    helpHeading: "Where do you need help?",

    hospital: "Hospital",

    airport: "Airport",

    transport: "Public Transport",

    government: "Government Office",

    welcome: "Welcome! Choose a place above to receive step-by-step guidance.",

    back: "← Back to places"

  },

  gu: {

    subtitle: "વૈશ્વિક જીવન માર્ગદર્શક",

    tagline: "ક્યાંય સમજો. દરેક જગ્યાએ માર્ગદર્શન મેળવો.",

    description: "સ્થળો, ચિહ્નો, દસ્તાવેજો અને જાહેર સેવાઓ માટે સરળ પગલું-દર-પગલું માર્ગદર્શન.",

    languageLabel: "તમારી ભાષા પસંદ કરો",

    helpHeading: "તમને ક્યાં મદદની જરૂર છે?",

    hospital: "હોસ્પિટલ",

    airport: "એરપોર્ટ",

    transport: "જાહેર પરિવહન",

    government: "સરકારી કચેરી",

    welcome: "સ્વાગત છે! માર્ગદર્શન માટે ઉપરનું સ્થળ પસંદ કરો.",

    back: "← સ્થળોની યાદીમાં પાછા જાઓ"

  },

  hi: {

    subtitle: "वैश्विक जीवन मार्गदर्शक",

    tagline: "कहीं भी समझें। हर जगह मार्गदर्शन पाएँ।",

    description: "स्थानों, संकेतों, दस्तावेज़ों और सार्वजनिक सेवाओं के लिए सरल चरण-दर-चरण मार्गदर्शन।",

    languageLabel: "अपनी भाषा चुनें",

    helpHeading: "आपको कहाँ मदद चाहिए?",

    hospital: "अस्पताल",

    airport: "हवाई अड्डा",

    transport: "सार्वजनिक परिवहन",

    government: "सरकारी कार्यालय",

    welcome: "स्वागत है! मार्गदर्शन के लिए ऊपर कोई स्थान चुनें।",

    back: "← स्थानों पर वापस जाएँ"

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

    welcome: "¡Bienvenido! Elige un lugar de arriba para recibir orientación paso a paso.",

    back: "← Volver a los lugares"

  },

  fr: {

    subtitle: "NAVIGATEUR MONDIAL DE LA VIE",

    tagline: "Comprenez partout. Trouvez votre chemin partout.",

    description: "Des conseils simples, étape par étape, pour les lieux, les panneaux, les documents et les services publics.",

    languageLabel: "Choisissez votre langue",

    helpHeading: "De quelle aide avez-vous besoin ?",

    hospital: "Hôpital",

    airport: "Aéroport",

    transport: "Transports publics",

    government: "Bureau administratif",

    welcome: "Bienvenue ! Choisissez un lieu ci-dessus pour recevoir des conseils étape par étape.",

    back: "← Retour aux lieux"

  },

  ar: {

    subtitle: "دليل الحياة العالمي",

    tagline: "افهم أينما كنت. اعثر على طريقك في كل مكان.",

    description: "إرشادات بسيطة خطوة بخطوة للأماكن واللافتات والوثائق والخدمات العامة.",

    languageLabel: "اختر لغتك",

    helpHeading: "أين تحتاج إلى المساعدة؟",

    hospital: "المستشفى",

    airport: "المطار",

    transport: "المواصلات العامة",

    government: "مكتب حكومي",

    welcome: "مرحبًا! اختر مكانًا أعلاه للحصول على إرشادات خطوة بخطوة.",

    back: "← العودة إلى الأماكن"

  }

};

const guides = {

  en: {

    hospital: [

      "Hospital Registration Guide",

      "Enter the hospital and look for Registration or Patient Check-in.",

      "Tell the staff that you need to register.",

      "Show your identification and any requested documents.",

      "Ask where you should wait.",

      "If you need urgent medical help, tell hospital staff immediately."

    ],

    airport: [

      "Airport Guide",

      "Check your flight number and departure time.",

      "Find your airline's check-in counter.",

      "Show your passport and travel documents when requested.",

      "Follow signs to Security.",

      "Check the information screens for your gate."

    ],

    transport: [

      "Public Transport Guide",

      "Find the correct bus, train or metro stop.",

      "Check the route and destination.",

      "Buy or validate your ticket as required.",

      "Ask staff if you are unsure which vehicle to take.",

      "Watch for your stop and exit safely."

    ],

    government: [

      "Government Office Guide",

      "Check which service or department you need.",

      "Look for the information or reception desk.",

      "Ask for the correct form or application process.",

      "Keep your documents ready.",

      "Ask for a receipt or reference number if provided."

    ]

  },

  gu: {

    hospital: [

      "હોસ્પિટલ નોંધણી માર્ગદર્શિકા",

      "હોસ્પિટલમાં પ્રવેશો અને Registration અથવા Patient Check-in શોધો.",

      "સ્ટાફને કહો કે તમારે નોંધણી કરાવવી છે.",

      "માંગવામાં આવે ત્યારે ઓળખપત્ર અને જરૂરી દસ્તાવેજો બતાવો.",

      "ક્યાં રાહ જોવી તે પૂછો.",

      "તાત્કાલિક તબીબી મદદની જરૂર હોય તો તરત સ્ટાફને જણાવો."

    ],

    airport: [

      "એરપોર્ટ માર્ગદર્શિકા",

      "તમારી ફ્લાઇટ નંબર અને સમય તપાસો.",

      "તમારી એરલાઇનનું ચેક-ઇન કાઉન્ટર શોધો.",

      "માંગવામાં આવે ત્યારે પાસપોર્ટ અને મુસાફરીના દસ્તાવેજો બતાવો.",

      "Security ના ચિહ્નોને અનુસરો.",

      "તમારા ગેટની માહિતી સ્ક્રીન પર તપાસો."

    ],

    transport: [

      "જાહેર પરિવહન માર્ગદર્શિકા",

      "યોગ્ય બસ, ટ્રેન અથવા મેટ્રો સ્ટોપ શોધો.",

      "માર્ગ અને ગંતવ્ય તપાસો.",

      "જરૂરી હોય તેમ ટિકિટ ખરીદો અથવા માન્ય કરાવો.",

      "કયું વાહન લેવું તે સમજાતું ન હોય તો સ્ટાફને પૂછો.",

      "તમારો સ્ટોપ આવે ત્યારે સાવધાનીથી ઉતરો."

    ],

    government: [

      "સરકારી કચેરી માર્ગદર્શિકા",

      "તમને કઈ સેવા અથવા વિભાગની જરૂર છે તે તપાસો.",

      "માહિતી કાઉન્ટર અથવા રિસેપ્શન શોધો.",

      "યોગ્ય ફોર્મ અથવા અરજી પ્રક્રિયા વિશે પૂછો.",

      "તમારા દસ્તાવેજો તૈયાર રાખો.",

      "રસીદ અથવા સંદર્ભ નંબર મળે તો સાચવી રાખો."

    ]

  },

  hi: {

    hospital: [

      "अस्पताल पंजीकरण मार्गदर्शिका",

      "अस्पताल में प्रवेश करें और Registration या Patient Check-in खोजें।",

      "कर्मचारियों को बताएं कि आपको पंजीकरण कराना है।",

      "मांगे जाने पर पहचान पत्र और आवश्यक दस्तावेज़ दिखाएं।",

      "पूछें कि आपको कहाँ इंतज़ार करना चाहिए।",

      "तुरंत चिकित्सा सहायता चाहिए तो अस्पताल के कर्मचारियों को बताएं।"

    ],

    airport: [

      "हवाई अड्डा मार्गदर्शिका",

      "अपनी उड़ान संख्या और प्रस्थान का समय जांचें।",

      "अपनी एयरलाइन का चेक-इन काउंटर खोजें।",

      "मांगे जाने पर पासपोर्ट और यात्रा दस्तावेज़ दिखाएं।",

      "सुरक्षा जांच के संकेतों का पालन करें।",

      "अपने गेट की जानकारी स्क्रीन पर जांचें।"

    ],

    transport: [

      "सार्वजनिक परिवहन मार्गदर्शिका",

      "सही बस, ट्रेन या मेट्रो स्टॉप खोजें।",

      "मार्ग और गंतव्य जांचें।",

      "आवश्यकतानुसार टिकट खरीदें या मान्य कराएं।",

      "वाहन के बारे में संदेह हो तो कर्मचारियों से पूछें।",

      "अपने स्टॉप पर ध्यान दें और सुरक्षित उतरें।"

    ],

    government: [

      "सरकारी कार्यालय मार्गदर्शिका",

      "जांचें कि आपको किस सेवा या विभाग की आवश्यकता है।",

      "सूचना काउंटर या रिसेप्शन खोजें।",

      "सही फॉर्म या आवेदन प्रक्रिया के बारे में पूछें।",

      "अपने दस्तावेज़ तैयार रखें।",

      "यदि रसीद या संदर्भ संख्या मिले तो उसे संभालकर रखें।"

    ]

  },

  es: {

    hospital: [

      "Guía de registro en el hospital",

      "Entre al hospital y busque Registro o Admisión de pacientes.",

      "Informe al personal que necesita registrarse.",

      "Muestre su identificación y los documentos que le soliciten.",

      "Pregunte dónde debe esperar.",

      "Si necesita atención médica urgente, avise al personal inmediatamente."

    ],

    airport: [

      "Guía del aeropuerto",

      "Compruebe el número y la hora de salida de su vuelo.",

      "Busque el mostrador de registro de su aerolínea.",

      "Muestre su pasaporte y documentos de viaje cuando se los soliciten.",

      "Siga las señales hacia Seguridad.",

      "Consulte las pantallas para encontrar la puerta de embarque."

    ],

    transport: [

      "Guía de transporte público",

      "Encuentre la parada correcta de autobús, tren o metro.",

      "Compruebe la ruta y el destino.",

      "Compre o valide su billete según sea necesario.",

      "Si no sabe qué vehículo tomar, pregunte al personal.",

      "Esté atento a su parada y baje con cuidado."

    ],

    government: [

      "Guía de oficinas gubernamentales",

      "Compruebe qué servicio o departamento necesita.",

      "Busque el mostrador de información o recepción.",

      "Pregunte cuál es el formulario o proceso de solicitud correcto.",

      "Tenga preparados sus documentos.",

      "Si recibe un recibo o número de referencia, guárdelo."

    ]

  },

  fr: {

    hospital: [

      "Guide d'inscription à l'hôpital",

      "Entrez dans l'hôpital et cherchez le service d'inscription ou d'accueil des patients.",

      "Indiquez au personnel que vous devez vous inscrire.",

      "Présentez votre pièce d'identité et les documents demandés.",

      "Demandez où vous devez attendre.",

      "Si vous avez besoin de soins médicaux urgents, informez immédiatement le personnel."

    ],

    airport: [

      "Guide de l'aéroport",

      "Vérifiez le numéro et l'heure de départ de votre vol.",

      "Trouvez le comptoir d'enregistrement de votre compagnie aérienne.",

      "Présentez votre passeport et vos documents de voyage lorsqu'on vous les demande.",

      "Suivez les panneaux indiquant le contrôle de sécurité.",

      "Consultez les écrans pour trouver votre porte d'embarquement."

    ],

    transport: [

      "Guide des transports publics",

      "Trouvez le bon arrêt de bus, de train ou de métro.",

      "Vérifiez l'itinéraire et la destination.",

      "Achetez ou validez votre billet si nécessaire.",

      "Si vous ne savez pas quel véhicule prendre, demandez au personnel.",

      "Surveillez votre arrêt et descendez prudemment."

    ],

    government: [

      "Guide des services administratifs",

      "Vérifiez le service ou le département dont vous avez besoin.",

      "Cherchez le bureau d'information ou l'accueil.",

      "Demandez quel formulaire ou quelle procédure suivre.",

      "Préparez vos documents.",

      "Si vous recevez un reçu ou un numéro de référence, conservez-le."

    ]

  },

  ar: {

    hospital: [

      "دليل التسجيل في المستشفى",

      "ادخل المستشفى وابحث عن التسجيل أو استقبال المرضى.",

      "أخبر الموظفين أنك تحتاج إلى التسجيل.",

      "قدم بطاقة هويتك والوثائق المطلوبة.",

      "اسأل أين يمكنك الانتظار.",

      "إذا كنت بحاجة إلى مساعدة طبية عاجلة، فأخبر الموظفين فورًا."

    ],

    airport: [

      "دليل المطار",

      "تحقق من رقم رحلتك ووقت المغادرة.",

      "ابحث عن مكتب تسجيل الوصول الخاص بشركة الطيران.",

      "قدم جواز سفرك ووثائق السفر عند الطلب.",

      "اتبع اللافتات المؤدية إلى التفتيش الأمني.",

      "تحقق من الشاشات لمعرفة بوابة المغادرة."

    ],

    transport: [

      "دليل المواصلات العامة",

      "ابحث عن محطة الحافلة أو القطار أو المترو المناسبة.",

      "تحقق من المسار والوجهة.",

      "اشترِ تذكرتك أو تحقق من صلاحيتها حسب الحاجة.",

      "إذا لم تعرف أي وسيلة نقل تختار، فاسأل الموظفين.",

      "انتبه إلى محطتك وانزل بأمان."

    ],

    government: [

      "دليل المكتب الحكومي",

      "تحقق من الخدمة أو القسم الذي تحتاج إليه.",

      "ابحث عن مكتب المعلومات أو الاستقبال.",

      "اسأل عن النموذج الصحيح أو إجراءات تقديم الطلب.",

      "جهّز وثائقك.",

      "إذا حصلت على إيصال أو رقم مرجعي، فاحتفظ به."

    ]

  }

};


let currentLanguage = "en";

const placeIcons = {

  hospital: "🏥",

  airport: "✈️",

  transport: "🚌",

  government: "🏛️"

};

const stepIcons = ["➡️", "🪪", "📄", "ℹ️", "⚠️"];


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

    voice.lang.toLowerCase() === selectedLanguage.toLowerCase()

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

  message.replaceChildren();

  const welcomeMessage = document.createElement("p");

  welcomeMessage.textContent =

    translations[currentLanguage].welcome;

  message.appendChild(welcomeMessage);

  updateScreenLanguage();

});

  message.appendChild(backButton);

}


  

  

  
