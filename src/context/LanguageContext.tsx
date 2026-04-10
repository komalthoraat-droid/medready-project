import { createContext, useContext, useState, type ReactNode } from 'react';

type Language = 'en' | 'hi' | 'mr' | 'te' | 'ta';

interface LanguageContextType {
    lang: Language;
    setLang: (l: Language) => void;
    t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
    en: {
        "nav.overview": "Emergency Resources",
        "nav.tracker": "ER Tracker",
        "nav.bloodbank": "Blood Bank",
        "nav.estimator": "Cost Estimator",
        "btn.sos": "Emergency SOS",
        "bot.greeting": "Hi, I am MedReady AI. Are you looking for emergency guidance?",

        "dash.hero.title1": "Your Health.",
        "dash.hero.title2": "Smarter Decisions.",
        "dash.hero.sub": "Search symptoms, compare hospitals, estimate costs — all in one place.",
        "dash.search.placeholder": "e.g. chest pain while walking or best cancer hospital",
        "dash.search.btn": "Map Care",

        "dash.pill.chest": "Chest Pain",
        "dash.pill.knee": "Knee Replacement",
        "dash.pill.maternity": "Maternity Care",
        "dash.pill.eye": "Eye Surgery",

        "dash.er.title": "Emergency Resources",
        "dash.er.sub": "Real-time availability of critical equipment near you",
        "dash.er.filter.all": "All Hospitals",
        "dash.er.filter.serious": "Accepting Serious Patients",
        "dash.er.status.critical": "ACCEPTING CRITICAL",
        "dash.er.status.capacity": "AT CAPACITY",
        "dash.er.call": "Call",
        "dash.er.oxygen": "Oxygen Cylinders",
        "dash.er.validated": "Validated",
        "dash.er.vents": "Ventilators",
        "dash.er.available": "Available",
        "dash.er.blood": "Blood Group Availability",

        "est.title": "Comparative Cost Engine",
        "est.sub": "Generate accurate, location-based treatment estimates across multiple providers.",
        "est.form.title": "Patient Details",
        "est.form.query": "Symptom or Procedure",
        "est.form.query.placeholder": "e.g., Severe knee pain, requires replacement...",
        "est.form.loc": "Location",
        "est.form.loc.placeholder": "City or PIN",
        "est.form.age": "Age",
        "est.form.gender": "Gender",
        "est.form.gender.any": "Any",
        "est.form.gender.m": "Male",
        "est.form.gender.f": "Female",
        "est.form.budget": "Budget Max (₹)",
        "est.form.comorb": "Known Comorbidities",
        "est.form.comorb.placeholder": "e.g., Diabetes, Hypertension",
        "est.form.btn": "Calculate Market Estimates",

        "est.res.wait.title": "Awaiting Patient Data",
        "est.res.wait.sub": "Enter your clinical and financial profile to unlock hospital-specific cost breakdowns dynamically adjusted for risk.",
        "est.res.avg": "Estimated Averages",
        "est.card.conf": "CONFIDENCE",
        "est.card.str": "Strengths",
        "est.card.range": "Est. Cost Range",
        "est.card.sur": "Surgeon/Proc",
        "est.card.room": "Room",
        "est.card.diag": "Diagnostics",
        "est.card.cont": "Contingency",
        "est.card.lowrisk": "Low Risk",
        "est.card.notes": "Clinical & Financial Notes:"
    },
    hi: {
        "nav.overview": "आपातकालीन संसाधन",
        "nav.bloodbank": "ब्लड बैंक",
        "nav.estimator": "खर्च अनुमानक",
        "btn.sos": "आपातकालीन SOS",
        "bot.greeting": "नमस्ते, मैं मेडरैडी एआई हूं। क्या आपको आपातकालीन मार्गदर्शन चाहिए?",

        "dash.hero.title1": "आपका स्वास्थ्य।",
        "dash.hero.title2": "समझदार निर्णय।",
        "dash.hero.sub": "लक्षणों को खोजें, अस्पतालों की तुलना करें, खर्च का अनुमान लगाएं — सब एक ही जगह पर।",
        "dash.search.placeholder": "उदा: चलते समय सीने में दर्द या सर्वश्रेष्ठ कैंसर अस्पताल",
        "dash.search.btn": "मैप केयर",

        "dash.pill.chest": "सीने में दर्द",
        "dash.pill.knee": "घुटने का रिप्लेसमेंट",
        "dash.pill.maternity": "मातृत्व देखभाल",
        "dash.pill.eye": "नेत्र शल्य चिकित्सा",

        "dash.er.title": "आपातकालीन संसाधन",
        "dash.er.sub": "आपके पास महत्वपूर्ण उपकरणों की रीयल-टाइम उपलब्धता",
        "dash.er.filter.all": "सभी अस्पताल",
        "dash.er.filter.serious": "गंभीर मरीजों को स्वीकार कर रहे",
        "dash.er.status.critical": "गंभीर रोगी स्वीकार्य",
        "dash.er.status.capacity": "क्षमता पूर्ण",
        "dash.er.call": "कॉल करें",
        "dash.er.oxygen": "ऑक्सीजन सिलेंडर",
        "dash.er.validated": "सत्यापित",
        "dash.er.vents": "वेंटिलेटर",
        "dash.er.available": "उपलब्ध",
        "dash.er.blood": "रक्त समूह उपलब्धता",

        "est.title": "तुलनात्मक खर्च इंजन",
        "est.sub": "विभिन्न प्रदाताओं में सटीक, स्थान-आधारित उपचार अनुमान उत्पन्न करें।",
        "est.form.title": "मरीज का विवरण",
        "est.form.query": "लक्षण या प्रक्रिया",
        "est.form.query.placeholder": "उदा., घुटने में गंभीर दर्द, रिप्लेसमेंट की आवश्यकता...",
        "est.form.loc": "स्थान",
        "est.form.loc.placeholder": "शहर या पिन",
        "est.form.age": "आयु",
        "est.form.gender": "लिंग",
        "est.form.gender.any": "कोई भी",
        "est.form.gender.m": "पुरुष",
        "est.form.gender.f": "महिला",
        "est.form.budget": "अधिकतम बजट (₹)",
        "est.form.comorb": "ज्ञात सह-रुग्णताएं (कोमोर्बिडिटीज़)",
        "est.form.comorb.placeholder": "उदा., मधुमेह, उच्च रक्तचाप",
        "est.form.btn": "बाजार के अनुमानों की गणना करें",

        "est.res.wait.title": "मरीज के डेटा की प्रतीक्षा है",
        "est.res.wait.sub": "जोखिम के लिए गतिशील रूप से समायोजित अस्पताल-विशिष्ट लागत ब्रेकडाउन को अनलॉक करने के लिए अपना क्लिनिकल और वित्तीय प्रोफाइल दर्ज करें।",
        "est.res.avg": "अनुमानित औसत",
        "est.card.conf": "आत्मविश्वास",
        "est.card.str": "विशेषज्ञता",
        "est.card.range": "अनुमानित खर्च सीमा",
        "est.card.sur": "सर्जन/प्रक्रिया",
        "est.card.room": "कमरा",
        "est.card.diag": "डायग्नोस्टिक्स",
        "est.card.cont": "आकस्मिकता",
        "est.card.lowrisk": "कम जोखिम",
        "est.card.notes": "क्लिनिकल और वित्तीय नोट्स:"
    },
    mr: {
        "nav.overview": "अत्यावश्यक संसाधने",
        "nav.bloodbank": "रक्तपेढी",
        "nav.estimator": "खर्च अंदाज",
        "btn.sos": "तातडीची मदत (SOS)",
        "bot.greeting": "नमस्कार, मी मेडरैडी एआय. तुम्हाला तातडीचे मार्गदर्शन हवे आहे का?",

        "dash.hero.title1": "तुमचे आरोग्य.",
        "dash.hero.title2": "हुशार निर्णय.",
        "dash.hero.sub": "लक्षणे शोधा, रुग्णालयांची तुलना करा, खर्चाचा अंदाज घ्या — सर्व एकाच ठिकाणी.",
        "dash.search.placeholder": "उदा. चालताना छातीत दुखणे किंवा सर्वोत्तम कर्करोग रुग्णालय",
        "dash.search.btn": "मैप केअर",

        "dash.pill.chest": "छातीत दुखणे",
        "dash.pill.knee": "गुडघा बदलणे",
        "dash.pill.maternity": "मातृत्व काळजी",
        "dash.pill.eye": "डोळ्यांची शस्त्रक्रिया",

        "dash.er.title": "अत्यावश्यक संसाधने",
        "dash.er.sub": "तुमच्या जवळील महत्त्वपूर्ण उपकरणांची रिअल-टाइम उपलब्धता",
        "dash.er.filter.all": "सर्व रुग्णालये",
        "dash.er.filter.serious": "गंभीर रुग्णांना स्वीकारत आहे",
        "dash.er.status.critical": "गंभीर रुग्ण स्वीकार्य",
        "dash.er.status.capacity": "क्षमता पूर्ण",
        "dash.er.call": "कॉल करा",
        "dash.er.oxygen": "ऑक्सिजन सिलेंडर",
        "dash.er.validated": "प्रमाणित",
        "dash.er.vents": "व्हेंटिलेटर",
        "dash.er.available": "उपलब्ध",
        "dash.er.blood": "रक्तगट उपलब्धता",

        "est.title": "तुलनात्मक खर्च इंजिन",
        "est.sub": "अनेक प्रदात्यांमध्ये अचूक, स्थान-आधारित उपचार अंदाज व्युत्पन्न करा.",
        "est.form.title": "रुग्णाचा तपशील",
        "est.form.query": "लक्षणे किंवा प्रक्रिया",
        "est.form.query.placeholder": "उदा., गुडघ्यात तीव्र वेदना...",
        "est.form.loc": "स्थान",
        "est.form.loc.placeholder": "शहर किंवा पिन",
        "est.form.age": "वय",
        "est.form.gender": "लिंग",
        "est.form.gender.any": "कोणतेही",
        "est.form.gender.m": "पुरुष",
        "est.form.gender.f": "स्त्री",
        "est.form.budget": "कमाल बजेट (₹)",
        "est.form.comorb": "ज्ञात सह-आजार",
        "est.form.comorb.placeholder": "उदा., मधुमेह, उच्च रक्तदाब",
        "est.form.btn": "बाजारातील अंदाजांची गणना करा",

        "est.res.wait.title": "रुग्णाच्या डेटाची प्रतीक्षा आहे",
        "est.res.wait.sub": "रुग्णालयानुसार खर्चाचे तपशील अनलॉक करण्यासाठी तुमचे वैद्यकीय आणि आर्थिक प्रोफाइल प्रविष्ट करा.",
        "est.res.avg": "अंदाजित सरासरी",
        "est.card.conf": "आत्मविश्वास",
        "est.card.str": "वैशिष्ट्ये",
        "est.card.range": "अंदाजित खर्च श्रेणी",
        "est.card.sur": "सर्जन/प्रक्रिया",
        "est.card.room": "खोली",
        "est.card.diag": "डायग्नोस्टिक्स",
        "est.card.cont": "आकस्मिकता",
        "est.card.lowrisk": "कमी धोका",
        "est.card.notes": "क्लिनिकल आणि आर्थिक नोट्स:"
    },
    te: {
        "nav.overview": "అత్యవసర వనరులు",
        "nav.bloodbank": "బ్లడ్ బ్యాంక్",
        "nav.estimator": "ఖర్చు అంచనా వేసేది",
        "btn.sos": "అత్యవసర SOS",
        "bot.greeting": "నమస్తే, నేను మెడ్‌రెడీ AI. మీకు అత్యవసర మార్గదర్శకత్వం కావాలా?",

        "dash.hero.title1": "మీ ఆరోగ్యం.",
        "dash.hero.title2": "స్మార్ట్ నిర్ణయాలు.",
        "dash.hero.sub": "లక్షణాలను శోధించండి, ఆసుపత్రులను సరిపోల్చండి, ఖర్చులను అంచనా వేయండి — అన్నీ ఒకే చోట.",
        "dash.search.placeholder": "ఉదా. ఛాతీ నొప్పి లేదా ఉత్తమ క్యాన్సర్ ఆసుపత్రి",
        "dash.search.btn": "మ్యాప్ కేర్",

        "dash.pill.chest": "ఛాతీ నొప్పి",
        "dash.pill.knee": "మోకాలి మార్పిడి",
        "dash.pill.maternity": "ప్రసూతి సంరక్షణ",
        "dash.pill.eye": "కంటి శస్త్రచికిత్స",

        "dash.er.title": "అత్యవసర వనరులు",
        "dash.er.sub": "మీకు సమీపంలోని క్లిష్టమైన పరికరాల రియల్-టైమ్ లభ్యత",
        "dash.er.filter.all": "అన్ని ఆసుపత్రులు",
        "dash.er.filter.serious": "క్లిష్టమైన రోగులకు అనుమతి",
        "dash.er.status.critical": "అత్యవసర రోగులకు అనుమతి",
        "dash.er.status.capacity": "సామర్థ్యం నిండింది",
        "dash.er.call": "కాల్ చేయండి",
        "dash.er.oxygen": "ఆక్సిజన్ సిలిండర్లు",
        "dash.er.validated": "ధృవీకరించబడింది",
        "dash.er.vents": "వెంటిలేటర్లు",
        "dash.er.available": "అందుబాటులో ఉన్నాయి",
        "dash.er.blood": "బ్లడ్ గ్రూప్ లభ్యత",

        "est.title": "తులనాత్మక వ్యయ ఇంజిన్",
        "est.sub": "అనేక ప్రొవైడర్లలో ఖచ్చితమైన చికిత్స అంచనాలను రూపొందించండి.",
        "est.form.title": "రోగి వివరాలు",
        "est.form.query": "లక్షణాలు లేదా విధానం",
        "est.form.query.placeholder": "ఉదా., తీవ్రమైన మోకాలి నొప్పి...",
        "est.form.loc": "స్థానం",
        "est.form.loc.placeholder": "నగరం లేదా PIN",
        "est.form.age": "వయస్సు",
        "est.form.gender": "లింగం",
        "est.form.gender.any": "ఏదైనా",
        "est.form.gender.m": "పురుషుడు",
        "est.form.gender.f": "స్త్రీ",
        "est.form.budget": "గరిష్ట బడ్జెట్ (₹)",
        "est.form.comorb": "తెలిసిన కోమోర్బిడిటీలు",
        "est.form.comorb.placeholder": "ఉదా., డయాబెటిస్, రక్తపోటు",
        "est.form.btn": "మార్కెట్ అంచనాలను లెక్కించండి",

        "est.res.wait.title": "రోగి డేటా కోసం వేచి ఉంది",
        "est.res.wait.sub": "ఆసుపత్రి-నిర్దిష్ట వ్యయ విచ్ఛిన్నతలను అన్‌లాక్ చేయడానికి మీ క్లినికల్ ప్రొఫైల్‌ను నమోదు చేయండి.",
        "est.res.avg": "అంచనా సగటులు",
        "est.card.conf": "బలమైన విశ్వాసం",
        "est.card.str": "బలాలు",
        "est.card.range": "అంచనా ఖర్చు పరిధి",
        "est.card.sur": "సర్జన్/విధానం",
        "est.card.room": "గది",
        "est.card.diag": "డయాగ్నోస్టిక్స్",
        "est.card.cont": "ఆకస్మికత",
        "est.card.lowrisk": "తక్కువ ప్రమాదం",
        "est.card.notes": "క్లినికల్ & ఫైనాన్షియల్ నోట్స్:"
    },
    ta: {
        "nav.overview": "அவசரகால வளங்கள்",
        "nav.bloodbank": "இரத்த வங்கி",
        "nav.estimator": "செலவு மதிப்பீட்டாளர்",
        "btn.sos": "அவசர SOS",
        "bot.greeting": "வணக்கம், நான் MedReady AI. அவசர வழிகாட்டுதல் வேண்டுமா?",

        "dash.hero.title1": "உங்கள் ஆரோக்கியம்.",
        "dash.hero.title2": "சிறந்த முடிவுகள்.",
        "dash.hero.sub": "அறிகுறிகளைத் தேடுங்கள், மருத்துவமனைகளை ஒப்பிடுங்கள், செலவுகளை மதிப்பிடுங்கள் — அனைத்தும் ஒரே இடத்தில்.",
        "dash.search.placeholder": "உதா. நெஞ்சு வலி அல்லது சிறந்த புற்றுநோய் மருத்துவமனை",
        "dash.search.btn": "மேப் கேர்",

        "dash.pill.chest": "நெஞ்சு வலி",
        "dash.pill.knee": "முழங்கால் மாற்று அறிவு",
        "dash.pill.maternity": "மகப்பேறு பராமரிப்பு",
        "dash.pill.eye": "கண் அறுவை சிகிச்சை",

        "dash.er.title": "அவசரகால வளங்கள்",
        "dash.er.sub": "உங்களுக்கு அருகிலுள்ள உபகரணங்கள்",
        "dash.er.filter.all": "அனைத்து மருத்துவமனைகளும்",
        "dash.er.filter.serious": "கடுமையான நோயாளிகள்",
        "dash.er.status.critical": "முக்கியமானவை ஏற்கப்படுகின்றன",
        "dash.er.status.capacity": "முழுமையான கொள்ளளவு",
        "dash.er.call": "அழைப்பு",
        "dash.er.oxygen": "ஆக்ஸிஜன் சிலிண்டர்கள்",
        "dash.er.validated": "சரிபார்க்கப்பட்டது",
        "dash.er.vents": "வென்டிலேட்டர்கள்",
        "dash.er.available": "உள்ளன",
        "dash.er.blood": "இரத்தக் குழு",

        "est.title": "ஒப்பீட்டு செலவு இயந்திரம்",
        "est.sub": "பல வழங்குநர்கள் முழுவதும் துல்லியமான ചികിത്സ மதிப்பீடுகளை உருவாக்குங்கள்.",
        "est.form.title": "நோயாளி விவரங்கள்",
        "est.form.query": "அறிகுறி அல்லது செயல்முறை",
        "est.form.query.placeholder": "உதா., கடுமையான முழங்கால் வலி...",
        "est.form.loc": "இடம்",
        "est.form.loc.placeholder": "நகரம் அல்லது PIN",
        "est.form.age": "வயது",
        "est.form.gender": "பாலினம்",
        "est.form.gender.any": "எந்த",
        "est.form.gender.m": "ஆண்",
        "est.form.gender.f": "பெண்",
        "est.form.budget": "அதிகபட்ச பட்ஜெட் (₹)",
        "est.form.comorb": "தொடர்புடைய நோய்கள்",
        "est.form.comorb.placeholder": "உதா., நீரிழிவு, உயர் இரத்த அழுத்தம்",
        "est.form.btn": "சந்தை மதிப்பீடுகளைக் கணக்கிடுங்கள்",

        "est.res.wait.title": "நோயாளி தரவு எதிர்பார்க்கப்படுகிறது",
        "est.res.wait.sub": "பகுப்பாய்வுகளைத் திறக்க உங்கள் மருத்துவ சுயவிவரத்தை உள்ளிடவும்.",
        "est.res.avg": "மதிப்பிடப்பட்ட சராசரிகள்",
        "est.card.conf": "நம்பிக்கை",
        "est.card.str": "பலங்கள்",
        "est.card.range": "மதிப்பிடப்பட்ட செலவு",
        "est.card.sur": "அறுவை சிகிச்சை",
        "est.card.room": "அறை",
        "est.card.diag": "கண்டறிதல்",
        "est.card.cont": "தற்செயல்",
        "est.card.lowrisk": "குறைந்த ஆபத்து",
        "est.card.notes": "மருத்துவ மற்றும் நிதி குறிப்புகள்:"
    }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
    const [lang, setLang] = useState<Language>('en');

    const t = (key: string) => {
        return translations[lang]?.[key] || translations['en'][key] || key;
    };

    return (
        <LanguageContext.Provider value={{ lang, setLang, t }}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => {
    const context = useContext(LanguageContext);
    if (!context) throw new Error("useLanguage must be used within LanguageProvider");
    return context;
};
