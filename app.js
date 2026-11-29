const translations = {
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
    welcome: "Welcome! Choose a place above to receive step-by-step guidance."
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

    welcome: "સ્વાગત છે! માર્ગદર્શન માટે ઉપરનું સ્થળ પસંદ કરો."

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

    welcome: "स्वागत है! मार्गदर्शन के लिए ऊपर कोई स्थान चुनें।"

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

    welcome: "¡Bienvenido! Elige un lugar de arriba para recibir orientación paso a paso."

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

    welcome: "Bienvenue ! Choisissez un lieu ci-dessus pour recevoir des conseils étape par étape."

  }

};

const guides = {

  en: {

    hospital: [

      "Hospital Registration Guide",

      "1. Enter the hospital and look for Registration or Patient Check-in.",

      "2. Tell the staff that you need to register.",

      "3. Show your identification and any requested documents.",

      "4. Ask where you should wait.",

      "5. If you need urgent medical help, tell hospital staff immediately."

    ],

    airport: [

      "Airport Guide",

      "1. Check your flight number and departure time.",

      "2. Find your airline's check-in counter.",

      "3. Show your passport and travel documents when requested.",

      "4. Follow signs to Security.",

      "5. Check the information screens for your gate."

    ],

    transport: [

      "Public Transport Guide",

      "1. Find the correct bus, train or metro stop.",

      "2. Check the route and destination.",

      "3. Buy or validate your ticket as required.",

      "4. Ask staff if you are unsure which vehicle to take.",

      "5. Watch for your stop and exit safely."

    ],

    government: [

      "Government Office Guide",

      "1. Check which service or department you need.",

      "2. Look for the information or reception desk.",

      "3. Ask for the correct form or application process.",

      "4. Keep your documents ready.",

      "5. Ask for a receipt or reference number if provided."

    ]

  },

  gu: {

    hospital: [

      "હોસ્પિટલ નોંધણી માર્ગદર્શિકા",

      "1. હોસ્પિટલમાં પ્રવેશો અને Registration અથવા Patient Check-in શોધો.",

      "2. સ્ટાફને કહો કે તમારે નોંધણી કરાવવી છે.",

      "3. માંગવામાં આવે ત્યારે ઓળખપત્ર અને જરૂરી દસ્તાવેજો બતાવો.",

      "4. ક્યાં રાહ જોવી તે પૂછો.",

      "5. તાત્કાલિક તબીબી મદદની જરૂર હોય તો તરત સ્ટાફને જણાવો."

    ],

    airport: [

      "એરપોર્ટ માર્ગદર્શિકા",

      "1. તમારી ફ્લાઇટ નંબર અને સમય તપાસો.",

      "2. તમારી એરલાઇનનું ચેક-ઇન કાઉન્ટર શોધો.",

      "3. માંગવામાં આવે ત્યારે પાસપોર્ટ અને મુસાફરીના દસ્તાવેજો બતાવો.",

      "4. Security ના ચિહ્નોને અનુસરો.",

      "5. તમારી ગેટની માહિતી સ્ક્રીન પર તપાસો."

    ],

    transport: [

      "જાહેર પરિવહન માર્ગદર્શિકા",

      "1. યોગ્ય બસ, ટ્રેન અથવા મેટ્રો સ્ટોપ શોધો.",

      "2. માર્ગ અને ગંતવ્ય તપાસો.",

      "3. જરૂરી હોય તેમ ટિકિટ ખરીદો અથવા માન્ય કરાવો.",

      "4. કયું વાહન લેવું તે સમજાતું ન હોય તો સ્ટાફને પૂછો.",

      "5. તમારો સ્ટોપ આવે ત્યારે સાવધાનીથી ઉતરો."

    ],

    government: [

      "સરકારી કચેરી માર્ગદર્શિકા",

      "1. તમને કઈ સેવા અથવા વિભાગની જરૂર છે તે તપાસો.",

      "2. માહિતી કાઉન્ટર અથવા રિસેપ્શન શોધો.",

      "3. યોગ્ય ફોર્મ અથવા અરજી પ્રક્રિયા વિશે પૂછો.",

      "4. તમારા દસ્તાવેજો તૈયાર રાખો.",

      "5. રસીદ અથવા સંદર્ભ નંબર મળે તો સાચવી રાખો."

    ]

  },

  hi: {

    hospital: [

      "अस्पताल पंजीकरण मार्गदर्शिका",

      "1. अस्पताल में प्रवेश करें और Registration या Patient Check-in खोजें।",

      "2. कर्मचारियों को बताएं कि आपको पंजीकरण कराना है।",

      "3. मांगे जाने पर पहचान पत्र और आवश्यक दस्तावेज़ दिखाएं।",

      "4. पूछें कि आपको कहाँ इंतज़ार करना चाहिए।",

      "5. तुरंत चिकित्सा सहायता चाहिए तो अस्पताल के कर्मचारियों को तुरंत बताएं।"

    ],

    airport: [

      "हवाई अड्डा मार्गदर्शिका",

      "1. अपनी उड़ान संख्या और प्रस्थान का समय जांचें।",

      "2. अपनी एयरलाइन का चेक-इन काउंटर खोजें।",

      "3. मांगे जाने पर पासपोर्ट और यात्रा दस्तावेज़ दिखाएं।",

      "4. सुरक्षा जांच के संकेतों का पालन करें।",

      "5. अपने गेट की जानकारी स्क्रीन पर जांचें।"

    ],

    transport: [

      "सार्वजनिक परिवहन मार्गदर्शिका",

      "1. सही बस, ट्रेन या मेट्रो स्टॉप खोजें।",

      "2. मार्ग और गंतव्य जांचें।",

      "3. आवश्यकतानुसार टिकट खरीदें या मान्य कराएं।",

      "4. वाहन के बारे में संदेह हो तो कर्मचारियों से पूछें।",

      "5. अपने स्टॉप पर ध्यान दें और सुरक्षित उतरें।"

    ],

    government: [

      "सरकारी कार्यालय मार्गदर्शिका",

      "1. जांचें कि आपको किस सेवा या विभाग की आवश्यकता है।",

      "2. सूचना काउंटर या रिसेप्शन खोजें।",

      "3. सही फॉर्म या आवेदन प्रक्रिया के बारे में पूछें।",

      "4. अपने दस्तावेज़ तैयार रखें।",

      "5. यदि रसीद या संदर्भ संख्या मिले तो उसे संभालकर रखें।"

    ]

  },

  es: {

    hospital: [

      "Guía de registro en el hospital",

      "1. Entre al hospital y busque Registro o Admisión de pacientes.",

      "2. Informe al personal que necesita registrarse.",

      "3. Muestre su identificación y los documentos que le soliciten.",

      "4. Pregunte dónde debe esperar.",

      "5. Si necesita atención médica urgente, avise al personal inmediatamente."

    ],

    airport: [

      "Guía del aeropuerto",

      "1. Compruebe el número y la hora de salida de su vuelo.",

      "2. Busque el mostrador de registro de su aerolínea.",

      "3. Muestre su pasaporte y documentos de viaje cuando se los soliciten.",

      "4. Siga las señales hacia Seguridad.",

      "5. Consulte las pantallas para encontrar la puerta de embarque."

    ],

    transport: [

      "Guía de transporte público",

      "1. Encuentre la parada correcta de autobús, tren o metro.",

      "2. Compruebe la ruta y el destino.",

      "3. Compre o valide su billete según sea necesario.",

      "4. Si no sabe qué vehículo tomar, pregunte al personal.",

      "5. Esté atento a su parada y baje con cuidado."

    ],

    government: [

      "Guía de oficinas gubernamentales",

      "1. Compruebe qué servicio o departamento necesita.",

      "2. Busque el mostrador de información o recepción.",

      "3. Pregunte cuál es el formulario o proceso de solicitud correcto.",

      "4. Tenga preparados sus documentos.",

      "5. Si recibe un recibo o número de referencia, guárdelo."

    ]

  },

  fr: {

    hospital: [

      "Guide d'inscription à l'hôpital",

      "1. Entrez dans l'hôpital et cherchez le service d'inscription ou d'accueil des patients.",

      "2. Indiquez au personnel que vous devez vous inscrire.",

      "3. Présentez votre pièce d'identité et les documents demandés.",

      "4. Demandez où vous devez attendre.",

      "5. Si vous avez besoin de soins médicaux urgents, informez immédiatement le personnel."

    ],

    airport: [

      "Guide de l'aéroport",

      "1. Vérifiez le numéro et l'heure de départ de votre vol.",

      "2. Trouvez le comptoir d'enregistrement de votre compagnie aérienne.",

      "3. Présentez votre passeport et vos documents de voyage lorsqu'on vous les demande.",

      "4. Suivez les panneaux indiquant le contrôle de sécurité.",

      "5. Consultez les écrans pour trouver votre porte d'embarquement."

    ],

    transport: [

      "Guide des transports publics",

      "1. Trouvez le bon arrêt de bus, de train ou de métro.",

      "2. Vérifiez l'itinéraire et la destination.",

      "3. Achetez ou validez votre billet si nécessaire.",

      "4. Si vous ne savez pas quel véhicule prendre, demandez au personnel.",

      "5. Surveillez votre arrêt et descendez prudemment."

    ],

    government: [

      "Guide des services administratifs",

      "1. Vérifiez le service ou le département dont vous avez besoin.",

      "2. Cherchez le bureau d'information ou l'accueil.",

      "3. Demandez quel formulaire ou quelle procédure suivre.",

      "4. Préparez vos documents.",

      "5. Si vous recevez un reçu ou un numéro de référence, conservez-le."

    ]

  }

};

let currentLanguage = "en";

function showGuide(place) {
      government: [

      "Guide des services administratifs",

      "1. Vérifiez le service ou le département dont vous avez besoin.",

      "2. Cherchez le bureau d'information ou l'accueil.",

      "3. Demandez quel formulaire ou quelle procédure suivre.",

      "4. Préparez vos documents.",

      "5. Si vous recevez un reçu ou un numéro de référence, conservez-le."

    ]

  },

  ar: {

    hospital: [

      "دليل التسجيل في المستشفى",

      "1. ادخل المستشفى وابحث عن التسجيل أو استقبال المرضى.",

      "2. أخبر الموظفين أنك تحتاج إلى التسجيل.",

      "3. قدم بطاقة هويتك والوثائق المطلوبة.",

      "4. اسأل أين يمكنك الانتظار.",

      "5. إذا كنت بحاجة إلى مساعدة طبية عاجلة، فأخبر الموظفين فورًا."

    ],

    airport: [

      "دليل المطار",

      "1. تحقق من رقم رحلتك ووقت المغادرة.",

      "2. ابحث عن مكتب تسجيل الوصول الخاص بشركة الطيران.",

      "3. قدم جواز سفرك ووثائق السفر عند الطلب.",

      "4. اتبع اللافتات المؤدية إلى التفتيش الأمني.",

      "5. تحقق من الشاشات لمعرفة بوابة المغادرة."

    ],

    transport: [

      "دليل المواصلات العامة",

      "1. ابحث عن محطة الحافلة أو القطار أو المترو المناسبة.",

      "2. تحقق من المسار والوجهة.",

      "3. اشترِ تذكرتك أو تحقق من صلاحيتها حسب الحاجة.",

      "4. إذا لم تعرف أي وسيلة نقل تختار، فاسأل الموظفين.",

      "5. انتبه إلى محطتك وانزل بأمان."

    ],

    government: [

      "دليل المكتب الحكومي",

      "1. تحقق من الخدمة أو القسم الذي تحتاج إليه.",

      "2. ابحث عن مكتب المعلومات أو الاستقبال.",

      "3. اسأل عن النموذج الصحيح أو إجراءات تقديم الطلب.",

      "4. جهّز وثائقك.",

      "5. إذا حصلت على إيصال أو رقم مرجعي، فاحتفظ به."

    ]

  }

};

let currentLanguage = "en";

function showGuide(place) {

  const message = document.getElementById("message");

  const guide = guides[currentLanguage]?.[place];

  if (!message || !guide) return;

  message.replaceChildren();

  const heading = document.createElement("h3");

  heading.textContent = guide[0];

  message.appendChild(heading);

  guide.slice(1).forEach((step) => {

    const paragraph = document.createElement("p");

    paragraph.textContent = step;

    message.appendChild(paragraph);

  });

}

function updateScreenLanguage() {

  const language = translations[currentLanguage];

  if (!language) return;

  document.getElementById("app-subtitle").textContent = language.subtitle;

  document.getElementById("app-tagline").textContent = language.tagline;

  document.getElementById("app-description").textContent = language.description;

  document.getElementById("language-label").textContent = language.languageLabel;

  document.getElementById("help-heading").textContent = language.helpHeading;

  document.getElementById("hospital-button").textContent = language.hospital;

  document.getElementById("airport-button").textContent = language.airport;

  document.getElementById("transport-button").textContent = language.transport;

  document.getElementById("government-button").textContent = language.government;

  const message = document.getElementById("message");

  message.textContent = language.welcome;

}

document.addEventListener("DOMContentLoaded", () => {

  const languageSelector = document.getElementById("language");

  languageSelector.addEventListener("change", (event) => {

    currentLanguage = event.target.value;

    updateScreenLanguage();

  });

  document.getElementById("hospital-button").addEventListener("click", () => showGuide("hospital"));

  document.getElementById("airport-button").addEventListener("click", () => showGuide("airport"));

  document.getElementById("transport-button").addEventListener("click", () => showGuide("transport"));

  document.getElementById("government-button").addEventListener("click", () => showGuide("government"));

  updateScreenLanguage();

});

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

    welcome: "Welcome! Choose a place above to receive step-by-step guidance."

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

    welcome: "સ્વાગત છે! માર્ગદર્શન માટે ઉપરનું સ્થળ પસંદ કરો."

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

    welcome: "स्वागत है! मार्गदर्शन के लिए ऊपर कोई स्थान चुनें।"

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

    welcome: "¡Bienvenido! Elige un lugar de arriba para recibir orientación paso a paso."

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

    welcome: "Bienvenue ! Choisissez un lieu ci-dessus pour recevoir des conseils étape par étape."

  }

};

const guides = {

  en: {

    hospital: [

      "Hospital Registration Guide",

      "1. Enter the hospital and look for Registration or Patient Check-in.",

      "2. Tell the staff that you need to register.",

      "3. Show your identification and any requested documents.",

      "4. Ask where you should wait.",

      "5. If you need urgent medical help, tell hospital staff immediately."

    ],

    airport: [

      "Airport Guide",

      "1. Check your flight number and departure time.",

      "2. Find your airline's check-in counter.",

      "3. Show your passport and travel documents when requested.",

      "4. Follow signs to Security.",

      "5. Check the information screens for your gate."

    ],

    transport: [

      "Public Transport Guide",

      "1. Find the correct bus, train or metro stop.",

      "2. Check the route and destination.",

      "3. Buy or validate your ticket as required.",

      "4. Ask staff if you are unsure which vehicle to take.",

      "5. Watch for your stop and exit safely."

    ],

    government: [

      "Government Office Guide",

      "1. Check which service or department you need.",

      "2. Look for the information or reception desk.",

      "3. Ask for the correct form or application process.",

      "4. Keep your documents ready.",

      "5. Ask for a receipt or reference number if provided."

    ]

  },

  gu: {

    hospital: [

      "હોસ્પિટલ નોંધણી માર્ગદર્શિકા",

      "1. હોસ્પિટલમાં પ્રવેશો અને Registration અથવા Patient Check-in શોધો.",

      "2. સ્ટાફને કહો કે તમારે નોંધણી કરાવવી છે.",

      "3. માંગવામાં આવે ત્યારે ઓળખપત્ર અને જરૂરી દસ્તાવેજો બતાવો.",

      "4. ક્યાં રાહ જોવી તે પૂછો.",

      "5. તાત્કાલિક તબીબી મદદની જરૂર હોય તો તરત સ્ટાફને જણાવો."

    ],

    airport: [

      "એરપોર્ટ માર્ગદર્શિકા",

      "1. તમારી ફ્લાઇટ નંબર અને સમય તપાસો.",

      "2. તમારી એરલાઇનનું ચેક-ઇન કાઉન્ટર શોધો.",

      "3. માંગવામાં આવે ત્યારે પાસપોર્ટ અને મુસાફરીના દસ્તાવેજો બતાવો.",

      "4. Security ના ચિહ્નોને અનુસરો.",

      "5. તમારી ગેટની માહિતી સ્ક્રીન પર તપાસો."

    ],

    transport: [

      "જાહેર પરિવહન માર્ગદર્શિકા",

      "1. યોગ્ય બસ, ટ્રેન અથવા મેટ્રો સ્ટોપ શોધો.",

      "2. માર્ગ અને ગંતવ્ય તપાસો.",

      "3. જરૂરી હોય તેમ ટિકિટ ખરીદો અથવા માન્ય કરાવો.",

      "4. કયું વાહન લેવું તે સમજાતું ન હોય તો સ્ટાફને પૂછો.",

      "5. તમારો સ્ટોપ આવે ત્યારે સાવધાનીથી ઉતરો."

    ],

    government: [

      "સરકારી કચેરી માર્ગદર્શિકા",

      "1. તમને કઈ સેવા અથવા વિભાગની જરૂર છે તે તપાસો.",

      "2. માહિતી કાઉન્ટર અથવા રિસેપ્શન શોધો.",

      "3. યોગ્ય ફોર્મ અથવા અરજી પ્રક્રિયા વિશે પૂછો.",

      "4. તમારા દસ્તાવેજો તૈયાર રાખો.",

      "5. રસીદ અથવા સંદર્ભ નંબર મળે તો સાચવી રાખો."

    ]

  },

  hi: {

    hospital: [

      "अस्पताल पंजीकरण मार्गदर्शिका",

      "1. अस्पताल में प्रवेश करें और Registration या Patient Check-in खोजें।",

      "2. कर्मचारियों को बताएं कि आपको पंजीकरण कराना है।",

      "3. मांगे जाने पर पहचान पत्र और आवश्यक दस्तावेज़ दिखाएं।",

      "4. पूछें कि आपको कहाँ इंतज़ार करना चाहिए।",

      "5. तुरंत चिकित्सा सहायता चाहिए तो अस्पताल के कर्मचारियों को तुरंत बताएं।"

    ],

    airport: [

      "हवाई अड्डा मार्गदर्शिका",

      "1. अपनी उड़ान संख्या और प्रस्थान का समय जांचें।",

      "2. अपनी एयरलाइन का चेक-इन काउंटर खोजें।",

      "3. मांगे जाने पर पासपोर्ट और यात्रा दस्तावेज़ दिखाएं।",

      "4. सुरक्षा जांच के संकेतों का पालन करें।",

      "5. अपने गेट की जानकारी स्क्रीन पर जांचें।"

    ],

    transport: [

      "सार्वजनिक परिवहन मार्गदर्शिका",

      "1. सही बस, ट्रेन या मेट्रो स्टॉप खोजें।",

      "2. मार्ग और गंतव्य जांचें।",

      "3. आवश्यकतानुसार टिकट खरीदें या मान्य कराएं।",

      "4. वाहन के बारे में संदेह हो तो कर्मचारियों से पूछें।",

      "5. अपने स्टॉप पर ध्यान दें और सुरक्षित उतरें।"

    ],

    government: [

      "सरकारी कार्यालय मार्गदर्शिका",

      "1. जांचें कि आपको किस सेवा या विभाग की आवश्यकता है।",

      "2. सूचना काउंटर या रिसेप्शन खोजें।",

      "3. सही फॉर्म या आवेदन प्रक्रिया के बारे में पूछें।",

      "4. अपने दस्तावेज़ तैयार रखें।",

      "5. यदि रसीद या संदर्भ संख्या मिले तो उसे संभालकर रखें।"

    ]

  },

  es: {

    hospital: [

      "Guía de registro en el hospital",

      "1. Entre al hospital y busque Registro o Admisión de pacientes.",

      "2. Informe al personal que necesita registrarse.",

      "3. Muestre su identificación y los documentos que le soliciten.",

      "4. Pregunte dónde debe esperar.",

      "5. Si necesita atención médica urgente, avise al personal inmediatamente."

    ],

    airport: [

      "Guía del aeropuerto",

      "1. Compruebe el número y la hora de salida de su vuelo.",

      "2. Busque el mostrador de registro de su aerolínea.",

      "3. Muestre su pasaporte y documentos de viaje cuando se los soliciten.",

      "4. Siga las señales hacia Seguridad.",

      "5. Consulte las pantallas para encontrar la puerta de embarque."

    ],

    transport: [

      "Guía de transporte público",

      "1. Encuentre la parada correcta de autobús, tren o metro.",

      "2. Compruebe la ruta y el destino.",

      "3. Compre o valide su billete según sea necesario.",

      "4. Si no sabe qué vehículo tomar, pregunte al personal.",

      "5. Esté atento a su parada y baje con cuidado."

    ],

    government: [

      "Guía de oficinas gubernamentales",

      "1. Compruebe qué servicio o departamento necesita.",

      "2. Busque el mostrador de información o recepción.",

      "3. Pregunte cuál es el formulario o proceso de solicitud correcto.",

      "4. Tenga preparados sus documentos.",

      "5. Si recibe un recibo o número de referencia, guárdelo."

    ]

  },

  fr: {

    hospital: [

      "Guide d'inscription à l'hôpital",

      "1. Entrez dans l'hôpital et cherchez le service d'inscription ou d'accueil des patients.",

      "2. Indiquez au personnel que vous devez vous inscrire.",

      "3. Présentez votre pièce d'identité et les documents demandés.",

      "4. Demandez où vous devez attendre.",

      "5. Si vous avez besoin de soins médicaux urgents, informez immédiatement le personnel."

    ],

    airport: [

      "Guide de l'aéroport",

      "1. Vérifiez le numéro et l'heure de départ de votre vol.",

      "2. Trouvez le comptoir d'enregistrement de votre compagnie aérienne.",

      "3. Présentez votre passeport et vos documents de voyage lorsqu'on vous les demande.",

      "4. Suivez les panneaux indiquant le contrôle de sécurité.",

      "5. Consultez les écrans pour trouver votre porte d'embarquement."

    ],

    transport: [

      "Guide des transports publics",

      "1. Trouvez le bon arrêt de bus, de train ou de métro.",

      "2. Vérifiez l'itinéraire et la destination.",

      "3. Achetez ou validez votre billet si nécessaire.",

      "4. Si vous ne savez pas quel véhicule prendre, demandez au personnel.",

      "5. Surveillez votre arrêt et descendez prudemment."

    ],

    government: [

      "Guide des services administratifs",

      "1. Vérifiez le service ou le département dont vous avez besoin.",

      "2. Cherchez le bureau d'information ou l'accueil.",

      "3. Demandez quel formulaire ou quelle procédure suivre.",

      "4. Préparez vos documents.",

      "5. Si vous recevez un reçu ou un numéro de référence, conservez-le."

    ]

  }

};

let currentLanguage = "en";

function showGuide(place) {

  const message = document.getElementById("message");

  const guide = guides[currentLanguage]?.[place];

  if (!message || !guide) return;

  message.replaceChildren();

  const heading = document.createElement("h3");

  heading.textContent = guide[0];

  message.appendChild(heading);

  guide.slice(1).forEach((step) => {

    const paragraph = document.createElement("p");

    paragraph.textContent = step;

    message.appendChild(paragraph);

  });

}

function updateScreenLanguage() {

  const language = translations[currentLanguage];

  if (!language) return;

  document.getElementById("app-subtitle").textContent = language.subtitle;

  document.getElementById("app-tagline").textContent = language.tagline;

  document.getElementById("app-description").textContent = language.description;

  document.getElementById("language-label").textContent = language.languageLabel;

  document.getElementById("help-heading").textContent = language.helpHeading;

  document.getElementById("hospital-button").textContent = language.hospital;

  document.getElementById("airport-button").textContent = language.airport;

  document.getElementById("transport-button").textContent = language.transport;

  document.getElementById("government-button").textContent = language.government;

  const message = document.getElementById("message");

  message.textContent = language.welcome;

}

document.addEventListener("DOMContentLoaded", () => {

  const languageSelector = document.getElementById("language");

  languageSelector.addEventListener("change", (event) => {

    currentLanguage = event.target.value;

    updateScreenLanguage();

  });

  document.getElementById("hospital-button").addEventListener("click", () => showGuide("hospital"));

  document.getElementById("airport-button").addEventListener("click", () => showGuide("airport"));

  document.getElementById("transport-button").addEventListener("click", () => showGuide("transport"));

  document.getElementById("government-button").addEventListener("click", () => showGuide("government"));

  updateScreenLanguage();

});
