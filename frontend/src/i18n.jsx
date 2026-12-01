import { createContext, useContext, useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "plantdx-language";

// Languages offered in the picker. `locale` is used for dates and for reading results aloud.
export const LANGUAGES = [
  { code: "en", label: "English", locale: "en-IN" },
  { code: "hi", label: "हिंदी", locale: "hi-IN" },
  { code: "ne", label: "नेपाली", locale: "ne-NP" }
];

export function localeFor(code) {
  return LANGUAGES.find((language) => language.code === code)?.locale || "en-IN";
}

// Most common crops first.
export const CROPS = [
  { id: "tomato", emoji: "🍅", en: "Tomato", hi: "टमाटर", ne: "गोलभेँडा" },
  { id: "potato", emoji: "🥔", en: "Potato", hi: "आलू", ne: "आलु" },
  { id: "corn", emoji: "🌽", en: "Corn (maize)", hi: "मक्का", ne: "मकै" },
  { id: "pepper", emoji: "🫑", en: "Bell pepper", hi: "शिमला मिर्च", ne: "भेडे खुर्सानी" },
  { id: "grape", emoji: "🍇", en: "Grape", hi: "अंगूर", ne: "अंगुर" },
  { id: "apple", emoji: "🍎", en: "Apple", hi: "सेब", ne: "स्याउ" },
  { id: "orange", emoji: "🍊", en: "Orange", hi: "संतरा", ne: "सुन्तला" },
  { id: "soybean", emoji: "🌱", en: "Soybean", hi: "सोयाबीन", ne: "भटमास" },
  { id: "peach", emoji: "🍑", en: "Peach", hi: "आड़ू", ne: "आरु" },
  { id: "squash", emoji: "🎃", en: "Squash", hi: "कद्दू", ne: "फर्सी" },
  { id: "strawberry", emoji: "🍓", en: "Strawberry", hi: "स्ट्रॉबेरी", ne: "स्ट्रबेरी" },
  { id: "cherry", emoji: "🍒", en: "Cherry", hi: "चेरी", ne: "चेरी" },
  { id: "blueberry", emoji: "🫐", en: "Blueberry", hi: "ब्लूबेरी", ne: "ब्लुबेरी" },
  { id: "raspberry", emoji: "🌿", en: "Raspberry", hi: "रास्पबेरी", ne: "रास्पबेरी" }
];

const STRINGS = {
  en: {
    "nav.home": "Home",
    "nav.check": "Check plant",
    "nav.guide": "Crop guide",
    "guide.title": "Crop guide: what to grow and when",
    "guide.intro": "Pick a month to see what to plant and what usually sells well. Then open a crop to see how to grow it.",
    "guide.note":
      "This is a general guide for Nepal. Timing changes with altitude and variety, and prices change every year. Check with your local agriculture office and your market before you plant.",
    "guide.month": "1. Choose a month",
    "guide.plantNow": "Good to plant this month",
    "guide.sellsWell": "Usually sells for more this month",
    "guide.none": "None of the crops in this guide",
    "guide.crop": "2. Choose a crop",
    "guide.when": "When to plant",
    "guide.harvest": "Harvest",
    "guide.climate": "Where it grows well",
    "guide.steps": "How to grow it",
    "guide.profit": "Getting a better price",
    "guide.search": "Search a crop, e.g. tomato",
    "guide.region": "Where is your farm?",
    "guide.noMatch": "No crop in this guide matches. Try another name or area.",
    "region.all": "All areas",
    "region.terai": "Terai (plains)",
    "region.hills": "Mid-hills",
    "region.high": "High hills",
    "nav.history": "My checks",
    "nav.about": "About",

    "home.badge": "Crop doctor for your phone",
    "home.title": "Is your plant sick?",
    "home.subtitle":
      "Take a photo of one leaf. In a few seconds you get the name of the disease and clear steps to treat it.",
    "home.cta": "Check my plant",
    "home.howTitle": "How it works",
    "home.step1": "Choose your crop",
    "home.step2": "Take a clear photo of one leaf",
    "home.step3": "Read what to do – or listen to it",
    "home.cropsTitle": "Crops this app knows",
    "home.cropsNote":
      "The app can find 26 leaf diseases on these 14 crops. For any other crop the answer will be wrong – ask an expert instead.",
    "home.phoneTitle": "Use it on your phone",
    "home.phoneBody":
      "Connect the phone to the same Wi-Fi as this computer. Then scan this code with the phone camera, or type this address in the phone browser:",
    "home.offline": "Works without internet. Your photos stay on this computer.",

    "predict.title": "Check a plant leaf",
    "predict.step1": "1. Which crop is it?",
    "predict.auto": "Not sure",
    "predict.step2": "2. Add a photo of the leaf",
    "predict.take": "Take photo",
    "predict.choose": "Choose from gallery",
    "predict.drop": "You can also drop a photo here",
    "predict.change": "Change photo",
    "predict.remove": "Remove",
    "predict.tipsTitle": "For a correct answer",
    "predict.tip1": "Photograph ONE leaf so it fills most of the picture.",
    "predict.tip2": "Use daylight. No dark or blurry photos.",
    "predict.tip3": "Hold the leaf against a plain background – paper, cloth or your hand.",
    "predict.tip4": "Show the side where the spots are clearest.",
    "predict.button": "Check this leaf",
    "predict.loading": "Checking…",
    "predict.step3": "3. Result",
    "predict.waiting": "Add a photo and press the green button. The result will appear here.",

    "error.network": "Cannot reach the app. Make sure the PlantDx window is still open on the computer.",
    "error.bad_image": "The app cannot read this file. Please take a new photo.",
    "error.model_missing": "The disease model is not installed on the computer yet.",
    "error.too_large": "The photo is too large. Please take a new photo.",
    "error.server": "Something went wrong. Please try again.",
    "error.notImage": "Please choose a photo.",

    "result.healthy": "Good news – this leaf looks healthy",
    "result.disease": "Disease found",
    "result.unsure": "Not sure – please take another photo",
    "result.unsureBody":
      "The app could not recognise this leaf clearly. Do not spray based on this result. Take a clearer photo, or show the plant to an agriculture expert.",
    "result.bestGuess": "Best guess",
    "result.confidence": "How sure is the app?",
    "result.mediumNote": "Check that the signs below match your plant before you treat it.",
    "result.symptoms": "What it looks like",
    "result.steps": "What to do now",
    "result.prevention": "How to prevent it next time",
    "result.others": "It could also be",
    "result.cureTitle": "Can it be cured?",
    "cure.yes":
      "Yes, it can be controlled. Treatment protects the new leaves, but leaves that are already spotted will not turn green again. If the treatment works, new leaves should come out clean within about two weeks; if it keeps spreading, ask an expert.",
    "cure.no": "No. There is no cure for this disease. Removing infected plants early protects the healthy ones.",
    "result.related": "Similar diseases on this crop – compare the signs",
    "result.listen": "Listen",
    "result.stop": "Stop",
    "result.again": "Check another leaf",
    "result.safety":
      "Safety: always read the pesticide label for the dose and the waiting time before harvest. Wear gloves and a mask when spraying. This app is only a helper – for serious damage ask your local agriculture officer or Krishi Vigyan Kendra. In India you can call the Kisan Call Centre free on 1800-180-1551.",

    "certainty.high": "Very sure",
    "certainty.medium": "Fairly sure",
    "certainty.low": "Not sure",

    "type.fungus": "Fungus",
    "type.bacteria": "Bacteria",
    "type.virus": "Virus",
    "type.pest": "Pest (mites)",

    "severity.high": "Act today",
    "severity.medium": "Treat this week",
    "severity.low": "Keep watching",

    "warning.too_dark": "The photo is too dark. Take it in daylight.",
    "warning.too_bright": "The photo is too bright. Avoid strong glare.",
    "warning.blurry": "The photo is blurry. Hold the phone steady and tap the leaf to focus.",
    "warning.no_leaf": "The app cannot see a leaf clearly. Fill the picture with one leaf.",
    "warning.crop_mismatch":
      "This does not look like {selected}. It looks more like {suggested}. Check that you chose the right crop.",

    "history.title": "My past checks",
    "history.subtitle": "Saved only on this phone or computer.",
    "history.empty": "No checks yet",
    "history.emptyBody": "Check a leaf and it will be saved here.",
    "history.clear": "Delete all",
    "history.confirmClear": "Delete all saved checks?",
    "history.details": "Show what to do",

    "about.title": "About this app",
    "about.intro":
      "PlantDx looks at a photo of a leaf and tells you which disease it most likely is, how sure it is, and what to do about it.",
    "about.limitsTitle": "Know its limits",
    "about.limit1": "It only knows the 14 crops listed on the home page.",
    "about.limit2":
      "It learned from photos of single leaves on a plain background. Photos with many leaves, soil or strong shadows are harder for it.",
    "about.limit3":
      "It cannot see problems on stems, roots or fruit, or damage from too little water or fertiliser.",
    "about.limit4": "Confirm serious problems with an expert before you spend money on chemicals.",
    "about.modelTitle": "How it was built",
    "about.modelBody":
      "A neural network (EfficientNet-B0) was trained on the New Plant Diseases Dataset: about 70,000 leaf photos for learning and 17,500 for testing, in 38 classes.",
    "about.accuracy": "On test photos it had never seen, it was right {accuracy}% of the time. Photos taken in a real field will be less accurate.",
    "about.privacyTitle": "Privacy",
    "about.privacy": "Photos are checked on this computer. Nothing is sent to the internet.",
    "about.status": "Model status",
    "about.statusOk": "Ready",
    "about.statusBad": "Not ready",
    "about.privacyOnline":
      "The online AI check is switched on for this app: when it is ticked on the check page, the photo is also sent to Google Gemini over the internet. Untick it to keep photos on this computer.",
    "home.offlineOnline": "Works without internet. When the online AI check is on, the photo is also sent to Google Gemini.",

    "online.toggle": "Also ask the online AI (sends the photo to Google Gemini – needs internet)",
    "online.asking": "Double-checking with the online AI…",
    "source.agree": "Double-checked: the offline model and the online AI agree.",
    "source.conflict":
      "Double-checked: the two checks did not fully agree, so the app is less sure. Compare the signs below with your plant.",
    "source.online":
      "The offline model does not know this crop or problem. This answer and advice come from the online AI and have not been checked by an expert.",
    "online.error.online_no_internet": "Online check not available – no internet connection. The result above still works.",
    "online.error.online_bad_key": "Online check not available – the Gemini key on the computer is not valid.",
    "online.error.online_quota": "Online check not available – the Gemini usage limit is reached. Try again later.",
    "online.error.generic": "Online check not available right now. The result above still works.",

    "footer.text": "A helper for finding leaf diseases early. Not a replacement for an agriculture expert."
  },

  hi: {
    "nav.home": "होम",
    "nav.check": "पौधा जाँचें",
    "nav.guide": "फसल गाइड",
    "guide.title": "फसल गाइड: क्या उगाएँ और कब",
    "guide.intro": "महीना चुनें और देखें कि क्या लगाना है और क्या आमतौर पर अच्छे दाम में बिकता है। फिर फसल खोलकर उगाने का तरीका देखें।",
    "guide.note":
      "यह नेपाल के लिए एक सामान्य गाइड है। समय ऊँचाई और किस्म के साथ बदलता है, और दाम हर साल बदलते हैं। बुवाई से पहले अपने कृषि कार्यालय और बाज़ार से पता कर लें।",
    "guide.month": "1. महीना चुनें",
    "guide.plantNow": "इस महीने लगाने के लिए अच्छी",
    "guide.sellsWell": "इस महीने आमतौर पर ज़्यादा दाम",
    "guide.none": "इस गाइड की कोई फसल नहीं",
    "guide.crop": "2. फसल चुनें",
    "guide.when": "कब लगाएँ",
    "guide.harvest": "तुड़ाई",
    "guide.climate": "कहाँ अच्छी होती है",
    "guide.steps": "कैसे उगाएँ",
    "guide.profit": "बेहतर दाम कैसे पाएँ",
    "guide.search": "फसल खोजें, जैसे टमाटर",
    "guide.region": "आपका खेत कहाँ है?",
    "guide.noMatch": "इस गाइड में कोई फसल नहीं मिली। दूसरा नाम या क्षेत्र आज़माएँ।",
    "region.all": "सभी क्षेत्र",
    "region.terai": "तराई (मैदान)",
    "region.hills": "मध्य पहाड़",
    "region.high": "ऊँचे पहाड़",
    "nav.history": "मेरी जाँचें",
    "nav.about": "जानकारी",

    "home.badge": "आपके फोन में फसल डॉक्टर",
    "home.title": "क्या आपका पौधा बीमार है?",
    "home.subtitle":
      "एक पत्ती की फोटो लें। कुछ ही सेकंड में रोग का नाम और इलाज के आसान कदम पाएँ।",
    "home.cta": "मेरा पौधा जाँचें",
    "home.howTitle": "यह कैसे काम करता है",
    "home.step1": "अपनी फसल चुनें",
    "home.step2": "एक पत्ती की साफ फोटो लें",
    "home.step3": "पढ़ें कि क्या करना है – या सुनें",
    "home.cropsTitle": "यह ऐप इन फसलों को पहचानता है",
    "home.cropsNote":
      "यह ऐप इन 14 फसलों की पत्तियों के 26 रोग पहचान सकता है। किसी और फसल के लिए जवाब गलत होगा – उसके लिए विशेषज्ञ से पूछें।",
    "home.phoneTitle": "फोन पर इस्तेमाल करें",
    "home.phoneBody":
      "फोन को उसी Wi-Fi से जोड़ें जिससे यह कंप्यूटर जुड़ा है। फिर फोन के कैमरे से यह कोड स्कैन करें, या फोन के ब्राउज़र में यह पता लिखें:",
    "home.offline": "बिना इंटरनेट के चलता है। आपकी फोटो इसी कंप्यूटर पर रहती हैं।",

    "predict.title": "पौधे की पत्ती जाँचें",
    "predict.step1": "1. यह कौन-सी फसल है?",
    "predict.auto": "पता नहीं",
    "predict.step2": "2. पत्ती की फोटो जोड़ें",
    "predict.take": "फोटो खींचें",
    "predict.choose": "गैलरी से चुनें",
    "predict.drop": "आप फोटो यहाँ खींचकर भी छोड़ सकते हैं",
    "predict.change": "फोटो बदलें",
    "predict.remove": "हटाएँ",
    "predict.tipsTitle": "सही जवाब के लिए",
    "predict.tip1": "सिर्फ एक पत्ती की फोटो लें, जो तस्वीर का ज़्यादातर हिस्सा भरे।",
    "predict.tip2": "दिन की रोशनी में फोटो लें। अँधेरी या धुँधली फोटो न लें।",
    "predict.tip3": "पत्ती को सादे पृष्ठभूमि पर रखें – कागज़, कपड़ा या अपनी हथेली।",
    "predict.tip4": "वह तरफ दिखाएँ जहाँ धब्बे सबसे साफ दिखते हैं।",
    "predict.button": "इस पत्ती को जाँचें",
    "predict.loading": "जाँच हो रही है…",
    "predict.step3": "3. नतीजा",
    "predict.waiting": "फोटो जोड़ें और हरा बटन दबाएँ। नतीजा यहाँ दिखेगा।",

    "error.network": "ऐप से संपर्क नहीं हो पा रहा। देखें कि कंप्यूटर पर PlantDx की विंडो खुली है।",
    "error.bad_image": "ऐप यह फ़ाइल नहीं पढ़ पा रहा। कृपया नई फोटो लें।",
    "error.model_missing": "रोग पहचानने वाला मॉडल अभी कंप्यूटर पर नहीं लगा है।",
    "error.too_large": "फोटो बहुत बड़ी है। कृपया नई फोटो लें।",
    "error.server": "कुछ गड़बड़ हो गई। कृपया दोबारा कोशिश करें।",
    "error.notImage": "कृपया एक फोटो चुनें।",

    "result.healthy": "अच्छी खबर – यह पत्ती स्वस्थ दिख रही है",
    "result.disease": "रोग मिला है",
    "result.unsure": "पक्का नहीं – कृपया दूसरी फोटो लें",
    "result.unsureBody":
      "ऐप इस पत्ती को साफ नहीं पहचान पाया। इस नतीजे के भरोसे छिड़काव न करें। ज़्यादा साफ फोटो लें, या पौधा किसी कृषि विशेषज्ञ को दिखाएँ।",
    "result.bestGuess": "सबसे संभावित अनुमान",
    "result.confidence": "ऐप कितना पक्का है?",
    "result.mediumNote": "इलाज से पहले देख लें कि नीचे लिखे लक्षण आपके पौधे से मिलते हैं।",
    "result.symptoms": "यह कैसा दिखता है",
    "result.steps": "अभी क्या करें",
    "result.prevention": "आगे से बचाव कैसे करें",
    "result.others": "यह भी हो सकता है",
    "result.cureTitle": "क्या यह ठीक हो सकता है?",
    "cure.yes":
      "हाँ, इसे रोका जा सकता है। इलाज नई पत्तियों को बचाता है, पर जिन पत्तियों पर धब्बे आ चुके हैं वे दोबारा हरी नहीं होंगी। इलाज असर करे तो लगभग दो हफ्ते में नई पत्तियाँ साफ निकलनी चाहिए; फैलता रहे तो विशेषज्ञ से पूछें।",
    "cure.no": "नहीं। इस रोग का कोई इलाज नहीं है। रोगी पौधे जल्दी हटाने से स्वस्थ पौधे बचते हैं।",
    "result.related": "इस फसल के मिलते-जुलते रोग – लक्षण मिलाकर देखें",
    "result.listen": "सुनें",
    "result.stop": "रोकें",
    "result.again": "दूसरी पत्ती जाँचें",
    "result.safety":
      "सावधानी: दवा की मात्रा और तुड़ाई से पहले की प्रतीक्षा अवधि के लिए हमेशा लेबल पढ़ें। छिड़काव करते समय दस्ताने और मास्क पहनें। यह ऐप केवल एक सहायक है – ज़्यादा नुकसान हो तो अपने कृषि अधिकारी या कृषि विज्ञान केंद्र से पूछें। भारत में किसान कॉल सेंटर का निःशुल्क नंबर: 1800-180-1551।",

    "certainty.high": "बहुत पक्का",
    "certainty.medium": "काफ़ी हद तक पक्का",
    "certainty.low": "पक्का नहीं",

    "type.fungus": "फफूंद",
    "type.bacteria": "जीवाणु",
    "type.virus": "विषाणु",
    "type.pest": "कीट (माइट)",

    "severity.high": "आज ही कदम उठाएँ",
    "severity.medium": "इसी हफ्ते इलाज करें",
    "severity.low": "निगरानी रखें",

    "warning.too_dark": "फोटो बहुत अँधेरी है। दिन की रोशनी में लें।",
    "warning.too_bright": "फोटो बहुत चमकीली है। तेज़ चमक से बचें।",
    "warning.blurry": "फोटो धुँधली है। फोन स्थिर रखें और फोकस के लिए पत्ती पर टैप करें।",
    "warning.no_leaf": "ऐप को पत्ती साफ नहीं दिख रही। एक पत्ती से पूरी तस्वीर भरें।",
    "warning.crop_mismatch":
      "यह {selected} जैसा नहीं दिख रहा। यह {suggested} जैसा ज़्यादा लगता है। देख लें कि आपने सही फसल चुनी है।",

    "history.title": "मेरी पिछली जाँचें",
    "history.subtitle": "केवल इसी फोन या कंप्यूटर पर सुरक्षित।",
    "history.empty": "अभी कोई जाँच नहीं",
    "history.emptyBody": "एक पत्ती जाँचें, वह यहाँ सुरक्षित हो जाएगी।",
    "history.clear": "सब मिटाएँ",
    "history.confirmClear": "क्या सभी सुरक्षित जाँचें मिटा दें?",
    "history.details": "क्या करना है, देखें",

    "about.title": "इस ऐप के बारे में",
    "about.intro":
      "PlantDx पत्ती की फोटो देखकर बताता है कि सबसे संभावित रोग कौन-सा है, वह कितना पक्का है, और आपको क्या करना चाहिए।",
    "about.limitsTitle": "इसकी सीमाएँ जानें",
    "about.limit1": "यह केवल होम पेज पर दी गई 14 फसलों को जानता है।",
    "about.limit2":
      "इसने सादे पृष्ठभूमि पर रखी अकेली पत्तियों की फोटो से सीखा है। बहुत-सी पत्तियों, मिट्टी या तेज़ छाया वाली फोटो इसके लिए कठिन हैं।",
    "about.limit3":
      "यह तने, जड़ या फल की समस्या, या पानी और खाद की कमी से हुआ नुकसान नहीं देख सकता।",
    "about.limit4": "दवाओं पर पैसा खर्च करने से पहले गंभीर समस्या की पुष्टि विशेषज्ञ से कराएँ।",
    "about.modelTitle": "यह कैसे बना",
    "about.modelBody":
      "एक न्यूरल नेटवर्क (EfficientNet-B0) को 'न्यू प्लांट डिज़ीज़ेज़ डेटासेट' पर सिखाया गया: सीखने के लिए लगभग 70,000 और परखने के लिए 17,500 पत्तियों की फोटो, 38 वर्गों में।",
    "about.accuracy": "जो फोटो इसने पहले कभी नहीं देखी थीं, उन पर यह {accuracy}% बार सही रहा। असली खेत में ली गई फोटो पर सटीकता कम रहेगी।",
    "about.privacyTitle": "गोपनीयता",
    "about.privacy": "फोटो इसी कंप्यूटर पर जाँची जाती हैं। इंटरनेट पर कुछ नहीं भेजा जाता।",
    "about.status": "मॉडल की स्थिति",
    "about.statusOk": "तैयार",
    "about.statusBad": "तैयार नहीं",
    "about.privacyOnline":
      "इस ऐप में ऑनलाइन AI जाँच चालू है: जाँच वाले पेज पर इसका निशान लगा हो तो फोटो इंटरनेट से Google Gemini को भी भेजी जाती है। फोटो इसी कंप्यूटर पर रखने के लिए निशान हटा दें।",
    "home.offlineOnline": "बिना इंटरनेट के चलता है। ऑनलाइन AI जाँच चालू होने पर फोटो Google Gemini को भी भेजी जाती है।",

    "online.toggle": "ऑनलाइन AI से भी पूछें (फोटो Google Gemini को भेजी जाती है – इंटरनेट ज़रूरी)",
    "online.asking": "ऑनलाइन AI से दोबारा जाँच हो रही है…",
    "source.agree": "दोहरी जाँच: ऑफ़लाइन मॉडल और ऑनलाइन AI दोनों सहमत हैं।",
    "source.conflict":
      "दोहरी जाँच: दोनों जाँचें पूरी तरह सहमत नहीं थीं, इसलिए ऐप कम पक्का है। नीचे लिखे लक्षण अपने पौधे से मिलाकर देखें।",
    "source.online":
      "ऑफ़लाइन मॉडल इस फसल या समस्या को नहीं जानता। यह जवाब और सलाह ऑनलाइन AI की है और किसी विशेषज्ञ ने इसे जाँचा नहीं है।",
    "online.error.online_no_internet": "ऑनलाइन जाँच उपलब्ध नहीं – इंटरनेट नहीं है। ऊपर का नतीजा फिर भी काम करता है।",
    "online.error.online_bad_key": "ऑनलाइन जाँच उपलब्ध नहीं – कंप्यूटर पर डाली गई Gemini कुंजी सही नहीं है।",
    "online.error.online_quota": "ऑनलाइन जाँच उपलब्ध नहीं – Gemini की उपयोग सीमा पूरी हो गई है। बाद में कोशिश करें।",
    "online.error.generic": "ऑनलाइन जाँच अभी उपलब्ध नहीं है। ऊपर का नतीजा फिर भी काम करता है।",

    "footer.text": "पत्तियों के रोग जल्दी पहचानने में मददगार। यह कृषि विशेषज्ञ का विकल्प नहीं है।"
  },

  ne: {
    "nav.home": "गृहपृष्ठ",
    "nav.check": "बोट जाँच्नुहोस्",
    "nav.guide": "बाली गाइड",
    "guide.title": "बाली गाइड: के लगाउने र कहिले",
    "guide.intro": "महिना छान्नुहोस् र के लगाउने, के प्रायः राम्रो मूल्यमा बिक्छ हेर्नुहोस्। त्यसपछि बाली खोलेर खेती गर्ने तरिका हेर्नुहोस्।",
    "guide.note":
      "यो नेपालका लागि सामान्य मार्गदर्शन हो। समय उचाइ र जातअनुसार फरक पर्छ, र मूल्य हरेक वर्ष बदलिन्छ। लगाउनुअघि आफ्नो कृषि कार्यालय र बजारमा बुझ्नुहोस्।",
    "guide.month": "१. महिना छान्नुहोस्",
    "guide.plantNow": "यो महिना लगाउन उपयुक्त",
    "guide.sellsWell": "यो महिना प्रायः बढी मूल्य पाइने",
    "guide.none": "यो गाइडका कुनै बाली छैनन्",
    "guide.crop": "२. बाली छान्नुहोस्",
    "guide.when": "कहिले लगाउने",
    "guide.harvest": "बाली टिप्ने समय",
    "guide.climate": "कहाँ राम्रो हुन्छ",
    "guide.steps": "खेती गर्ने तरिका",
    "guide.profit": "राम्रो मूल्य कसरी पाउने",
    "guide.search": "बाली खोज्नुहोस्, जस्तै गोलभेँडा",
    "guide.region": "तपाईंको खेत कहाँ छ?",
    "guide.noMatch": "यो गाइडमा मिल्ने बाली भेटिएन। अर्को नाम वा क्षेत्र प्रयास गर्नुहोस्।",
    "region.all": "सबै क्षेत्र",
    "region.terai": "तराई",
    "region.hills": "मध्य पहाड",
    "region.high": "उच्च पहाड",
    "nav.history": "मेरा जाँचहरू",
    "nav.about": "जानकारी",

    "home.badge": "तपाईंको फोनमै बाली डाक्टर",
    "home.title": "के तपाईंको बोट बिरामी छ?",
    "home.subtitle": "एउटा पातको फोटो खिच्नुहोस्। केही सेकेन्डमै रोगको नाम र उपचारका सजिला उपाय पाउनुहोस्।",
    "home.cta": "मेरो बोट जाँच्नुहोस्",
    "home.howTitle": "यसले कसरी काम गर्छ",
    "home.step1": "आफ्नो बाली छान्नुहोस्",
    "home.step2": "एउटा पातको प्रस्ट फोटो खिच्नुहोस्",
    "home.step3": "के गर्ने भनेर पढ्नुहोस् – वा सुन्नुहोस्",
    "home.cropsTitle": "यो एपले चिन्ने बालीहरू",
    "home.cropsNote":
      "यो एपले यी १४ बालीका पातमा लाग्ने २६ रोग चिन्न सक्छ। अरू बालीका लागि जवाफ गलत हुन्छ – त्यसका लागि विज्ञलाई सोध्नुहोस्।",
    "home.phoneTitle": "फोनमा चलाउनुहोस्",
    "home.phoneBody":
      "फोनलाई यही कम्प्युटर जोडिएको Wi-Fi मा जोड्नुहोस्। त्यसपछि फोनको क्यामेराले यो कोड स्क्यान गर्नुहोस्, वा फोनको ब्राउजरमा यो ठेगाना टाइप गर्नुहोस्:",
    "home.offline": "इन्टरनेट बिना चल्छ। तपाईंका फोटो यही कम्प्युटरमा रहन्छन्।",

    "predict.title": "बोटको पात जाँच्नुहोस्",
    "predict.step1": "१. यो कुन बाली हो?",
    "predict.auto": "थाहा छैन",
    "predict.step2": "२. पातको फोटो राख्नुहोस्",
    "predict.take": "फोटो खिच्नुहोस्",
    "predict.choose": "ग्यालरीबाट छान्नुहोस्",
    "predict.drop": "फोटो यहाँ तानेर पनि छोड्न सक्नुहुन्छ",
    "predict.change": "फोटो फेर्नुहोस्",
    "predict.remove": "हटाउनुहोस्",
    "predict.tipsTitle": "सही जवाफका लागि",
    "predict.tip1": "एउटा मात्र पातको फोटो खिच्नुहोस्, जसले तस्बिरको धेरैजसो भाग ढाकोस्।",
    "predict.tip2": "दिउँसोको उज्यालोमा खिच्नुहोस्। अँध्यारो वा धमिलो फोटो नखिच्नुहोस्।",
    "predict.tip3": "पातलाई सादा पृष्ठभूमिमा राख्नुहोस् – कागज, कपडा वा आफ्नो हत्केला।",
    "predict.tip4": "थोप्ला सबैभन्दा प्रस्ट देखिने पाटो देखाउनुहोस्।",
    "predict.button": "यो पात जाँच्नुहोस्",
    "predict.loading": "जाँच हुँदै छ…",
    "predict.step3": "३. नतिजा",
    "predict.waiting": "फोटो राखेर हरियो बटन थिच्नुहोस्। नतिजा यहाँ देखिनेछ।",

    "error.network": "एपसँग सम्पर्क हुन सकेन। कम्प्युटरमा PlantDx को विन्डो खुलै छ कि हेर्नुहोस्।",
    "error.bad_image": "एपले यो फाइल पढ्न सकेन। कृपया नयाँ फोटो खिच्नुहोस्।",
    "error.model_missing": "रोग चिन्ने मोडेल कम्प्युटरमा अझै राखिएको छैन।",
    "error.too_large": "फोटो धेरै ठूलो छ। कृपया नयाँ फोटो खिच्नुहोस्।",
    "error.server": "केही गडबड भयो। कृपया फेरि प्रयास गर्नुहोस्।",
    "error.notImage": "कृपया एउटा फोटो छान्नुहोस्।",

    "result.healthy": "खुसीको खबर – यो पात स्वस्थ देखिन्छ",
    "result.disease": "रोग भेटियो",
    "result.unsure": "पक्का भएन – कृपया अर्को फोटो खिच्नुहोस्",
    "result.unsureBody":
      "एपले यो पात प्रस्टसँग चिन्न सकेन। यो नतिजाको भरमा विषादी नछर्कनुहोस्। अझ प्रस्ट फोटो खिच्नुहोस्, वा बोट कृषि प्राविधिकलाई देखाउनुहोस्।",
    "result.bestGuess": "सबैभन्दा सम्भावित अनुमान",
    "result.confidence": "एप कति पक्का छ?",
    "result.mediumNote": "उपचार गर्नुअघि तल लेखिएका लक्षण तपाईंको बोटसँग मिल्छन् कि हेर्नुहोस्।",
    "result.symptoms": "यो कस्तो देखिन्छ",
    "result.steps": "अहिले के गर्ने",
    "result.prevention": "अर्को पटक कसरी जोगाउने",
    "result.others": "यो पनि हुन सक्छ",
    "result.cureTitle": "के यो निको हुन्छ?",
    "cure.yes":
      "हुन्छ, यसलाई नियन्त्रण गर्न सकिन्छ। उपचारले नयाँ पात जोगाउँछ, तर थोप्ला लागिसकेका पात फेरि हरिया हुँदैनन्। उपचारले काम गरे करिब दुई हप्तामा नयाँ पात सफा आउनुपर्छ; फैलिँदै गए विज्ञलाई सोध्नुहोस्।",
    "cure.no": "हुँदैन। यो रोगको कुनै उपचार छैन। रोगी बोट चाँडै हटाउँदा स्वस्थ बोट जोगिन्छन्।",
    "result.related": "यो बालीका मिल्दाजुल्दा रोग – लक्षण दाँजेर हेर्नुहोस्",
    "result.listen": "सुन्नुहोस्",
    "result.stop": "रोक्नुहोस्",
    "result.again": "अर्को पात जाँच्नुहोस्",
    "result.safety":
      "सावधानी: विषादीको मात्रा र बाली टिप्नुअघि पर्खनुपर्ने अवधिका लागि सधैँ लेबल पढ्नुहोस्। छर्कँदा पन्जा र मास्क लगाउनुहोस्। यो एप सहयोगी मात्र हो – धेरै क्षति भएमा आफ्नो नजिकको कृषि ज्ञान केन्द्र वा पालिकाको कृषि शाखामा सम्पर्क गर्नुहोस्।",

    "certainty.high": "धेरै पक्का",
    "certainty.medium": "धेरै हदसम्म पक्का",
    "certainty.low": "पक्का छैन",

    "type.fungus": "ढुसी",
    "type.bacteria": "ब्याक्टेरिया",
    "type.virus": "भाइरस",
    "type.pest": "किरा (सुलसुले)",

    "severity.high": "आजै कदम चाल्नुहोस्",
    "severity.medium": "यही हप्ता उपचार गर्नुहोस्",
    "severity.low": "निगरानी राख्नुहोस्",

    "warning.too_dark": "फोटो धेरै अँध्यारो छ। दिउँसोको उज्यालोमा खिच्नुहोस्।",
    "warning.too_bright": "फोटो धेरै चम्किलो छ। कडा टल्काइबाट बच्नुहोस्।",
    "warning.blurry": "फोटो धमिलो छ। फोन स्थिर राख्नुहोस् र फोकसका लागि पातमा ट्याप गर्नुहोस्।",
    "warning.no_leaf": "एपले पात प्रस्ट देखेन। एउटै पातले तस्बिर भर्नुहोस्।",
    "warning.crop_mismatch":
      "यो {selected} जस्तो देखिँदैन। यो {suggested} जस्तो बढी देखिन्छ। तपाईंले सही बाली छान्नुभएको छ कि हेर्नुहोस्।",

    "history.title": "मेरा अघिल्ला जाँचहरू",
    "history.subtitle": "यही फोन वा कम्प्युटरमा मात्र सुरक्षित।",
    "history.empty": "अहिलेसम्म कुनै जाँच छैन",
    "history.emptyBody": "एउटा पात जाँच्नुहोस्, त्यो यहाँ सुरक्षित हुनेछ।",
    "history.clear": "सबै मेट्नुहोस्",
    "history.confirmClear": "सुरक्षित गरिएका सबै जाँच मेट्ने हो?",
    "history.details": "के गर्ने, हेर्नुहोस्",

    "about.title": "यो एपको बारेमा",
    "about.intro":
      "PlantDx ले पातको फोटो हेरेर सबैभन्दा सम्भावित रोग कुन हो, त्यो कति पक्का छ, र तपाईंले के गर्नुपर्छ भनेर बताउँछ।",
    "about.limitsTitle": "यसका सीमा बुझ्नुहोस्",
    "about.limit1": "यसले गृहपृष्ठमा दिइएका १४ बाली मात्र चिन्छ।",
    "about.limit2":
      "यसले सादा पृष्ठभूमिमा राखिएका एक्ला पातका फोटोबाट सिकेको हो। धेरै पात, माटो वा कडा छाया भएका फोटो यसका लागि गाह्रो हुन्छन्।",
    "about.limit3": "यसले डाँठ, जरा वा फलका समस्या, वा पानी र मलको कमीले भएको क्षति देख्न सक्दैन।",
    "about.limit4": "विषादीमा पैसा खर्च गर्नुअघि गम्भीर समस्या विज्ञबाट पक्का गराउनुहोस्।",
    "about.modelTitle": "यो कसरी बन्यो",
    "about.modelBody":
      "एउटा न्युरल नेटवर्क (EfficientNet-B0) लाई 'न्यु प्लान्ट डिजिजेज डेटासेट' मा तालिम दिइएको हो: सिक्नका लागि करिब ७०,००० र जाँच्नका लागि १७,५०० पातका फोटो, ३८ वर्गमा।",
    "about.accuracy": "यसले पहिले कहिल्यै नदेखेका फोटोमा {accuracy}% पटक सही जवाफ दियो। वास्तविक खेतबारीमा खिचिएका फोटोमा शुद्धता कम हुनेछ।",
    "about.privacyTitle": "गोपनीयता",
    "about.privacy": "फोटो यही कम्प्युटरमा जाँचिन्छन्। इन्टरनेटमा केही पठाइँदैन।",
    "about.status": "मोडेलको अवस्था",
    "about.statusOk": "तयार",
    "about.statusBad": "तयार छैन",
    "about.privacyOnline":
      "यो एपमा अनलाइन AI जाँच खुला छ: जाँच पृष्ठमा यसमा चिनो लगाइएको बेला फोटो इन्टरनेटमार्फत Google Gemini मा पनि पठाइन्छ। फोटो यही कम्प्युटरमा राख्न चिनो हटाउनुहोस्।",
    "home.offlineOnline": "इन्टरनेट बिना चल्छ। अनलाइन AI जाँच खुला हुँदा फोटो Google Gemini मा पनि पठाइन्छ।",

    "online.toggle": "अनलाइन AI लाई पनि सोध्नुहोस् (फोटो Google Gemini मा पठाइन्छ – इन्टरनेट चाहिन्छ)",
    "online.asking": "अनलाइन AI बाट दोहोर्‍याएर जाँच हुँदै छ…",
    "source.agree": "दोहोरो जाँच: अफलाइन मोडेल र अनलाइन AI दुवै सहमत छन्।",
    "source.conflict":
      "दोहोरो जाँच: दुई जाँच पूर्ण रूपमा सहमत भएनन्, त्यसैले एप कम पक्का छ। तल लेखिएका लक्षण आफ्नो बोटसँग दाँजेर हेर्नुहोस्।",
    "source.online":
      "अफलाइन मोडेलले यो बाली वा समस्या चिन्दैन। यो जवाफ र सल्लाह अनलाइन AI को हो र कुनै विज्ञले जाँचेको छैन।",
    "online.error.online_no_internet": "अनलाइन जाँच उपलब्ध छैन – इन्टरनेट छैन। माथिको नतिजा भने काम लाग्छ।",
    "online.error.online_bad_key": "अनलाइन जाँच उपलब्ध छैन – कम्प्युटरमा राखिएको Gemini कुञ्जी सही छैन।",
    "online.error.online_quota": "अनलाइन जाँच उपलब्ध छैन – Gemini को प्रयोग सीमा पुगेको छ। पछि फेरि प्रयास गर्नुहोस्।",
    "online.error.generic": "अनलाइन जाँच अहिले उपलब्ध छैन। माथिको नतिजा भने काम लाग्छ।",

    "footer.text": "पातका रोग चाँडै चिन्न सहयोगी। यो कृषि विज्ञको विकल्प होइन।"
  }
};

const LanguageContext = createContext(null);

function initialLanguage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (LANGUAGES.some((language) => language.code === saved)) return saved;
  } catch {
    // Storage can be blocked; fall through to the browser language.
  }
  const browser = (navigator.language || "en").toLowerCase();
  if (browser.startsWith("ne")) return "ne";
  if (browser.startsWith("hi")) return "hi";
  try {
    // Phones in Nepal are often set to English; start them in Nepali (the picker can change it).
    // Browsers report either spelling of the Nepal time zone.
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (zone === "Asia/Kathmandu" || zone === "Asia/Katmandu") return "ne";
  } catch {
    // Very old browsers: fall back to English.
  }
  return "en";
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(initialLanguage);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Not being able to remember the language is harmless.
    }
  }, [lang]);

  const value = useMemo(() => {
    function t(key, variables) {
      let text = STRINGS[lang][key] ?? STRINGS.en[key] ?? key;
      if (variables) {
        for (const [name, replacement] of Object.entries(variables)) {
          text = text.replace(`{${name}}`, replacement);
        }
      }
      return text;
    }
    function cropName(id) {
      const crop = CROPS.find((item) => item.id === id);
      return crop ? crop[lang] : id || "";
    }
    return { lang, setLang, t, cropName };
  }, [lang]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  return useContext(LanguageContext);
}
