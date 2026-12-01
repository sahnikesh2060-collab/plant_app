// Crop guide: when to plant, how to grow, and when prices are usually better.
//
// General guidance for Nepal (Terai, mid-hills, high hills). Timing shifts with altitude and
// variety, and prices change every year - the page tells the farmer to confirm locally.
// The text has NOT been reviewed by an agronomist. Months are numbers 1-12 (1 = January).
//   plant     = months in which planting/sowing is usual somewhere in the country
//   regions   = the same planting months split by area: Terai, mid-hills, high hills
//   goodPrice = months in which the crop usually sells for more (off-season or early supply)

export const MONTHS = {
  en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
  hi: ["जनवरी", "फरवरी", "मार्च", "अप्रैल", "मई", "जून", "जुलाई", "अगस्त", "सितंबर", "अक्टूबर", "नवंबर", "दिसंबर"],
  ne: [
    "जनवरी (पुस–माघ)", "फेब्रुअरी (माघ–फागुन)", "मार्च (फागुन–चैत)", "अप्रिल (चैत–वैशाख)",
    "मे (वैशाख–जेठ)", "जुन (जेठ–असार)", "जुलाई (असार–साउन)", "अगस्ट (साउन–भदौ)",
    "सेप्टेम्बर (भदौ–असोज)", "अक्टोबर (असोज–कात्तिक)", "नोभेम्बर (कात्तिक–मंसिर)", "डिसेम्बर (मंसिर–पुस)"
  ]
};

export const GUIDE = [
  {
    id: "tomato",
    emoji: "🍅",
    plant: [3, 4, 5, 6, 9, 10, 11],
    regions: { terai: [9, 10, 11], hills: [3, 4, 5, 6], high: [] },
    goodPrice: [6, 7, 8, 9],
    en: {
      name: "Tomato",
      when: "Terai: sow the nursery in Aug–Oct and transplant in Sep–Nov. Mid-hills: transplant in Mar–Jun, under a plastic tunnel in the rainy season.",
      harvest: "About 60–75 days after transplanting; picking continues for 2–3 months.",
      climate: "Warm days (20–28 °C) and well-drained soil. Heavy rain on the leaves brings blight, so hill growers use plastic tunnels.",
      steps: [
        "Raise seedlings in a nursery bed or trays for 3–4 weeks.",
        "Mix well-rotted manure into the soil and make raised beds.",
        "Transplant 60 × 45 cm apart in the evening and water at once.",
        "Stake the plants, remove side shoots and lower leaves, and mulch the soil.",
        "Water at the base, and check the leaves every week for blight and leaf curl."
      ],
      profit: "Tomatoes grown in the hills under plastic tunnels in the rainy season (Jun–Sep) usually sell for more, because lowland supply is short then."
    },
    hi: {
      name: "टमाटर",
      when: "तराई: अगस्त–अक्टूबर में नर्सरी, सितंबर–नवंबर में रोपाई। मध्य पहाड़: मार्च–जून में रोपाई, बरसात में प्लास्टिक टनल के अंदर।",
      harvest: "रोपाई के लगभग 60–75 दिन बाद; तुड़ाई 2–3 महीने चलती है।",
      climate: "गर्म दिन (20–28 °C) और पानी न रुकने वाली मिट्टी। पत्तियों पर तेज़ बारिश से झुलसा आता है, इसलिए पहाड़ में प्लास्टिक टनल लगाते हैं।",
      steps: [
        "नर्सरी क्यारी या ट्रे में 3–4 हफ्ते पौध तैयार करें।",
        "मिट्टी में अच्छी सड़ी गोबर खाद मिलाएँ और ऊँची क्यारियाँ बनाएँ।",
        "शाम को 60 × 45 सेमी की दूरी पर रोपें और तुरंत पानी दें।",
        "पौधों को सहारा दें, बगल की शाखाएँ और निचली पत्तियाँ हटाएँ, और पलवार बिछाएँ।",
        "पानी जड़ में दें, और हर हफ्ते पत्तियों पर झुलसा और पत्ती मुड़न जाँचें।"
      ],
      profit: "पहाड़ में बरसात (जून–सितंबर) में प्लास्टिक टनल में उगाया टमाटर आमतौर पर ज़्यादा दाम पाता है, क्योंकि तब तराई से आपूर्ति कम रहती है।"
    },
    ne: {
      name: "गोलभेँडा",
      when: "तराई: अगस्ट–अक्टोबरमा नर्सरी, सेप्टेम्बर–नोभेम्बरमा सार्ने। मध्य पहाड: मार्च–जुनमा सार्ने, वर्षामा प्लास्टिक घरभित्र।",
      harvest: "सारेको करिब ६०–७५ दिनपछि; २–३ महिनासम्म टिप्न सकिन्छ।",
      climate: "न्यानो दिन (२०–२८ °C) र पानी नजम्ने माटो। पातमा धेरै पानी पर्दा डढुवा लाग्छ, त्यसैले पहाडमा प्लास्टिक घर प्रयोग गरिन्छ।",
      steps: [
        "नर्सरी ब्याड वा ट्रेमा ३–४ हप्ता बेर्ना तयार गर्नुहोस्।",
        "माटोमा राम्ररी पाकेको गोबर मल मिसाएर उठेका ड्याङ बनाउनुहोस्।",
        "साँझपख ६० × ४५ सेमिको दूरीमा सार्नुहोस् र तुरुन्तै पानी दिनुहोस्।",
        "बोटलाई थाँक्रा दिनुहोस्, छेउका मुना र तल्ला पात हटाउनुहोस्, र छापो हाल्नुहोस्।",
        "पानी फेदमा दिनुहोस्, र हरेक हप्ता पातमा डढुवा र पात गुजमुजिने रोग जाँच्नुहोस्।"
      ],
      profit: "पहाडमा वर्षा (जुन–सेप्टेम्बर) मा प्लास्टिक घरभित्र फलाएको गोलभेँडाले प्रायः बढी मूल्य पाउँछ, किनभने त्यो बेला तराईबाट आपूर्ति कम हुन्छ।"
    }
  },
  {
    id: "potato",
    emoji: "🥔",
    plant: [1, 2, 3, 4, 8, 9, 10, 11],
    regions: { terai: [10, 11], hills: [1, 2, 8, 9], high: [3, 4] },
    goodPrice: [9, 10, 11, 12],
    en: {
      name: "Potato",
      when: "Terai: plant in Oct–Nov. Mid-hills: Jan–Feb, or Aug–Sep for an autumn crop. High hills: Mar–Apr.",
      harvest: "90–120 days after planting, when the tops turn yellow and dry.",
      climate: "Cool weather (15–20 °C) and loose, well-drained soil. Frost and standing water damage the crop.",
      steps: [
        "Use healthy, sprouted seed potatoes of 25–40 g; cut large ones so each piece has 2–3 eyes.",
        "Plough deep, mix in rotted manure, and make ridges 60 cm apart.",
        "Plant the tubers 20–25 cm apart and 5–7 cm deep.",
        "Earth up the ridges twice, at about 30 and 45 days, to keep the tubers covered.",
        "Water lightly and regularly, and watch for late blight in cool, wet weather."
      ],
      profit: "Prices are usually lowest during the main harvest (Jan–Mar) and higher in Sep–Dec. Hill potatoes harvested in the off-season, and potatoes kept in cold storage, sell for more."
    },
    hi: {
      name: "आलू",
      when: "तराई: अक्टूबर–नवंबर में बुवाई। मध्य पहाड़: जनवरी–फरवरी, या शरद की फसल के लिए अगस्त–सितंबर। ऊँचे पहाड़: मार्च–अप्रैल।",
      harvest: "बुवाई के 90–120 दिन बाद, जब पौधे पीले होकर सूखने लगें।",
      climate: "ठंडा मौसम (15–20 °C) और भुरभुरी, पानी न रुकने वाली मिट्टी। पाला और जलभराव से फसल खराब होती है।",
      steps: [
        "25–40 ग्राम के स्वस्थ, अंकुरित बीज आलू लें; बड़े आलू ऐसे काटें कि हर टुकड़े में 2–3 आँखें हों।",
        "गहरी जुताई करें, सड़ी खाद मिलाएँ और 60 सेमी की दूरी पर मेड़ें बनाएँ।",
        "कंद 20–25 सेमी की दूरी पर और 5–7 सेमी गहरे लगाएँ।",
        "लगभग 30 और 45 दिन पर दो बार मिट्टी चढ़ाएँ ताकि कंद ढके रहें।",
        "हल्का और नियमित पानी दें, और ठंडे-नम मौसम में पछेती झुलसा पर नज़र रखें।"
      ],
      profit: "मुख्य खुदाई (जनवरी–मार्च) में दाम आमतौर पर सबसे कम और सितंबर–दिसंबर में ज़्यादा रहते हैं। पहाड़ का बेमौसमी आलू और कोल्ड स्टोर में रखा आलू ज़्यादा दाम पाता है।"
    },
    ne: {
      name: "आलु",
      when: "तराई: अक्टोबर–नोभेम्बरमा रोप्ने। मध्य पहाड: जनवरी–फेब्रुअरी, वा शरद बालीका लागि अगस्ट–सेप्टेम्बर। उच्च पहाड: मार्च–अप्रिल।",
      harvest: "रोपेको ९०–१२० दिनपछि, बोट पहेँलिएर सुक्न थालेपछि।",
      climate: "चिसो मौसम (१५–२० °C) र खुकुलो, पानी नजम्ने माटो। तुसारो र पानी जम्दा बाली बिग्रन्छ।",
      steps: [
        "२५–४० ग्रामका स्वस्थ, टुसा आएका बीउ आलु लिनुहोस्; ठूला आलु काट्दा हरेक टुक्रामा २–३ आँखा रहोस्।",
        "गहिरो जोतेर पाकेको मल मिसाउनुहोस् र ६० सेमिको फरकमा ड्याङ बनाउनुहोस्।",
        "दाना २०–२५ सेमिको दूरीमा र ५–७ सेमि गहिरो रोप्नुहोस्।",
        "करिब ३० र ४५ दिनमा दुई पटक उकेरा लगाउनुहोस् ताकि दाना छोपिइरहून्।",
        "हल्का र नियमित पानी दिनुहोस्, र चिसो-ओसिलो मौसममा पछौटे डढुवामा ध्यान दिनुहोस्।"
      ],
      profit: "मुख्य बाली भित्र्याउने बेला (जनवरी–मार्च) मूल्य प्रायः सबैभन्दा कम र सेप्टेम्बर–डिसेम्बरमा बढी हुन्छ। पहाडको बेमौसमी आलु र शीत भण्डारमा राखेको आलुले बढी मूल्य पाउँछ।"
    }
  },
  {
    id: "corn",
    emoji: "🌽",
    plant: [2, 3, 4, 5, 6, 9, 10],
    regions: { terai: [2, 3, 4, 5, 6, 9, 10], hills: [3, 4, 5], high: [3, 4] },
    goodPrice: [6, 7, 8],
    en: {
      name: "Maize",
      when: "Hills: sow with the first rains in Mar–May. Terai: Apr–Jun for the rainy-season crop, Sep–Oct for winter maize, Feb–Mar for spring maize.",
      harvest: "Green cobs in 70–90 days; dry grain in 110–130 days.",
      climate: "Warm weather and plenty of sun. It does not stand waterlogged soil.",
      steps: [
        "Plough and mix in manure; choose a variety or hybrid suited to your area.",
        "Sow 2 seeds per spot, 75 cm between rows and 25 cm between plants, then thin to one plant.",
        "Weed at 3 and 6 weeks and earth up the plants.",
        "Give nitrogen fertiliser in two parts: at knee height and before the tassel appears.",
        "Check the whorl for fall armyworm; harvest when the husks dry, and store the grain dry."
      ],
      profit: "Green cobs sold fresh early in the season (Jun–Aug) usually earn more than dry grain. Winter and spring maize in the Terai has steady demand from feed mills."
    },
    hi: {
      name: "मक्का",
      when: "पहाड़: पहली बारिश के साथ मार्च–मई में बुवाई। तराई: बरसाती फसल के लिए अप्रैल–जून, शीतकालीन मक्का के लिए सितंबर–अक्टूबर, बसंत मक्का के लिए फरवरी–मार्च।",
      harvest: "हरे भुट्टे 70–90 दिन में; सूखा दाना 110–130 दिन में।",
      climate: "गर्म मौसम और भरपूर धूप। जलभराव सहन नहीं करती।",
      steps: [
        "जुताई करके खाद मिलाएँ; अपने इलाके के अनुकूल किस्म या संकर चुनें।",
        "हर जगह 2 बीज बोएँ, कतारों में 75 सेमी और पौधों में 25 सेमी दूरी रखें, फिर एक पौधा छोड़ें।",
        "3 और 6 हफ्ते पर निराई करें और मिट्टी चढ़ाएँ।",
        "नाइट्रोजन खाद दो बार दें: घुटने की ऊँचाई पर और नर मंजरी निकलने से पहले।",
        "गोभ में फॉल आर्मीवर्म जाँचें; छिलके सूखने पर तोड़ें और दाना सुखाकर रखें।"
      ],
      profit: "मौसम की शुरुआत (जून–अगस्त) में ताज़े हरे भुट्टे बेचने पर आमतौर पर सूखे दाने से ज़्यादा कमाई होती है। तराई की शीतकालीन और बसंत मक्का की दाना मिलों में स्थिर माँग रहती है।"
    },
    ne: {
      name: "मकै",
      when: "पहाड: पहिलो वर्षासँगै मार्च–मेमा छर्ने। तराई: वर्षे बालीका लागि अप्रिल–जुन, हिउँदे मकैका लागि सेप्टेम्बर–अक्टोबर, वसन्ते मकैका लागि फेब्रुअरी–मार्च।",
      harvest: "हरियो घोगा ७०–९० दिनमा; सुक्खा दाना ११०–१३० दिनमा।",
      climate: "न्यानो मौसम र प्रशस्त घाम। पानी जम्ने जमिन सहँदैन।",
      steps: [
        "जोतेर मल मिसाउनुहोस्; आफ्नो ठाउँ सुहाउँदो जात वा हाइब्रिड छान्नुहोस्।",
        "एक ठाउँमा २ दाना, लाइनबीच ७५ सेमि र बोटबीच २५ सेमिको दूरीमा रोप्नुहोस्, पछि एउटा बोट राख्नुहोस्।",
        "३ र ६ हप्तामा गोडमेल गरेर उकेरा लगाउनुहोस्।",
        "नाइट्रोजन मल दुई पटक दिनुहोस्: घुँडा जति अग्लो हुँदा र धानचमरा निस्कनुअघि।",
        "गुभोमा फौजी किरा छ कि हेर्नुहोस्; खोस्टा सुकेपछि भाँच्नुहोस् र दाना सुकाएर राख्नुहोस्।"
      ],
      profit: "सिजनको सुरुमा (जुन–अगस्ट) ताजा हरियो घोगा बेच्दा प्रायः सुक्खा दानाभन्दा बढी आम्दानी हुन्छ। तराईको हिउँदे र वसन्ते मकैको दाना उद्योगमा स्थिर माग हुन्छ।"
    }
  },
  {
    id: "pepper",
    emoji: "🫑",
    plant: [3, 4, 5, 9, 10],
    regions: { terai: [9, 10], hills: [3, 4, 5], high: [] },
    goodPrice: [6, 7, 8, 9],
    en: {
      name: "Bell pepper (capsicum)",
      when: "Mid-hills: nursery in Feb–Mar, transplant in Mar–May. Terai: transplant in Sep–Oct for a winter crop.",
      harvest: "60–80 days after transplanting; picking continues for 2–3 months.",
      climate: "Mild weather (18–27 °C). It dislikes heavy rain and frost, so plastic tunnels help.",
      steps: [
        "Raise seedlings for 5–6 weeks in trays or a nursery bed.",
        "Prepare raised beds with plenty of rotted manure.",
        "Transplant 45 × 45 cm apart and water straight away.",
        "Support the plants, mulch the soil, and water at the base only.",
        "Pick fruits when full-sized and firm; check for bacterial spot and mites."
      ],
      profit: "Capsicum grown in the hills under plastic tunnels in the rainy season (Jun–Sep) usually gets a better price."
    },
    hi: {
      name: "शिमला मिर्च",
      when: "मध्य पहाड़: फरवरी–मार्च में नर्सरी, मार्च–मई में रोपाई। तराई: शीतकालीन फसल के लिए सितंबर–अक्टूबर में रोपाई।",
      harvest: "रोपाई के 60–80 दिन बाद; तुड़ाई 2–3 महीने चलती है।",
      climate: "हल्का मौसम (18–27 °C)। तेज़ बारिश और पाला पसंद नहीं, इसलिए प्लास्टिक टनल मददगार है।",
      steps: [
        "ट्रे या नर्सरी क्यारी में 5–6 हफ्ते पौध तैयार करें।",
        "भरपूर सड़ी खाद डालकर ऊँची क्यारियाँ बनाएँ।",
        "45 × 45 सेमी की दूरी पर रोपें और तुरंत पानी दें।",
        "पौधों को सहारा दें, पलवार बिछाएँ और पानी केवल जड़ में दें।",
        "फल पूरे आकार के और कड़े होने पर तोड़ें; जीवाणु धब्बा और माइट जाँचें।"
      ],
      profit: "पहाड़ में बरसात (जून–सितंबर) में प्लास्टिक टनल में उगाई शिमला मिर्च आमतौर पर बेहतर दाम पाती है।"
    },
    ne: {
      name: "भेडे खुर्सानी",
      when: "मध्य पहाड: फेब्रुअरी–मार्चमा नर्सरी, मार्च–मेमा सार्ने। तराई: हिउँदे बालीका लागि सेप्टेम्बर–अक्टोबरमा सार्ने।",
      harvest: "सारेको ६०–८० दिनपछि; २–३ महिनासम्म टिप्न सकिन्छ।",
      climate: "मध्यम मौसम (१८–२७ °C)। धेरै पानी र तुसारो मन पराउँदैन, त्यसैले प्लास्टिक घर उपयोगी हुन्छ।",
      steps: [
        "ट्रे वा नर्सरी ब्याडमा ५–६ हप्ता बेर्ना तयार गर्नुहोस्।",
        "प्रशस्त पाकेको मल हालेर उठेका ड्याङ बनाउनुहोस्।",
        "४५ × ४५ सेमिको दूरीमा सार्नुहोस् र तुरुन्तै पानी दिनुहोस्।",
        "बोटलाई थाँक्रा दिनुहोस्, छापो हाल्नुहोस् र पानी फेदमा मात्र दिनुहोस्।",
        "फल पूरा आकारको र कडा भएपछि टिप्नुहोस्; ब्याक्टेरियल थोप्ले र सुलसुले जाँच्नुहोस्।"
      ],
      profit: "पहाडमा वर्षा (जुन–सेप्टेम्बर) मा प्लास्टिक घरभित्र फलाएको भेडे खुर्सानीले प्रायः राम्रो मूल्य पाउँछ।"
    }
  },
  {
    id: "soybean",
    emoji: "🌱",
    plant: [6, 7],
    regions: { terai: [6, 7], hills: [6, 7], high: [] },
    goodPrice: [9, 10],
    en: {
      name: "Soybean",
      when: "Sow with the monsoon, in Jun–Jul: alone, between rows of maize, or on rice-field bunds.",
      harvest: "Green pods in about 80–90 days (Sep–Oct); dry beans in Oct–Nov.",
      climate: "Warm, rainy season. Grows on many soils as long as water drains away.",
      steps: [
        "Sow 3–4 cm deep, 40 cm between rows and 10 cm between plants.",
        "It needs little nitrogen fertiliser because it makes its own; add manure and some phosphorus.",
        "Weed once or twice in the first 6 weeks.",
        "Do not let water stand in the field.",
        "Pick green pods for sale, or wait until leaves fall and pods turn brown for dry beans."
      ],
      profit: "Green pods sold fresh in Sep–Oct usually fetch a good price, and the crop costs little to grow."
    },
    hi: {
      name: "सोयाबीन",
      when: "मानसून के साथ जून–जुलाई में बोएँ: अकेले, मक्का की कतारों के बीच, या धान के खेत की मेड़ों पर।",
      harvest: "हरी फलियाँ लगभग 80–90 दिन में (सितंबर–अक्टूबर); सूखे दाने अक्टूबर–नवंबर में।",
      climate: "गर्म, बरसाती मौसम। कई तरह की मिट्टी में होती है, बस पानी न रुके।",
      steps: [
        "3–4 सेमी गहरा, कतारों में 40 सेमी और पौधों में 10 सेमी दूरी पर बोएँ।",
        "नाइट्रोजन खाद कम चाहिए क्योंकि यह अपनी बनाती है; गोबर खाद और थोड़ा फॉस्फोरस दें।",
        "पहले 6 हफ्तों में एक-दो बार निराई करें।",
        "खेत में पानी खड़ा न रहने दें।",
        "बेचने के लिए हरी फलियाँ तोड़ें, या सूखे दाने के लिए पत्तियाँ झड़ने और फलियाँ भूरी होने तक रुकें।"
      ],
      profit: "सितंबर–अक्टूबर में ताज़ी हरी फलियाँ आमतौर पर अच्छे दाम में बिकती हैं, और फसल की लागत कम है।"
    },
    ne: {
      name: "भटमास",
      when: "मनसुनसँगै जुन–जुलाईमा रोप्ने: एक्लै, मकैका लाइनबीच, वा धान खेतको आलीमा।",
      harvest: "हरियो कोसा करिब ८०–९० दिनमा (सेप्टेम्बर–अक्टोबर); सुक्खा दाना अक्टोबर–नोभेम्बरमा।",
      climate: "न्यानो, वर्षे मौसम। पानी नजम्ने भए धेरै किसिमको माटोमा हुन्छ।",
      steps: [
        "३–४ सेमि गहिरो, लाइनबीच ४० सेमि र बोटबीच १० सेमिको दूरीमा रोप्नुहोस्।",
        "यसले आफैँ नाइट्रोजन बनाउने भएकाले नाइट्रोजन मल थोरै चाहिन्छ; गोबर मल र अलिकति फस्फोरस दिनुहोस्।",
        "पहिलो ६ हप्तामा एक-दुई पटक गोडमेल गर्नुहोस्।",
        "खेतमा पानी जम्न नदिनुहोस्।",
        "बेच्नका लागि हरियो कोसा टिप्नुहोस्, वा सुक्खा दानाका लागि पात झरेर कोसा खैरो नहुन्जेल पर्खनुहोस्।"
      ],
      profit: "सेप्टेम्बर–अक्टोबरमा ताजा हरियो भटमास प्रायः राम्रो मूल्यमा बिक्छ, र यो बालीको लागत कम हुन्छ।"
    }
  },
  {
    id: "squash",
    emoji: "🎃",
    plant: [2, 3, 4, 6, 7],
    regions: { terai: [2, 3], hills: [2, 3, 4, 6, 7], high: [] },
    goodPrice: [3, 4, 5],
    en: {
      name: "Squash and pumpkin",
      when: "Sow in Feb–Apr for the main crop; a second sowing in Jun–Jul is possible in the hills.",
      harvest: "Zucchini-type squash in 45–60 days; pumpkin in 90–120 days.",
      climate: "Warm weather, full sun and rich soil. Frost kills the plants.",
      steps: [
        "Dig pits 1–2 m apart and fill them with soil mixed with rotted manure.",
        "Sow 2–3 seeds per pit and keep the strongest plant.",
        "Water regularly at the base, and mulch to keep the soil moist.",
        "Remove weeds and watch for powdery mildew on the leaves.",
        "Pick squash young and tender; tender shoot tips can also be sold as a vegetable."
      ],
      profit: "Early squash reaching the market in Mar–May usually sells for more than the main-season crop."
    },
    hi: {
      name: "स्क्वैश और कद्दू",
      when: "मुख्य फसल के लिए फरवरी–अप्रैल में बोएँ; पहाड़ में जून–जुलाई में दूसरी बुवाई हो सकती है।",
      harvest: "ज़ुकीनी किस्म का स्क्वैश 45–60 दिन में; कद्दू 90–120 दिन में।",
      climate: "गर्म मौसम, पूरी धूप और उपजाऊ मिट्टी। पाले से पौधे मर जाते हैं।",
      steps: [
        "1–2 मीटर की दूरी पर गड्ढे खोदें और सड़ी खाद मिली मिट्टी से भरें।",
        "हर गड्ढे में 2–3 बीज बोएँ और सबसे मज़बूत पौधा रखें।",
        "जड़ में नियमित पानी दें, और नमी बनाए रखने के लिए पलवार बिछाएँ।",
        "खरपतवार हटाएँ और पत्तियों पर सफेद चूर्ण रोग पर नज़र रखें।",
        "स्क्वैश को छोटा और नरम तोड़ें; नरम कोंपलें भी सब्ज़ी के रूप में बिकती हैं।"
      ],
      profit: "मार्च–मई में बाज़ार पहुँचने वाला अगेती स्क्वैश आमतौर पर मुख्य मौसम की फसल से ज़्यादा दाम पाता है।"
    },
    ne: {
      name: "स्क्वास र फर्सी",
      when: "मुख्य बालीका लागि फेब्रुअरी–अप्रिलमा रोप्ने; पहाडमा जुन–जुलाईमा दोस्रो पटक रोप्न सकिन्छ।",
      harvest: "जुकिनी जातको स्क्वास ४५–६० दिनमा; फर्सी ९०–१२० दिनमा।",
      climate: "न्यानो मौसम, पूरा घाम र मलिलो माटो। तुसारोले बोट मर्छ।",
      steps: [
        "१–२ मिटरको दूरीमा खाडल खनेर पाकेको मल मिसाएको माटोले भर्नुहोस्।",
        "हरेक खाडलमा २–३ दाना रोपेर सबैभन्दा बलियो बोट राख्नुहोस्।",
        "फेदमा नियमित पानी दिनुहोस्, र चिस्यान जोगाउन छापो हाल्नुहोस्।",
        "झारपात हटाउनुहोस् र पातमा खराने रोग लाग्छ कि हेर्नुहोस्।",
        "स्क्वास कलिलै टिप्नुहोस्; कलिला मुन्टा पनि तरकारीका रूपमा बिक्छन्।"
      ],
      profit: "मार्च–मेमा बजार पुग्ने अगौटे स्क्वासले प्रायः मुख्य सिजनको बालीभन्दा बढी मूल्य पाउँछ।"
    }
  },
  {
    id: "strawberry",
    emoji: "🍓",
    plant: [9, 10],
    regions: { terai: [], hills: [9, 10], high: [] },
    goodPrice: [1, 2, 3],
    en: {
      name: "Strawberry",
      when: "Plant runners in Sep–Oct.",
      harvest: "Dec–Apr, picking every 2–3 days.",
      climate: "Cool hills (about 1,000–2,000 m), sunny beds and soil that drains well.",
      steps: [
        "Make raised beds, mix in rotted manure, and cover them with plastic or straw mulch.",
        "Plant healthy runners 30 × 30 cm apart with the crown at soil level.",
        "Water at the base in the morning; drip irrigation is best.",
        "Remove old leaves and extra runners so the plant puts its strength into fruit.",
        "Pick fully red fruit with the stalk on, and sell it the same day."
      ],
      profit: "Fresh strawberries in Jan–Mar sell well near cities. The fruit spoils fast, so sell close to home or arrange a buyer first."
    },
    hi: {
      name: "स्ट्रॉबेरी",
      when: "सितंबर–अक्टूबर में रनर (पौध) लगाएँ।",
      harvest: "दिसंबर–अप्रैल, हर 2–3 दिन पर तुड़ाई।",
      climate: "ठंडे पहाड़ (लगभग 1,000–2,000 मीटर), धूप वाली क्यारियाँ और पानी न रुकने वाली मिट्टी।",
      steps: [
        "ऊँची क्यारियाँ बनाएँ, सड़ी खाद मिलाएँ और प्लास्टिक या पुआल की पलवार से ढकें।",
        "स्वस्थ रनर 30 × 30 सेमी की दूरी पर लगाएँ, शीर्ष मिट्टी की सतह पर रहे।",
        "सुबह जड़ में पानी दें; टपक सिंचाई सबसे अच्छी है।",
        "पुरानी पत्तियाँ और फालतू रनर हटाएँ ताकि पौधा ताकत फल में लगाए।",
        "पूरे लाल फल डंठल सहित तोड़ें और उसी दिन बेचें।"
      ],
      profit: "जनवरी–मार्च में ताज़ी स्ट्रॉबेरी शहरों के पास अच्छी बिकती है। फल जल्दी खराब होता है, इसलिए पास में बेचें या पहले खरीदार तय करें।"
    },
    ne: {
      name: "स्ट्रबेरी",
      when: "सेप्टेम्बर–अक्टोबरमा बिरुवा (रनर) रोप्ने।",
      harvest: "डिसेम्बर–अप्रिल, हरेक २–३ दिनमा टिप्ने।",
      climate: "चिसो पहाड (करिब १,०००–२,००० मिटर), घाम लाग्ने ड्याङ र पानी नजम्ने माटो।",
      steps: [
        "उठेका ड्याङ बनाएर पाकेको मल मिसाउनुहोस् र प्लास्टिक वा परालको छापोले ढाक्नुहोस्।",
        "स्वस्थ बिरुवा ३० × ३० सेमिको दूरीमा, टुप्पो माटोको सतहमा पर्ने गरी रोप्नुहोस्।",
        "बिहान फेदमा पानी दिनुहोस्; थोपा सिँचाइ सबैभन्दा राम्रो हुन्छ।",
        "पुराना पात र बढी रनर हटाउनुहोस् ताकि बोटले शक्ति फलमा लगाओस्।",
        "पूरै रातो फल भेट्नोसहित टिप्नुहोस् र त्यही दिन बेच्नुहोस्।"
      ],
      profit: "जनवरी–मार्चमा ताजा स्ट्रबेरी सहर नजिक राम्रो बिक्छ। फल छिट्टै बिग्रने भएकाले नजिकै बेच्नुहोस् वा पहिल्यै खरिदकर्ता मिलाउनुहोस्।"
    }
  },
  {
    id: "orange",
    emoji: "🍊",
    plant: [6, 7],
    regions: { terai: [], hills: [6, 7], high: [] },
    goodPrice: [1, 2],
    en: {
      name: "Orange (mandarin)",
      when: "Plant grafted saplings at the start of the monsoon, in Jun–Jul.",
      harvest: "Fruit comes 4–5 years after planting; harvest is in Nov–Jan.",
      climate: "Mid-hills at about 800–1,400 m, with deep, well-drained soil and a sunny slope.",
      steps: [
        "Dig pits 60 cm wide and deep, 4–5 m apart, and fill them with soil and rotted manure.",
        "Plant certified disease-free grafted saplings, keeping the graft joint above the soil.",
        "Mulch around the trunk and water in the dry months.",
        "Prune dead and crossing branches after harvest, and give manure every year.",
        "Watch for citrus greening and the psyllid insect that spreads it."
      ],
      profit: "Prices are usually lowest at the peak of harvest (Nov–Dec). Fruit picked later, in Jan–Feb, and sorted by size sells for more."
    },
    hi: {
      name: "संतरा (मैंडरिन)",
      when: "मानसून की शुरुआत में, जून–जुलाई में कलमी पौधे लगाएँ।",
      harvest: "रोपाई के 4–5 साल बाद फल आते हैं; तुड़ाई नवंबर–जनवरी में।",
      climate: "मध्य पहाड़, लगभग 800–1,400 मीटर, गहरी व पानी न रुकने वाली मिट्टी और धूप वाली ढलान।",
      steps: [
        "60 सेमी चौड़े-गहरे गड्ढे 4–5 मीटर की दूरी पर खोदें और मिट्टी व सड़ी खाद से भरें।",
        "प्रमाणित रोग-मुक्त कलमी पौधे लगाएँ, कलम का जोड़ मिट्टी से ऊपर रखें।",
        "तने के चारों ओर पलवार बिछाएँ और सूखे महीनों में पानी दें।",
        "तुड़ाई के बाद सूखी और आपस में रगड़ती टहनियाँ छाँटें, और हर साल खाद दें।",
        "सिट्रस ग्रीनिंग और उसे फैलाने वाले सिल्ला कीट पर नज़र रखें।"
      ],
      profit: "तुड़ाई के चरम (नवंबर–दिसंबर) पर दाम आमतौर पर सबसे कम रहते हैं। बाद में, जनवरी–फरवरी में तोड़ा और आकार के अनुसार छाँटा फल ज़्यादा दाम पाता है।"
    },
    ne: {
      name: "सुन्तला",
      when: "मनसुन सुरु हुँदा, जुन–जुलाईमा कलमी बिरुवा रोप्ने।",
      harvest: "रोपेको ४–५ वर्षपछि फल लाग्छ; नोभेम्बर–जनवरीमा टिपिन्छ।",
      climate: "मध्य पहाड, करिब ८००–१,४०० मिटर, गहिरो र पानी नजम्ने माटो, घाम लाग्ने पाखो।",
      steps: [
        "६० सेमि चौडा र गहिरा खाडल ४–५ मिटरको दूरीमा खनेर माटो र पाकेको मलले भर्नुहोस्।",
        "प्रमाणित रोगमुक्त कलमी बिरुवा रोप्नुहोस्, कलमी जोडिएको ठाउँ माटोभन्दा माथि राख्नुहोस्।",
        "फेद वरिपरि छापो हाल्नुहोस् र सुक्खा महिनामा पानी दिनुहोस्।",
        "फल टिपेपछि सुकेका र खप्टिएका हाँगा काँटछाँट गर्नुहोस्, र हरेक वर्ष मल दिनुहोस्।",
        "सिट्रस ग्रिनिङ र त्यो सार्ने सिल्ला किरामा ध्यान दिनुहोस्।"
      ],
      profit: "फल टिप्ने मुख्य बेला (नोभेम्बर–डिसेम्बर) मूल्य प्रायः सबैभन्दा कम हुन्छ। पछि, जनवरी–फेब्रुअरीमा टिपेको र आकारअनुसार छुट्याएको फलले बढी मूल्य पाउँछ।"
    }
  },
  {
    id: "apple",
    emoji: "🍎",
    plant: [12, 1, 2],
    regions: { terai: [], hills: [], high: [12, 1, 2] },
    goodPrice: [11, 12, 1],
    en: {
      name: "Apple",
      when: "Plant saplings while they are dormant, in Dec–Feb.",
      harvest: "Trees fruit after 4–6 years; harvest is in Aug–Oct.",
      climate: "High hills at about 2,000–2,800 m, with cold winters.",
      steps: [
        "Dig pits 1 m wide and deep and fill them with soil and rotted manure.",
        "Plant grafted saplings 5–6 m apart, and include a pollinator variety.",
        "Prune every winter to keep the tree open to light and air.",
        "Thin crowded young fruit so the rest grow larger.",
        "Collect fallen leaves after harvest, and watch for scab in wet weather."
      ],
      profit: "Prices drop at the peak of harvest. Sorting apples by size and storing them cool to sell in Nov–Jan usually pays better."
    },
    hi: {
      name: "सेब",
      when: "सुप्तावस्था में, दिसंबर–फरवरी में पौधे लगाएँ।",
      harvest: "पेड़ 4–6 साल बाद फल देते हैं; तुड़ाई अगस्त–अक्टूबर में।",
      climate: "ऊँचे पहाड़, लगभग 2,000–2,800 मीटर, जहाँ सर्दी कड़ी पड़ती है।",
      steps: [
        "1 मीटर चौड़े-गहरे गड्ढे खोदें और मिट्टी व सड़ी खाद से भरें।",
        "कलमी पौधे 5–6 मीटर की दूरी पर लगाएँ, और परागण करने वाली किस्म भी रखें।",
        "हर सर्दी में छँटाई करें ताकि पेड़ में रोशनी और हवा पहुँचे।",
        "घने छोटे फल कम करें ताकि बाकी बड़े हों।",
        "तुड़ाई के बाद गिरी पत्तियाँ इकट्ठी करें, और नम मौसम में स्कैब पर नज़र रखें।"
      ],
      profit: "तुड़ाई के चरम पर दाम गिर जाते हैं। सेब को आकार के अनुसार छाँटकर ठंडी जगह रखना और नवंबर–जनवरी में बेचना आमतौर पर ज़्यादा फायदेमंद है।"
    },
    ne: {
      name: "स्याउ",
      when: "बिरुवा सुषुप्त अवस्थामा हुँदा, डिसेम्बर–फेब्रुअरीमा रोप्ने।",
      harvest: "रूखले ४–६ वर्षपछि फल दिन्छ; अगस्ट–अक्टोबरमा टिपिन्छ।",
      climate: "उच्च पहाड, करिब २,०००–२,८०० मिटर, जहाँ हिउँदमा धेरै चिसो हुन्छ।",
      steps: [
        "१ मिटर चौडा र गहिरा खाडल खनेर माटो र पाकेको मलले भर्नुहोस्।",
        "कलमी बिरुवा ५–६ मिटरको दूरीमा रोप्नुहोस्, र परागसेचन गराउने जात पनि राख्नुहोस्।",
        "हरेक हिउँदमा काँटछाँट गर्नुहोस् ताकि रूखभित्र घाम र हावा पुगोस्।",
        "बाक्ला साना फल पातलो पार्नुहोस् ताकि बाँकी ठूला होऊन्।",
        "फल टिपेपछि झरेका पात बटुल्नुहोस्, र ओसिलो मौसममा स्क्याबमा ध्यान दिनुहोस्।"
      ],
      profit: "फल टिप्ने मुख्य बेला मूल्य घट्छ। स्याउलाई आकारअनुसार छुट्याएर चिसो ठाउँमा राखी नोभेम्बर–जनवरीमा बेच्दा प्रायः बढी फाइदा हुन्छ।"
    }
  },
  {
    id: "peach",
    emoji: "🍑",
    plant: [12, 1, 2],
    regions: { terai: [], hills: [12, 1, 2], high: [12, 1, 2] },
    goodPrice: [5, 6],
    en: {
      name: "Peach",
      when: "Plant saplings while they are dormant, in Dec–Feb.",
      harvest: "Trees fruit after 3–4 years; harvest is in May–Jul.",
      climate: "Mid- and high hills at about 1,200–2,000 m, with some winter cold.",
      steps: [
        "Dig pits 1 m wide and deep, 5 m apart, and fill them with soil and rotted manure.",
        "Plant grafted saplings and water them well.",
        "Prune every winter to an open, bowl-like shape.",
        "Thin young fruit to one every 10–15 cm.",
        "Pick fruit firm-ripe and handle it gently; it bruises easily."
      ],
      profit: "The first peaches of the season (May–Jun) usually get the best price. Sell quickly, because the fruit does not keep."
    },
    hi: {
      name: "आड़ू",
      when: "सुप्तावस्था में, दिसंबर–फरवरी में पौधे लगाएँ।",
      harvest: "पेड़ 3–4 साल बाद फल देते हैं; तुड़ाई मई–जुलाई में।",
      climate: "मध्य और ऊँचे पहाड़, लगभग 1,200–2,000 मीटर, जहाँ कुछ सर्दी पड़ती है।",
      steps: [
        "1 मीटर चौड़े-गहरे गड्ढे 5 मीटर की दूरी पर खोदें और मिट्टी व सड़ी खाद से भरें।",
        "कलमी पौधे लगाएँ और अच्छी तरह पानी दें।",
        "हर सर्दी में छँटाई करके पेड़ को खुले कटोरे जैसा आकार दें।",
        "छोटे फल इतने कम करें कि हर 10–15 सेमी पर एक रहे।",
        "फल पका पर कड़ा रहते तोड़ें और सँभालकर रखें; यह जल्दी दबता है।"
      ],
      profit: "मौसम के पहले आड़ू (मई–जून) आमतौर पर सबसे अच्छा दाम पाते हैं। जल्दी बेचें, क्योंकि फल टिकता नहीं।"
    },
    ne: {
      name: "आरु",
      when: "बिरुवा सुषुप्त अवस्थामा हुँदा, डिसेम्बर–फेब्रुअरीमा रोप्ने।",
      harvest: "रूखले ३–४ वर्षपछि फल दिन्छ; मे–जुलाईमा टिपिन्छ।",
      climate: "मध्य र उच्च पहाड, करिब १,२००–२,००० मिटर, जहाँ हिउँदमा केही चिसो हुन्छ।",
      steps: [
        "१ मिटर चौडा र गहिरा खाडल ५ मिटरको दूरीमा खनेर माटो र पाकेको मलले भर्नुहोस्।",
        "कलमी बिरुवा रोपेर राम्ररी पानी दिनुहोस्।",
        "हरेक हिउँदमा काँटछाँट गरेर रूखलाई खुला कचौरा जस्तो आकार दिनुहोस्।",
        "साना फल पातलो पारेर हरेक १०–१५ सेमिमा एउटा राख्नुहोस्।",
        "फल पाकेको तर कडा हुँदै टिप्नुहोस् र जतनले राख्नुहोस्; यो सजिलै थिचिन्छ।"
      ],
      profit: "सिजनका पहिला आरु (मे–जुन) ले प्रायः सबैभन्दा राम्रो मूल्य पाउँछन्। छिट्टै बेच्नुहोस्, किनभने फल धेरै दिन टिक्दैन।"
    }
  }
];
