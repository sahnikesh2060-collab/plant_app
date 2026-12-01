"""Farmer-facing knowledge base: what each of the 38 model classes means and what to do.

Every entry is available in English ("en") and Hindi ("hi").
Chemical names are the commonly recommended active ingredients; the app always tells the
user to follow the product label and local agricultural advice for dose and safety.
"""

from treatments_ne import NEPALI, NEPALI_CROPS, NEPALI_FALLBACK, NEPALI_HEALTHY

# Languages returned by get_info(): English, Hindi, Nepali.
LANGUAGES = ("en", "hi", "ne")

# Dataset folder prefix -> short crop id used by the API and the web app.
CROP_IDS = {
    "Apple": "apple",
    "Blueberry": "blueberry",
    "Cherry_(including_sour)": "cherry",
    "Corn_(maize)": "corn",
    "Grape": "grape",
    "Orange": "orange",
    "Peach": "peach",
    "Pepper,_bell": "pepper",
    "Potato": "potato",
    "Raspberry": "raspberry",
    "Soybean": "soybean",
    "Squash": "squash",
    "Strawberry": "strawberry",
    "Tomato": "tomato",
}

CROPS = {
    "apple": {"en": "Apple", "hi": "सेब"},
    "blueberry": {"en": "Blueberry", "hi": "ब्लूबेरी"},
    "cherry": {"en": "Cherry", "hi": "चेरी"},
    "corn": {"en": "Corn (maize)", "hi": "मक्का"},
    "grape": {"en": "Grape", "hi": "अंगूर"},
    "orange": {"en": "Orange", "hi": "संतरा"},
    "peach": {"en": "Peach", "hi": "आड़ू"},
    "pepper": {"en": "Bell pepper", "hi": "शिमला मिर्च"},
    "potato": {"en": "Potato", "hi": "आलू"},
    "raspberry": {"en": "Raspberry", "hi": "रास्पबेरी"},
    "soybean": {"en": "Soybean", "hi": "सोयाबीन"},
    "squash": {"en": "Squash", "hi": "कद्दू (स्क्वैश)"},
    "strawberry": {"en": "Strawberry", "hi": "स्ट्रॉबेरी"},
    "tomato": {"en": "Tomato", "hi": "टमाटर"},
}


def _entry(kind, severity, en, hi):
    return {"type": kind, "severity": severity, "en": en, "hi": hi}


HEALTHY = _entry(
    "healthy",
    "none",
    {
        "name": "Healthy",
        "symptoms": "The leaf looks healthy – no disease signs found in this photo.",
        "steps": [
            "No treatment needed.",
            "Keep watering and feeding as usual.",
            "Check a few leaves across the field every week.",
        ],
        "prevention": [
            "Keep the field clean of weeds and old crop residue.",
            "Avoid wetting leaves late in the day.",
            "Take a new photo if you see spots, yellowing or curling.",
        ],
    },
    {
        "name": "स्वस्थ",
        "symptoms": "पत्ती स्वस्थ दिख रही है – इस फोटो में रोग के कोई लक्षण नहीं मिले।",
        "steps": [
            "किसी उपचार की ज़रूरत नहीं।",
            "पानी और खाद पहले की तरह देते रहें।",
            "हर हफ्ते खेत के अलग-अलग हिस्सों की कुछ पत्तियाँ जाँचें।",
        ],
        "prevention": [
            "खेत को खरपतवार और पुराने फसल अवशेष से साफ रखें।",
            "शाम के समय पत्तियाँ गीली करने से बचें।",
            "धब्बे, पीलापन या पत्ती मुड़ना दिखे तो नई फोटो लें।",
        ],
    },
)

EARLY_BLIGHT = _entry(
    "fungus",
    "medium",
    {
        "name": "Early blight",
        "symptoms": "Brown spots with target-like rings, starting on the older, lower leaves; leaves turn yellow and dry.",
        "steps": [
            "Remove the spotted lower leaves and take them out of the field.",
            "Spray mancozeb or chlorothalonil (or a copper fungicide) at the label dose; repeat after 7–10 days if spots keep spreading.",
            "Water at the base of the plant, not over the leaves.",
        ],
        "prevention": [
            "Rotate with a crop other than potato or tomato for 2 years.",
            "Mulch and give balanced fertiliser – weak plants get more blight.",
            "Use healthy seed and keep plants well spaced.",
        ],
    },
    {
        "name": "अगेती झुलसा (अर्ली ब्लाइट)",
        "symptoms": "पुरानी, निचली पत्तियों से शुरू होने वाले भूरे धब्बे जिनमें निशाने जैसे गोल छल्ले होते हैं; पत्तियाँ पीली होकर सूख जाती हैं।",
        "steps": [
            "धब्बेदार निचली पत्तियाँ तोड़कर खेत से बाहर ले जाएँ।",
            "मैन्कोज़ेब या क्लोरोथैलोनिल (या तांबा-युक्त फफूंदनाशक) का लेबल की मात्रा में छिड़काव करें; धब्बे बढ़ते रहें तो 7–10 दिन बाद दोहराएँ।",
            "पानी पौधे की जड़ में दें, पत्तियों के ऊपर से नहीं।",
        ],
        "prevention": [
            "2 साल तक आलू या टमाटर के अलावा दूसरी फसल से फसल-चक्र अपनाएँ।",
            "पलवार (मल्च) बिछाएँ और संतुलित खाद दें – कमज़ोर पौधों में झुलसा ज़्यादा लगता है।",
            "स्वस्थ बीज लें और पौधों में उचित दूरी रखें।",
        ],
    },
)

LATE_BLIGHT = _entry(
    "fungus",
    "high",
    {
        "name": "Late blight",
        "symptoms": "Dark, water-soaked patches on leaves that spread fast in cool, wet weather; white mould under the leaf; stems and fruit or tubers rot.",
        "steps": [
            "Act today – this disease can destroy a field in a few days.",
            "Pull out badly affected plants, put them in a bag and destroy them away from the field.",
            "Spray a late-blight fungicide such as mancozeb, or metalaxyl + mancozeb / cymoxanil + mancozeb, at the label dose; also cover the healthy plants nearby.",
        ],
        "prevention": [
            "Use certified disease-free seed potatoes or seedlings, and resistant varieties.",
            "Avoid overhead irrigation; keep rows open so leaves stay dry.",
            "Destroy leftover tubers and volunteer plants after harvest.",
        ],
    },
    {
        "name": "पछेती झुलसा (लेट ब्लाइट)",
        "symptoms": "पत्तियों पर गहरे, पानी से भीगे जैसे धब्बे जो ठंडे-नम मौसम में तेज़ी से फैलते हैं; पत्ती के नीचे सफेद फफूंद; तना और फल या कंद सड़ने लगते हैं।",
        "steps": [
            "आज ही कार्रवाई करें – यह रोग कुछ ही दिनों में पूरा खेत बर्बाद कर सकता है।",
            "ज़्यादा प्रभावित पौधे उखाड़कर थैले में भरें और खेत से दूर नष्ट करें।",
            "मैन्कोज़ेब, या मेटालैक्सिल + मैन्कोज़ेब / साइमोक्सानिल + मैन्कोज़ेब जैसे फफूंदनाशक का लेबल की मात्रा में छिड़काव करें; आसपास के स्वस्थ पौधों पर भी छिड़कें।",
        ],
        "prevention": [
            "प्रमाणित रोग-मुक्त बीज आलू या पौध और रोग-रोधी किस्में लगाएँ।",
            "ऊपर से (फव्वारा) सिंचाई से बचें; कतारें खुली रखें ताकि पत्तियाँ सूखी रहें।",
            "कटाई के बाद बचे कंद और अपने-आप उगे पौधे नष्ट करें।",
        ],
    },
)

BACTERIAL_SPOT = _entry(
    "bacteria",
    "medium",
    {
        "name": "Bacterial spot",
        "symptoms": "Small, dark, water-soaked spots on leaves, often with a yellow halo; spots on fruit become rough and scabby.",
        "steps": [
            "Remove badly spotted leaves when the plants are dry.",
            "Spray a copper product (copper oxychloride or copper hydroxide), alone or with mancozeb, at the label dose.",
            "Do not work in the field when leaves are wet – the bacteria spread on hands and tools.",
        ],
        "prevention": [
            "Use certified disease-free seed and seedlings.",
            "Water at the base; avoid splashing the leaves.",
            "Rotate away from tomato, bell pepper and chilli for 2–3 years.",
        ],
    },
    {
        "name": "जीवाणु धब्बा (बैक्टीरियल स्पॉट)",
        "symptoms": "पत्तियों पर छोटे, गहरे, पानी से भीगे जैसे धब्बे, अक्सर पीले घेरे के साथ; फलों पर धब्बे खुरदरे और पपड़ीदार हो जाते हैं।",
        "steps": [
            "पौधे सूखे हों तब ज़्यादा धब्बेदार पत्तियाँ हटाएँ।",
            "तांबा-युक्त दवा (कॉपर ऑक्सीक्लोराइड या कॉपर हाइड्रॉक्साइड) अकेले या मैन्कोज़ेब के साथ लेबल की मात्रा में छिड़कें।",
            "पत्तियाँ गीली हों तब खेत में काम न करें – जीवाणु हाथों और औज़ारों से फैलते हैं।",
        ],
        "prevention": [
            "प्रमाणित रोग-मुक्त बीज और पौध लगाएँ।",
            "पानी जड़ में दें; पत्तियों पर छींटे न पड़ने दें।",
            "2–3 साल तक टमाटर, शिमला मिर्च और मिर्च से हटकर फसल-चक्र अपनाएँ।",
        ],
    },
)

POWDERY_MILDEW = _entry(
    "fungus",
    "medium",
    {
        "name": "Powdery mildew",
        "symptoms": "White, flour-like powder on the leaf surface; leaves curl, turn yellow and dry.",
        "steps": [
            "Remove the worst-affected leaves and shoots.",
            "For a light attack spray wettable sulphur, potassium bicarbonate or neem oil; for a heavy attack use a fungicide such as myclobutanil or hexaconazole at the label dose.",
            "Do not spray sulphur in very hot weather (above about 32 °C) – it can burn leaves. On squash, test on a few leaves first.",
        ],
        "prevention": [
            "Give plants space and sunlight; prune or thin crowded growth.",
            "Avoid too much nitrogen fertiliser.",
            "Choose mildew-resistant varieties.",
        ],
    },
    {
        "name": "चूर्णिल आसिता (सफेद चूर्ण रोग)",
        "symptoms": "पत्ती की सतह पर आटे जैसा सफेद चूर्ण; पत्तियाँ मुड़कर पीली पड़ती और सूख जाती हैं।",
        "steps": [
            "सबसे ज़्यादा प्रभावित पत्तियाँ और टहनियाँ हटाएँ।",
            "हल्के प्रकोप में घुलनशील गंधक (सल्फर), पोटैशियम बाइकार्बोनेट या नीम का तेल छिड़कें; ज़्यादा प्रकोप में माइक्लोब्यूटानिल या हेक्साकोनाज़ोल जैसा फफूंदनाशक लेबल की मात्रा में छिड़कें।",
            "बहुत गर्म मौसम (लगभग 32 °C से ऊपर) में गंधक न छिड़कें – पत्तियाँ जल सकती हैं। कद्दू पर पहले कुछ पत्तियों पर आज़माएँ।",
        ],
        "prevention": [
            "पौधों को खुली जगह और धूप दें; घनी बढ़वार की छँटाई करें।",
            "ज़्यादा नाइट्रोजन खाद से बचें।",
            "रोग-रोधी किस्में चुनें।",
        ],
    },
)

DISEASES = {
    "Apple___Apple_scab": _entry(
        "fungus",
        "medium",
        {
            "name": "Scab",
            "symptoms": "Olive-green to black velvety spots on leaves and fruit; leaves may curl and fall early.",
            "steps": [
                "Pick off and destroy badly spotted leaves and fruit; collect fallen leaves from under the tree.",
                "Spray a fungicide such as captan, mancozeb or myclobutanil at the label dose; repeat every 7–10 days in wet weather.",
                "Prune crowded branches so leaves dry quickly after rain.",
            ],
            "prevention": [
                "After harvest, rake up fallen leaves and burn or bury them – the fungus survives winter in them.",
                "Start protective sprays at bud-break next season.",
                "Plant scab-resistant varieties where available.",
            ],
        },
        {
            "name": "स्कैब (पपड़ी रोग)",
            "symptoms": "पत्तियों और फलों पर जैतूनी-हरे से काले मखमली धब्बे; पत्तियाँ मुड़कर समय से पहले गिर सकती हैं।",
            "steps": [
                "ज़्यादा धब्बेदार पत्तियाँ और फल तोड़कर नष्ट करें; पेड़ के नीचे गिरी पत्तियाँ इकट्ठी करें।",
                "कैप्टान, मैन्कोज़ेब या माइक्लोब्यूटानिल जैसे फफूंदनाशक का लेबल की मात्रा में छिड़काव करें; बरसात में हर 7–10 दिन पर दोहराएँ।",
                "घनी टहनियों की छँटाई करें ताकि बारिश के बाद पत्तियाँ जल्दी सूखें।",
            ],
            "prevention": [
                "तुड़ाई के बाद गिरी पत्तियाँ इकट्ठी करके जला दें या मिट्टी में दबा दें – फफूंद इन्हीं में सर्दी काटती है।",
                "अगले मौसम में कली फूटते ही बचाव के छिड़काव शुरू करें।",
                "जहाँ मिलें, स्कैब-रोधी किस्में लगाएँ।",
            ],
        },
    ),
    "Apple___Black_rot": _entry(
        "fungus",
        "medium",
        {
            "name": "Black rot",
            "symptoms": "Brown leaf spots with purple edges ('frog-eye'); fruit rots brown-black and dries into mummies; sunken cankers on branches.",
            "steps": [
                "Cut out dead and cankered branches at least 15 cm below the damage and burn them.",
                "Remove all rotten and dried 'mummy' fruit from the tree and the ground.",
                "Spray captan or thiophanate-methyl at the label dose from petal-fall onwards.",
            ],
            "prevention": [
                "Keep trees healthy – water in drought and avoid wounds.",
                "Clean pruning tools between trees.",
                "Remove old stumps and dead wood near the orchard.",
            ],
        },
        {
            "name": "काला सड़न (ब्लैक रॉट)",
            "symptoms": "पत्तियों पर बैंगनी किनारे वाले भूरे धब्बे ('मेंढक-आँख'); फल भूरे-काले होकर सड़ते और सूखकर ममी जैसे हो जाते हैं; टहनियों पर धँसे हुए घाव।",
            "steps": [
                "सूखी और घाव वाली टहनियों को नुकसान से कम से कम 15 सेमी नीचे से काटकर जला दें।",
                "पेड़ और ज़मीन से सभी सड़े व सूखे ('ममी') फल हटा दें।",
                "पंखुड़ी झड़ने के बाद से कैप्टान या थायोफिनेट-मिथाइल का लेबल की मात्रा में छिड़काव करें।",
            ],
            "prevention": [
                "पेड़ों को स्वस्थ रखें – सूखे में पानी दें और चोट से बचाएँ।",
                "हर पेड़ के बाद छँटाई के औज़ार साफ करें।",
                "बाग के पास पुराने ठूँठ और सूखी लकड़ी हटा दें।",
            ],
        },
    ),
    "Apple___Cedar_apple_rust": _entry(
        "fungus",
        "medium",
        {
            "name": "Cedar apple rust",
            "symptoms": "Bright yellow-orange spots on the upper leaf surface; later, small tube-like growths under the leaf.",
            "steps": [
                "Remove badly spotted leaves; these spots do not spread from one apple leaf to another.",
                "Spray myclobutanil or mancozeb at the label dose from the pink-bud stage until about 3 weeks after petal-fall.",
                "Look for juniper or cedar trees nearby and cut off the brown galls on them in winter.",
            ],
            "prevention": [
                "Plant rust-resistant apple varieties.",
                "Avoid planting apples close to juniper or red cedar trees.",
                "Start protective sprays early next spring.",
            ],
        },
        {
            "name": "सीडर-एप्पल रस्ट (गेरुआ)",
            "symptoms": "पत्ती की ऊपरी सतह पर चमकीले पीले-नारंगी धब्बे; बाद में पत्ती के नीचे छोटी नली जैसी बढ़वार।",
            "steps": [
                "ज़्यादा धब्बेदार पत्तियाँ हटाएँ; ये धब्बे सेब की एक पत्ती से दूसरी पत्ती पर नहीं फैलते।",
                "गुलाबी कली अवस्था से पंखुड़ी झड़ने के लगभग 3 हफ्ते बाद तक माइक्लोब्यूटानिल या मैन्कोज़ेब का लेबल की मात्रा में छिड़काव करें।",
                "आसपास जूनिपर या सीडर के पेड़ देखें और सर्दियों में उन पर बनी भूरी गाँठें काट दें।",
            ],
            "prevention": [
                "गेरुआ-रोधी सेब की किस्में लगाएँ।",
                "सेब को जूनिपर या रेड सीडर के पेड़ों के पास न लगाएँ।",
                "अगले बसंत में बचाव के छिड़काव जल्दी शुरू करें।",
            ],
        },
    ),
    "Cherry_(including_sour)___Powdery_mildew": POWDERY_MILDEW,
    "Corn_(maize)___Cercospora_leaf_spot Gray_leaf_spot": _entry(
        "fungus",
        "medium",
        {
            "name": "Gray leaf spot",
            "symptoms": "Long, narrow, grey-to-tan rectangular spots that run between the leaf veins, starting on the lower leaves.",
            "steps": [
                "Check how high up the plant the spots have reached – damage is worst if upper leaves are hit before the grain fills.",
                "If spots are spreading before or at tasselling, spray a fungicide such as azoxystrobin or propiconazole at the label dose.",
                "After harvest, plough in or remove the crop residue.",
            ],
            "prevention": [
                "Grow resistant hybrids.",
                "Rotate with a crop other than maize for at least one season.",
                "Avoid very dense planting; it keeps leaves wet.",
            ],
        },
        {
            "name": "धूसर पत्ती धब्बा (ग्रे लीफ स्पॉट)",
            "symptoms": "निचली पत्तियों से शुरू होने वाले लंबे, पतले, धूसर-भूरे आयताकार धब्बे जो पत्ती की नसों के बीच चलते हैं।",
            "steps": [
                "देखें कि धब्बे पौधे पर कितनी ऊँचाई तक पहुँचे हैं – दाना भरने से पहले ऊपरी पत्तियाँ प्रभावित हों तो नुकसान सबसे ज़्यादा होता है।",
                "नर मंजरी (टैसल) निकलने से पहले या उसी समय धब्बे फैल रहे हों तो एज़ोक्सीस्ट्रोबिन या प्रोपिकोनाज़ोल जैसा फफूंदनाशक लेबल की मात्रा में छिड़कें।",
                "कटाई के बाद फसल अवशेष जुताई करके मिट्टी में दबा दें या हटा दें।",
            ],
            "prevention": [
                "रोग-रोधी संकर किस्में उगाएँ।",
                "कम से कम एक मौसम मक्का के अलावा दूसरी फसल लगाएँ।",
                "बहुत घनी बुवाई न करें; इससे पत्तियाँ गीली रहती हैं।",
            ],
        },
    ),
    "Corn_(maize)___Common_rust_": _entry(
        "fungus",
        "low",
        {
            "name": "Common rust",
            "symptoms": "Small, raised, reddish-brown powdery pustules on both sides of the leaf; they rub off like rust on your finger.",
            "steps": [
                "A light attack on older plants usually needs no spray – keep watching.",
                "If there are many pustules on young plants, or on upper leaves before tasselling, spray mancozeb or propiconazole at the label dose.",
                "Keep the crop well fed and watered so it can outgrow the damage.",
            ],
            "prevention": [
                "Grow rust-resistant hybrids.",
                "Sow on time – late-sown maize gets more rust.",
                "Remove volunteer maize plants.",
            ],
        },
        {
            "name": "रतुआ (कॉमन रस्ट)",
            "symptoms": "पत्ती के दोनों ओर छोटे, उभरे हुए, लाल-भूरे चूर्ण वाले फफोले; उँगली से रगड़ने पर जंग जैसा पाउडर लगता है।",
            "steps": [
                "पुराने पौधों पर हल्के प्रकोप में आमतौर पर छिड़काव की ज़रूरत नहीं – निगरानी रखें।",
                "छोटे पौधों पर, या टैसल निकलने से पहले ऊपरी पत्तियों पर फफोले ज़्यादा हों तो मैन्कोज़ेब या प्रोपिकोनाज़ोल लेबल की मात्रा में छिड़कें।",
                "फसल को अच्छी खाद और पानी दें ताकि वह नुकसान से उबर सके।",
            ],
            "prevention": [
                "रतुआ-रोधी संकर किस्में उगाएँ।",
                "समय पर बुवाई करें – देर से बोई मक्का में रतुआ ज़्यादा लगता है।",
                "अपने-आप उगे मक्का के पौधे हटा दें।",
            ],
        },
    ),
    "Corn_(maize)___Northern_Leaf_Blight": _entry(
        "fungus",
        "medium",
        {
            "name": "Northern leaf blight",
            "symptoms": "Long, cigar-shaped grey-green to tan patches (2–15 cm) on leaves, starting low on the plant.",
            "steps": [
                "Check the leaves around and above the cob – protect these first.",
                "If patches appear before or at tasselling and the weather is wet, spray mancozeb, or propiconazole / azoxystrobin, at the label dose.",
                "After harvest, plough in or remove the crop residue.",
            ],
            "prevention": [
                "Grow resistant hybrids.",
                "Rotate with a crop other than maize.",
                "Avoid growing maize in the same field year after year.",
            ],
        },
        {
            "name": "उत्तरी पत्ती झुलसा (टर्सिकम झुलसा)",
            "symptoms": "पत्तियों पर लंबे, सिगार के आकार के धूसर-हरे से भूरे धब्बे (2–15 सेमी), जो पौधे के निचले भाग से शुरू होते हैं।",
            "steps": [
                "भुट्टे के आसपास और ऊपर की पत्तियाँ देखें – सबसे पहले इन्हें बचाएँ।",
                "टैसल निकलने से पहले या उसी समय धब्बे दिखें और मौसम नम हो तो मैन्कोज़ेब, या प्रोपिकोनाज़ोल / एज़ोक्सीस्ट्रोबिन लेबल की मात्रा में छिड़कें।",
                "कटाई के बाद फसल अवशेष मिट्टी में दबा दें या हटा दें।",
            ],
            "prevention": [
                "रोग-रोधी संकर किस्में उगाएँ।",
                "मक्का के अलावा दूसरी फसल से फसल-चक्र अपनाएँ।",
                "एक ही खेत में हर साल मक्का न लगाएँ।",
            ],
        },
    ),
    "Grape___Black_rot": _entry(
        "fungus",
        "medium",
        {
            "name": "Black rot",
            "symptoms": "Small brown round spots with dark edges on leaves; berries turn brown, shrivel and become hard black mummies.",
            "steps": [
                "Remove all shrivelled 'mummy' berries and spotted leaves from the vine and the ground.",
                "Spray mancozeb or myclobutanil at the label dose; protect especially from before flowering until berries are pea-sized.",
                "Open the canopy by removing extra shoots so the fruit dries quickly.",
            ],
            "prevention": [
                "Prune every winter and take the prunings out of the vineyard.",
                "Control weeds under the vines for better airflow.",
                "Start sprays early if black rot appeared last season.",
            ],
        },
        {
            "name": "काला सड़न (ब्लैक रॉट)",
            "symptoms": "पत्तियों पर गहरे किनारे वाले छोटे भूरे गोल धब्बे; दाने भूरे होकर सिकुड़ते और कड़े काले ममी जैसे हो जाते हैं।",
            "steps": [
                "बेल और ज़मीन से सभी सिकुड़े ('ममी') दाने और धब्बेदार पत्तियाँ हटा दें।",
                "मैन्कोज़ेब या माइक्लोब्यूटानिल लेबल की मात्रा में छिड़कें; फूल आने से पहले से लेकर दाने मटर जितने होने तक विशेष बचाव करें।",
                "फालतू टहनियाँ हटाकर बेल को खुला करें ताकि फल जल्दी सूखें।",
            ],
            "prevention": [
                "हर सर्दी में छँटाई करें और कटी टहनियाँ बाग से बाहर ले जाएँ।",
                "हवा के अच्छे बहाव के लिए बेलों के नीचे खरपतवार न रहने दें।",
                "पिछले मौसम में रोग आया हो तो छिड़काव जल्दी शुरू करें।",
            ],
        },
    ),
    "Grape___Esca_(Black_Measles)": _entry(
        "fungus",
        "high",
        {
            "name": "Esca (black measles)",
            "symptoms": "'Tiger-stripe' leaves – yellow or red bands between the veins that dry out; dark spots on berries; shoots or whole vines may suddenly wilt.",
            "steps": [
                "No spray can cure this trunk disease.",
                "Mark affected vines; in dry weather cut out diseased wood well below the stained area, or remove dead vines, and burn the wood.",
                "Cover large pruning wounds with a wound paint or paste.",
            ],
            "prevention": [
                "Prune in dry weather and avoid large cuts.",
                "Disinfect pruning tools between vines.",
                "Use healthy planting material and avoid stressing vines (drought, too much fruit).",
            ],
        },
        {
            "name": "एस्का (ब्लैक मीज़ल्स)",
            "symptoms": "'बाघ-धारी' पत्तियाँ – नसों के बीच पीली या लाल पट्टियाँ जो सूख जाती हैं; दानों पर गहरे धब्बे; टहनियाँ या पूरी बेल अचानक मुरझा सकती है।",
            "steps": [
                "तने के इस रोग को कोई छिड़काव ठीक नहीं कर सकता।",
                "प्रभावित बेलों पर निशान लगाएँ; सूखे मौसम में रोगी लकड़ी को दाग वाले हिस्से से काफी नीचे से काटें या मरी हुई बेल निकालें, और लकड़ी जला दें।",
                "छँटाई के बड़े घावों पर घाव-लेप (पेस्ट) लगाएँ।",
            ],
            "prevention": [
                "सूखे मौसम में छँटाई करें और बड़े कट लगाने से बचें।",
                "हर बेल के बाद छँटाई के औज़ार कीटाणुरहित करें।",
                "स्वस्थ रोपण सामग्री लें और बेलों को तनाव (सूखा, ज़्यादा फल-भार) से बचाएँ।",
            ],
        },
    ),
    "Grape___Leaf_blight_(Isariopsis_Leaf_Spot)": _entry(
        "fungus",
        "medium",
        {
            "name": "Leaf blight (Isariopsis leaf spot)",
            "symptoms": "Irregular dark-brown to black spots on leaves, often with a yellow edge; badly affected leaves dry and fall early.",
            "steps": [
                "Remove and destroy badly spotted leaves.",
                "Spray mancozeb or a copper fungicide (copper oxychloride) at the label dose.",
                "Thin the canopy so air can move through the vine.",
            ],
            "prevention": [
                "Collect and destroy fallen leaves after pruning.",
                "Avoid overhead watering late in the day.",
                "Keep vines well fed – weak vines suffer more.",
            ],
        },
        {
            "name": "पत्ती झुलसा (इसारिऑप्सिस पत्ती धब्बा)",
            "symptoms": "पत्तियों पर अनियमित गहरे-भूरे से काले धब्बे, अक्सर पीले किनारे के साथ; ज़्यादा प्रभावित पत्तियाँ सूखकर जल्दी गिर जाती हैं।",
            "steps": [
                "ज़्यादा धब्बेदार पत्तियाँ हटाकर नष्ट करें।",
                "मैन्कोज़ेब या तांबा-युक्त फफूंदनाशक (कॉपर ऑक्सीक्लोराइड) लेबल की मात्रा में छिड़कें।",
                "बेल की घनी पत्तियाँ कम करें ताकि हवा आर-पार हो सके।",
            ],
            "prevention": [
                "छँटाई के बाद गिरी पत्तियाँ इकट्ठी करके नष्ट करें।",
                "शाम को ऊपर से पानी देने से बचें।",
                "बेलों को अच्छा पोषण दें – कमज़ोर बेलों में रोग ज़्यादा लगता है।",
            ],
        },
    ),
    "Orange___Haunglongbing_(Citrus_greening)": _entry(
        "bacteria",
        "high",
        {
            "name": "Citrus greening (HLB)",
            "symptoms": "Blotchy, uneven yellowing of leaves (not the same on both sides of the midrib); small, lopsided, bitter fruit that stays green at the bottom; twigs die back.",
            "steps": [
                "There is no cure. Confirm with your agriculture officer or a lab first – nutrient deficiency can look similar.",
                "Remove confirmed infected trees so the disease does not spread through the orchard.",
                "Control the citrus psyllid insect that spreads it: when new leaves flush, spray neem oil, or an insecticide such as imidacloprid or thiamethoxam at the label dose.",
            ],
            "prevention": [
                "Buy only certified disease-free nursery plants.",
                "Check new leaves regularly for psyllids.",
                "Never take budwood from an infected tree.",
            ],
        },
        {
            "name": "सिट्रस ग्रीनिंग (HLB)",
            "symptoms": "पत्तियों पर चितकबरा, असमान पीलापन (मध्य शिरा के दोनों ओर एक जैसा नहीं); छोटे, टेढ़े, कड़वे फल जो नीचे से हरे रह जाते हैं; टहनियाँ ऊपर से सूखती हैं।",
            "steps": [
                "इसका कोई इलाज नहीं है। पहले कृषि अधिकारी या प्रयोगशाला से पुष्टि कराएँ – पोषक तत्वों की कमी भी ऐसी दिख सकती है।",
                "पुष्टि हुए रोगी पेड़ हटा दें ताकि रोग पूरे बाग में न फैले।",
                "रोग फैलाने वाले सिट्रस सिल्ला कीट को रोकें: नई कोंपलें आने पर नीम का तेल, या इमिडाक्लोप्रिड / थायामेथोक्साम जैसा कीटनाशक लेबल की मात्रा में छिड़कें।",
            ],
            "prevention": [
                "केवल प्रमाणित रोग-मुक्त नर्सरी के पौधे खरीदें।",
                "नई पत्तियों पर सिल्ला कीट की नियमित जाँच करें।",
                "रोगी पेड़ से कभी कलम (बडवुड) न लें।",
            ],
        },
    ),
    "Peach___Bacterial_spot": _entry(
        "bacteria",
        "medium",
        {
            "name": "Bacterial spot",
            "symptoms": "Small angular dark spots on leaves that drop out and leave 'shot holes'; leaves yellow and fall; sunken spots on fruit.",
            "steps": [
                "In dry weather, prune out twigs with cankers and destroy them.",
                "Spray a copper product at the label dose at leaf-fall and before bud-swell. Ask your agriculture officer before spraying copper on green leaves – it can burn peach leaves.",
                "Avoid heavy nitrogen fertiliser; it makes soft growth that is easily infected.",
            ],
            "prevention": [
                "Plant resistant varieties.",
                "Keep trees open by pruning so leaves dry fast.",
                "Use windbreaks – wind-blown rain and sand spread the disease.",
            ],
        },
        {
            "name": "जीवाणु धब्बा (बैक्टीरियल स्पॉट)",
            "symptoms": "पत्तियों पर छोटे कोणीय गहरे धब्बे जो झड़कर छेद ('शॉट होल') बना देते हैं; पत्तियाँ पीली होकर गिरती हैं; फलों पर धँसे हुए धब्बे।",
            "steps": [
                "सूखे मौसम में कैंकर (घाव) वाली टहनियाँ काटकर नष्ट करें।",
                "पत्ती गिरने के समय और कली फूलने से पहले तांबा-युक्त दवा लेबल की मात्रा में छिड़कें। हरी पत्तियों पर तांबा छिड़कने से पहले कृषि अधिकारी से पूछें – इससे आड़ू की पत्तियाँ जल सकती हैं।",
                "ज़्यादा नाइट्रोजन खाद न दें; इससे नरम बढ़वार होती है जिसमें रोग जल्दी लगता है।",
            ],
            "prevention": [
                "रोग-रोधी किस्में लगाएँ।",
                "छँटाई करके पेड़ खुला रखें ताकि पत्तियाँ जल्दी सूखें।",
                "वायु-रोधक (विंडब्रेक) लगाएँ – हवा के साथ बारिश और रेत से रोग फैलता है।",
            ],
        },
    ),
    "Pepper,_bell___Bacterial_spot": BACTERIAL_SPOT,
    "Potato___Early_blight": EARLY_BLIGHT,
    "Potato___Late_blight": LATE_BLIGHT,
    "Squash___Powdery_mildew": POWDERY_MILDEW,
    "Strawberry___Leaf_scorch": _entry(
        "fungus",
        "medium",
        {
            "name": "Leaf scorch",
            "symptoms": "Many small purple spots on leaves that merge; leaf edges turn brown and dry as if burnt.",
            "steps": [
                "Remove the old, spotted leaves and take them out of the bed.",
                "If the spots keep spreading, spray captan or a copper fungicide at the label dose.",
                "Water at the base in the morning so leaves dry during the day.",
            ],
            "prevention": [
                "Plant healthy runners with good spacing.",
                "After harvest, cut back old leaves and clean the bed.",
                "Replace old beds every 2–3 years and avoid too much nitrogen.",
            ],
        },
        {
            "name": "पत्ती झुलसन (लीफ स्कॉर्च)",
            "symptoms": "पत्तियों पर बहुत-से छोटे बैंगनी धब्बे जो आपस में मिल जाते हैं; पत्ती के किनारे भूरे होकर जले जैसे सूख जाते हैं।",
            "steps": [
                "पुरानी, धब्बेदार पत्तियाँ हटाकर क्यारी से बाहर ले जाएँ।",
                "धब्बे फैलते रहें तो कैप्टान या तांबा-युक्त फफूंदनाशक लेबल की मात्रा में छिड़कें।",
                "सुबह जड़ में पानी दें ताकि दिन में पत्तियाँ सूख जाएँ।",
            ],
            "prevention": [
                "स्वस्थ पौध (रनर) उचित दूरी पर लगाएँ।",
                "तुड़ाई के बाद पुरानी पत्तियाँ काटकर क्यारी साफ करें।",
                "हर 2–3 साल में पुरानी क्यारियाँ बदलें और ज़्यादा नाइट्रोजन से बचें।",
            ],
        },
    ),
    "Tomato___Bacterial_spot": BACTERIAL_SPOT,
    "Tomato___Early_blight": EARLY_BLIGHT,
    "Tomato___Late_blight": LATE_BLIGHT,
    "Tomato___Leaf_Mold": _entry(
        "fungus",
        "medium",
        {
            "name": "Leaf mold",
            "symptoms": "Pale yellow patches on top of the leaf with olive-green to grey velvety mould underneath; common in humid polyhouses.",
            "steps": [
                "Remove affected lower leaves.",
                "Lower the humidity: open vents, space the plants and avoid wetting leaves.",
                "Spray chlorothalonil, mancozeb or a copper fungicide at the label dose.",
            ],
            "prevention": [
                "Stake and prune plants for airflow.",
                "Water in the morning, at the base.",
                "Grow resistant varieties and clean the polyhouse between crops.",
            ],
        },
        {
            "name": "पत्ती फफूंद (लीफ मोल्ड)",
            "symptoms": "पत्ती के ऊपर हल्के पीले धब्बे और नीचे जैतूनी-हरी से धूसर मखमली फफूंद; नम पॉलीहाउस में आम।",
            "steps": [
                "प्रभावित निचली पत्तियाँ हटाएँ।",
                "नमी घटाएँ: हवादार रखें, पौधों में दूरी रखें और पत्तियाँ गीली न करें।",
                "क्लोरोथैलोनिल, मैन्कोज़ेब या तांबा-युक्त फफूंदनाशक लेबल की मात्रा में छिड़कें।",
            ],
            "prevention": [
                "हवा के बहाव के लिए पौधों को सहारा दें और छँटाई करें।",
                "सुबह, जड़ में पानी दें।",
                "रोग-रोधी किस्में उगाएँ और दो फसलों के बीच पॉलीहाउस साफ करें।",
            ],
        },
    ),
    "Tomato___Septoria_leaf_spot": _entry(
        "fungus",
        "medium",
        {
            "name": "Septoria leaf spot",
            "symptoms": "Many small round spots with grey-white centres and dark edges, first on the lower leaves; leaves yellow and drop.",
            "steps": [
                "Remove spotted lower leaves and destroy them.",
                "Spray chlorothalonil, mancozeb or a copper fungicide at the label dose; repeat every 7–10 days in wet weather.",
                "Mulch the soil so rain does not splash the disease onto leaves.",
            ],
            "prevention": [
                "Rotate away from tomato for 2 years.",
                "Stake plants and water at the base.",
                "Remove crop residue and nightshade weeds after harvest.",
            ],
        },
        {
            "name": "सेप्टोरिया पत्ती धब्बा",
            "symptoms": "बहुत-से छोटे गोल धब्बे जिनका बीच धूसर-सफेद और किनारा गहरा होता है, पहले निचली पत्तियों पर; पत्तियाँ पीली होकर गिरती हैं।",
            "steps": [
                "धब्बेदार निचली पत्तियाँ हटाकर नष्ट करें।",
                "क्लोरोथैलोनिल, मैन्कोज़ेब या तांबा-युक्त फफूंदनाशक लेबल की मात्रा में छिड़कें; बरसात में हर 7–10 दिन पर दोहराएँ।",
                "मिट्टी पर पलवार बिछाएँ ताकि बारिश के छींटों से रोग पत्तियों पर न पहुँचे।",
            ],
            "prevention": [
                "2 साल तक टमाटर से हटकर फसल-चक्र अपनाएँ।",
                "पौधों को सहारा दें और जड़ में पानी दें।",
                "कटाई के बाद फसल अवशेष और मकोय जैसे खरपतवार हटाएँ।",
            ],
        },
    ),
    "Tomato___Spider_mites Two-spotted_spider_mite": _entry(
        "pest",
        "medium",
        {
            "name": "Spider mites",
            "symptoms": "Tiny yellow or white specks on leaves and fine webbing under the leaf; leaves turn bronze and dry. Worse in hot, dry, dusty weather.",
            "steps": [
                "Look under the leaf with a lens – mites are tiny moving dots.",
                "Wash the underside of the leaves with a strong spray of water, then spray neem oil or insecticidal soap; repeat after 5–7 days.",
                "For a heavy attack use a miticide such as abamectin or spiromesifen at the label dose – ordinary insecticides do not kill mites and can make them worse.",
            ],
            "prevention": [
                "Keep plants well watered; thirsty plants get more mites.",
                "Avoid unnecessary insecticide sprays that kill the mites' natural enemies.",
                "Remove weeds and old crop plants around the field.",
            ],
        },
        {
            "name": "लाल मकड़ी (स्पाइडर माइट)",
            "symptoms": "पत्तियों पर बारीक पीले या सफेद बिंदु और पत्ती के नीचे महीन जाला; पत्तियाँ ताँबई होकर सूख जाती हैं। गर्म, सूखे, धूल भरे मौसम में ज़्यादा।",
            "steps": [
                "लेंस से पत्ती के नीचे देखें – माइट बहुत छोटे चलते हुए बिंदु जैसे दिखते हैं।",
                "पत्तियों की निचली सतह को पानी की तेज़ धार से धोएँ, फिर नीम का तेल या कीटनाशी साबुन छिड़कें; 5–7 दिन बाद दोहराएँ।",
                "ज़्यादा प्रकोप में एबामेक्टिन या स्पाइरोमेसिफेन जैसा मकड़ीनाशक लेबल की मात्रा में छिड़कें – साधारण कीटनाशक माइट को नहीं मारते और प्रकोप बढ़ा सकते हैं।",
            ],
            "prevention": [
                "पौधों को पर्याप्त पानी दें; पानी की कमी वाले पौधों में माइट ज़्यादा लगते हैं।",
                "बेवजह कीटनाशक न छिड़कें; इससे माइट के प्राकृतिक शत्रु मर जाते हैं।",
                "खेत के आसपास खरपतवार और पुरानी फसल के पौधे हटाएँ।",
            ],
        },
    ),
    "Tomato___Target_Spot": _entry(
        "fungus",
        "medium",
        {
            "name": "Target spot",
            "symptoms": "Brown spots with light centres and ring patterns on leaves; spots also appear on stems and fruit; lower leaves drop.",
            "steps": [
                "Remove affected lower leaves to open up the plant.",
                "Spray chlorothalonil, mancozeb or azoxystrobin at the label dose.",
                "Avoid wetting the leaves when watering.",
            ],
            "prevention": [
                "Give wide spacing and stake the plants.",
                "Remove crop residue after harvest.",
                "Rotate away from tomato and related crops.",
            ],
        },
        {
            "name": "टारगेट स्पॉट (लक्ष्य धब्बा)",
            "symptoms": "पत्तियों पर हल्के केंद्र वाले छल्लेदार भूरे धब्बे; तने और फलों पर भी धब्बे; निचली पत्तियाँ गिरती हैं।",
            "steps": [
                "प्रभावित निचली पत्तियाँ हटाकर पौधे को खुला करें।",
                "क्लोरोथैलोनिल, मैन्कोज़ेब या एज़ोक्सीस्ट्रोबिन लेबल की मात्रा में छिड़कें।",
                "सिंचाई करते समय पत्तियाँ गीली न करें।",
            ],
            "prevention": [
                "पौधों में ज़्यादा दूरी रखें और सहारा दें।",
                "कटाई के बाद फसल अवशेष हटाएँ।",
                "टमाटर और उससे मिलती-जुलती फसलों से हटकर फसल-चक्र अपनाएँ।",
            ],
        },
    ),
    "Tomato___Tomato_Yellow_Leaf_Curl_Virus": _entry(
        "virus",
        "high",
        {
            "name": "Yellow leaf curl virus",
            "symptoms": "New leaves are small, curl upward and turn yellow at the edges; plants are stunted and bushy; flowers drop and few fruits set.",
            "steps": [
                "There is no cure – sprays cannot heal an infected plant.",
                "Pull out infected plants early, bag them and destroy them so whiteflies cannot carry the virus onward.",
                "Control whiteflies: hang yellow sticky traps, spray neem oil, or use an insecticide such as imidacloprid or thiamethoxam at the label dose.",
            ],
            "prevention": [
                "Grow leaf-curl resistant or tolerant varieties.",
                "Raise seedlings under insect-proof net.",
                "Keep the field and its edges free of weeds, and do not plant next to an old infected crop.",
            ],
        },
        {
            "name": "पीला पर्ण कुंचन विषाणु (लीफ कर्ल)",
            "symptoms": "नई पत्तियाँ छोटी, ऊपर की ओर मुड़ी और किनारों से पीली; पौधे बौने और झाड़ीनुमा; फूल झड़ते हैं और फल कम लगते हैं।",
            "steps": [
                "इसका कोई इलाज नहीं – छिड़काव से रोगी पौधा ठीक नहीं होता।",
                "रोगी पौधे जल्दी उखाड़ें, थैले में भरकर नष्ट करें ताकि सफेद मक्खी विषाणु आगे न फैलाए।",
                "सफेद मक्खी रोकें: पीले चिपचिपे ट्रैप लगाएँ, नीम का तेल छिड़कें, या इमिडाक्लोप्रिड / थायामेथोक्साम जैसा कीटनाशक लेबल की मात्रा में छिड़कें।",
            ],
            "prevention": [
                "पर्ण कुंचन-रोधी या सहनशील किस्में उगाएँ।",
                "पौध कीट-रोधी जाली (नेट) के अंदर तैयार करें।",
                "खेत और मेड़ों को खरपतवार-मुक्त रखें और पुरानी रोगी फसल के पास रोपाई न करें।",
            ],
        },
    ),
    "Tomato___Tomato_mosaic_virus": _entry(
        "virus",
        "high",
        {
            "name": "Mosaic virus",
            "symptoms": "Light and dark green mottled (mosaic) pattern on leaves; leaves may be crinkled or narrow like a fern; plants are stunted.",
            "steps": [
                "There is no cure – remove infected plants and destroy them.",
                "After touching infected plants, wash hands with soap and clean tools (for example with a bleach solution); the virus spreads by touch.",
                "Work in the healthy rows first and the infected rows last.",
            ],
            "prevention": [
                "Use certified virus-free seed and resistant varieties.",
                "Do not handle tobacco (bidi, cigarette, khaini) while working with tomato plants.",
                "Clean stakes, trays and tools before the next crop.",
            ],
        },
        {
            "name": "मोज़ेक विषाणु",
            "symptoms": "पत्तियों पर हल्के और गहरे हरे रंग का चितकबरा (मोज़ेक) पैटर्न; पत्तियाँ सिकुड़ी या फर्न जैसी पतली हो सकती हैं; पौधे बौने रह जाते हैं।",
            "steps": [
                "इसका कोई इलाज नहीं – रोगी पौधे उखाड़कर नष्ट करें।",
                "रोगी पौधे छूने के बाद साबुन से हाथ धोएँ और औज़ार (जैसे ब्लीच के घोल से) साफ करें; यह विषाणु छूने से फैलता है।",
                "पहले स्वस्थ कतारों में काम करें, रोगी कतारों में सबसे बाद में।",
            ],
            "prevention": [
                "प्रमाणित विषाणु-मुक्त बीज और रोग-रोधी किस्में लें।",
                "टमाटर के पौधों में काम करते समय तंबाकू (बीड़ी, सिगरेट, खैनी) न छुएँ।",
                "अगली फसल से पहले डंडे, ट्रे और औज़ार साफ करें।",
            ],
        },
    ),
}

FALLBACK = _entry(
    "unknown",
    "medium",
    {
        "name": "Leaf disease",
        "symptoms": "The leaf shows signs of disease.",
        "steps": [
            "Remove badly affected leaves and keep them away from healthy plants.",
            "Show the plant to your local agriculture officer before spraying.",
        ],
        "prevention": [
            "Use clean tools, keep plants well spaced and avoid wetting the leaves.",
            "Rotate crops and check leaves regularly.",
        ],
    },
    {
        "name": "पत्ती का रोग",
        "symptoms": "पत्ती पर रोग के लक्षण दिख रहे हैं।",
        "steps": [
            "ज़्यादा प्रभावित पत्तियाँ हटाकर स्वस्थ पौधों से दूर रखें।",
            "छिड़काव से पहले पौधा अपने स्थानीय कृषि अधिकारी को दिखाएँ।",
        ],
        "prevention": [
            "साफ औज़ार इस्तेमाल करें, पौधों में दूरी रखें और पत्तियाँ गीली न करें।",
            "फसल-चक्र अपनाएँ और पत्तियों की नियमित जाँच करें।",
        ],
    },
)


for _crop_id, _crop_name in NEPALI_CROPS.items():
    CROPS[_crop_id]["ne"] = _crop_name


def _text(entry, class_name, language):
    """Text block for one language (Nepali lives in treatments_ne.py)."""
    if language != "ne":
        return entry[language]
    if is_healthy(class_name):
        return NEPALI_HEALTHY
    return NEPALI.get(class_name, NEPALI_FALLBACK)


def crop_id_of(class_name):
    """'Tomato___Early_blight' -> 'tomato' (None if the crop is unknown)."""
    prefix = class_name.partition("___")[0]
    return CROP_IDS.get(prefix)


def is_healthy(class_name):
    return "healthy" in class_name.lower()


# Diseases that cannot be cured once a plant has them: the advice is to remove plants and stop the spread.
NO_CURE = {
    "Grape___Esca_(Black_Measles)",
    "Orange___Haunglongbing_(Citrus_greening)",
    "Tomato___Tomato_Yellow_Leaf_Curl_Virus",
    "Tomato___Tomato_mosaic_virus",
}


def get_info(class_name):
    """Full bilingual record for one model class."""
    entry = HEALTHY if is_healthy(class_name) else DISEASES.get(class_name, FALLBACK)
    crop_id = crop_id_of(class_name)
    crop_names = CROPS.get(crop_id, {"en": class_name.partition("___")[0].replace("_", " "), "hi": ""})

    info = {}
    for language in LANGUAGES:
        text = _text(entry, class_name, language)
        crop_name = crop_names.get(language) or crop_names["en"]
        info[language] = {
            "crop": crop_name,
            "name": text["name"],
            "title": f"{crop_name} – {text['name']}",
            "symptoms": text["symptoms"],
            "steps": list(text["steps"]),
            "prevention": list(text["prevention"]),
        }

    return {
        "crop_id": crop_id,
        "type": entry["type"],
        "severity": entry["severity"],
        "curable": "none" if is_healthy(class_name) else ("no" if class_name in NO_CURE else "yes"),
        "info": info,
    }


def get_guidance(class_name):
    """Backwards-compatible plain-text English guidance."""
    english = get_info(class_name)["info"]["en"]
    return {
        "treatment": " ".join(english["steps"]),
        "prevention": " ".join(english["prevention"]),
    }
