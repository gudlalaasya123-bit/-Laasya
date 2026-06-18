import React from 'react';
import { Sprout, ArrowRight, Truck, ShoppingBasket, Activity } from 'lucide-react';
import { Role } from '../types';

interface OnboardingProps {
  onSelectRole: (role: Role) => void;
  language: string;
}

export default function OnboardingView({ onSelectRole, language }: OnboardingProps) {
  
  const h = {
    title: {
      English: "ScrapToPage.com",
      हिंदी: "स्क्रैप-टू-पेज.कॉम",
      తెలుగు: "స్క్రాప్‌టుపేజ్.కామ్",
      தமிழ்: "ஸ்கிராப்டூபேஜ்.காம்",
      ಕನ್ನಡ: "ಸ್ಕ್ರ್ಯಾಪ್-ಟು-ಪೇಜ್.ಕಾಮ್",
      मराठी: "स्क्रॅप-टू-पेज.कॉम",
      বাংলা: "স্ক্র্যাপ-টু-পেজ.কম",
      മലയാളം: "സ്ക്രാപ്പ്-ടു-പേജ്.കോം"
    },
    subtitle: {
      English: "Turning Crop Residue & E-Waste into Circular Paper",
      हिंदी: "फसल अवशेष और ई-कचरे को मूल्यवान पन्नों में बदलना",
      తెలుగు: "వ్యవసాయ అవశేషాలు మరియు ఈ-వ్యర్థాలను కాగితాలుగా మార్చడం",
      தமிழ்: "விவசாயக் கூழ் மற்றும் மின்-கழிவுகளைப் பயனுள்ள காகிதங்களாக மாற்றுதல்",
      ಕನ್ನಡ: "ಕೃಷಿ ತ್ಯಾಜ್ಯ ಮತ್ತು ಇ-ಕಸವನ್ನು ಉಪಯುಕ್ತ ಕಾಗದವಾಗಿ ಪರಿವರ್ತಿಸುವುದು",
      मराठी: "पिकांचे अवशेष आणि ई-कचरा कागदात बदलणे",
      বাংলা: "ফসলের অবশিষ্টাংশ ও ই-বর্জ্যকে কাগজে রূপান্তর করা",
      മലയാളം: "കാർഷികാവശിഷ്ടങ്ങളും ഇ-മാലിന്യങ്ങളും പേപ്പറാക്കി മാറ്റുന്നു"
    },
    farmerTitle: {
      English: "I am a Farmer/Vendor",
      हिंदी: "मैं किसान/विक्रेता हूँ",
      తెలుగు: "నేను ఒక రైతు / విక్రేతను",
      தமிழ்: "நான் ஒரு விவசாயி/விற்பனையாளர்",
      ಕನ್ನಡ: "ನಾನು ರೈತ/ಮಾರಾಟಗಾರ",
      मराठी: "मी एक शेतकरी / विक्रेता आहे",
      বাংলা: "আমি একজন কৃষক/বিক্রেতা",
      മലയാളം: "ഞാൻ ഒരു കർഷകൻ/വ്യാപാരിയാണ്"
    },
    farmerDesc: {
      English: "List raw crop stubble, sugarcane bagasse, temple flower waste, or e-waste (chargers, cables, old devices) to earn cash rewards while cleaning up.",
      हिंदी: "फसल के ठूंठ, गन्ने की खोई या मंदिर के गेंदे के फूल का कचरा सूचीबद्ध करें और स्वच्छता के साथ कमाई करें।",
      తెలుగు: "మీ పంట వ్యర్థాలు, చెరకు పిప్పి మరియు గుడి పువ్వుల వ్యర్థాలను ఇక్కడ నమోదు చేసి ఆదాయం పొందండి.",
      தமிழ்: "விவசாயக் கழிவுகள், கரும்புச் சக்கை, மற்றும் பூக்கோவில் பூக்கழிவுகளைப் பட்டியலிட்டு வருமானம் ஈடுங்கள்.",
      ಕನ್ನಡ: "ನಿಮ್ಮ ಸ್ಥಳವನ್ನು ಸ್ವಚ್ಛಗೊಳಿಸುವಾಗ ಹೆಚ್ಚಿನ ಆದಾಯವನ್ನು ಗಳಿಸಲು ಕೃಷಿ ಕಸ, ಕಬ್ಬಿನ ಸಿಪ್ಪೆ ಅಥವಾ ದೇವಸ್ಥಾನದ ಹೂವಿನ ತ್ಯಾಜ್ಯವನ್ನು ಇಲ್ಲಿ ಪಟ್ಟಿ ಮಾಡಿ.",
      मराठी: "तुमची जागा स्वच्छ करताना शेतीचा कचरा, उसाची चिपाडे किंवा मंदिरातील फुलांचा कचरा नोंदवून उत्तम मोबदला मिळवा.",
      বাংলা: "আপনার চারপাশ পরিষ্কার রাখার সাথে সাথে ভালো আয়ের জন্য ফসলের খড়, আখের ছিবড়ে বা মন্দিরের ঝরা ফুলের বর্জ্য এখানে তালিকাভুক্ত করুন।",
      മലയാളം: "കൃഷിയിടങ്ങൾ വൃത്തിയാക്കുന്നതിനൊപ്പം വരുമാനം നേടാനായി വൈക്കോൽ, കരിമ്പിൻ ചണ്ടി, പൂജ കഴിഞ്ഞ പൂക്കൾ എന്നിവ ലിസ്റ്റ് ചെയ്യുക."
    },
    collectorTitle: {
      English: "I am a Collector",
      हिंदी: "मैं संग्राहक (कलेक्टर) हूँ",
      తెలుగు: "నేను సేకరించే వ్యక్తిని",
      தமிழ்: "நான் ஒரு சேகரிப்பாளர்",
      ಕನ್ನಡ: "ನಾನು ಸಂಗ್ರಹಕಾರ",
      मराठी: "मी संग्राहक आहे",
      বাংলা: "আমি একজন সংগ্রাহক",
      മലയാളം: "ഞാൻ ഒരു കളക്ടറാണ്"
    },
    collectorDesc: {
      English: "Pickup crop waste packages or secured tech-scrap bins from local farmers, florists, or homes and route them to eco pulping hubs.",
      हिंदी: "आस-पास के कृषि ब्लॉकों या फूलों के विक्रेताओं से कचरा उठाएं और पल्पिंग इकाइयों तक पहुंचाएं। प्रति ट्रिप कमाएं।",
      తెలుగు: "సమీపంలోని పొలాలు లేదా పూల వీధుల నుండి వ్యర్థాలను సేకరించి పల్పింగ్ కేంద్రాలకు చేర్చండి. ప్రతి ప్రయాణానికి సంపాదించండి.",
      தமிழ்: "அருகிலுள்ள பண்ணைகள் மற்றும் பூக்கடைகளில் இருந்து கழிவுகளைச் சேகரித்து கூழ் அரவை ஆலைகளில் சேர்க்கவும். வருமானம் பெறுங்கள்.",
      ಕನ್ನಡ: "ಹತ್ತಿರದ ಕೃಷಿ ಪ್ರದೇಶಗಳಿಂದ ಅಥವಾ ಹೂವಿನ ಮಾರಾಟಗಾರರಿಂದ ತ್ಯಾಜ್ಯವನ್ನು ಸಂಗ್ರಹಿಸಿ ಪಲ್ಪಿಂಗ್ ಘಟಕಗಳಿಗೆ ತಲುಪಿಸಿ ಪ್ರತಿ ಟ್ರಿಪ್‌ಗೆ ಸಂಪಾದಿಸಿ.",
      मराठी: "जवळपासच्या शेती क्षेत्रांमधून किंवा फूल विक्रेत्यांकडून कचरा गोळा करा आणि पल्पिंग युनिट्समध्ये पोहोचवा. प्रति ट्रिप कमवा.",
      বাংলা: "কাছাকাছি ফসলের খেত বা ফুলের বিক্রেতাদের থেকে বর্জ্য সংগ্রহ করে পাল্পিং ইউনিটে পৌঁছে দিন। প্রতি ট্রিপে আয় করুন।",
      മലയാളം: "സമീപത്തെ കൃഷിയിടങ്ങളിൽ നിന്നോ പൂക്കടകളിൽ നിന്നോ മാലിന്യങ്ങൾ ശേഖരിച്ച് പൾപ്പിംഗ് യൂണിറ്റുകളിൽ എത്തിക്കുക. ഓരോ യാത്രയ്ക്കും വരുമാനം നേടുക."
    },
    buyerTitle: {
      English: "I am a Buyer",
      हिंदी: "मैं एक खरीदार हूँ",
      తెలుగు: "నేను కొనుగోలుదారుని",
      தமிழ்: "நான் ஒரு வாங்குபவர்",
      ಕನ್ನಡ: "ನಾನು ಖರೀದಿದಾರ",
      मराठी: "मी खरेदीदार आहे",
      বাংলা: "আমি একজন ক্রেতা",
      മലയാളം: "ഞാൻ ഒരു വാങ്ങൽക്കാരനാണ്"
    },
    buyerDesc: {
      English: "Purchase 100% tree-free artisan journals, plantable seed cards, organic packaging, and silicon-trace modular desktop items.",
      हिंदी: "अपने स्कूल या उद्यम के लिए 100% पेड़-मुक्त हस्तनिर्मित डायरी, बीज-युक्त कार्ड और जैविक पैकेजिंग खरीदें।",
      తెలుగు: "మీ పాఠశాల లేదా కార్యాలయాల కోసం 100% కాగితం రహిత పర్యావరణ డైరీలు, నాటగలిగే విత్తన కార్డులను కొనుగోలు చేయండి.",
      தமிழ்: "உங்கள் கல்வி நிறுவனங்களுக்கு 100% மரம் இல்லாத காகித டைரிகள், விதை அட்டைகள் மற்றும் சுற்றுச்சூழல் உறைகளை வாங்குங்கள்.",
      ಕನ್ನಡ: "ನಿಮ್ಮ ಶಾಲೆ ಅಥವಾ ಸಂಸ್ಥೆಗಾಗಿ ಶೇಕಡಾ ನೂರರಷ್ಟು ಮರ-ರಹಿತ ಕರಕುಶಲ ಜರ್ನಲ್‌ಗಳು, ಬಿತ್ತಬಹುದಾದ ಬೀಜ ಕಾರ್ಡ್‌ಗಳು ಮತ್ತು ಸಾವಯವ ಪ್ಯಾಕೇಜಿಂಗ್ ಅನ್ನು ಖರೀದಿಸಿ.",
      मराठी: "तुमच्या शाळेसाठी किंवा उद्योगासाठी १००% झाडे-विरहित हस्तनिर्मित डायऱ्या, लावण्यायोग्य बियांची कार्डे आणि सेंद्रिय पॅकेजिंग खरेदी करा.",
      বাংলা: "আপনার স্কুল বা ব্যবসার জন্য ১০০% গাছ-মুক্ত হস্তনির্মিত ডায়েরি, রোপণযোগ্য বীজ কার্ড এবং পরিবেশ-বান্ধব প্যাকেজিং কিনুন।",
      മലയാളം: "നിങ്ങളുടെ സ്കൂളുകൾക്കോ ഓഫീസുകൾക്കോ വേണ്ടി നൂറു ശതമാനം മരരഹിതമായ ഡയറികൾ, ചെടിയായി വളരുന്ന വിത്ത് കാർഡുകൾ, ഓർഗാനിക് പാക്കേജിങ് എന്ന വാങ്ങുക."
    },
    scienceTitle: {
      English: "Science IoT Lab",
      हिंदी: "विज्ञान और IoT लैब",
      తెలుగు: "సైన్స్ IoT లాబ్",
      தமிழ்: "தொழில்நுட்ப மற்றும் அறிவியல் ஆய்வகம்",
      ಕನ್ನಡ: "ವಿಜ್ಞಾನ ಮತ್ತು ಐಓಟಿ ಲ್ಯಾಬ್",
      मराठी: "विज्ञान आणि आयओटी लॅब",
      বাংলা: "বিজ্ঞান ও আইওটি ল্যাব",
      മലയാളം: "സയൻസ് & ഐഒടി ലാബ്"
    },
    scienceDesc: {
      English: "National Science Competition. Monitor active sensor telemetry, gas emissions, decay rates, and metallurgical scrap separations.",
      हिंदी: "राष्ट्रीय विज्ञान प्रतियोगिता विशेष। सक्रिय सेंसर मापन, जैव-गैस उत्सर्जन और पर्यावरण कार्बन प्रभाव की लाइव निगरानी करें।",
      తెలుగు: "జాతీయ సైన్స్ పోటీ ప్రత్యేకం. ఇక్కడ ప్రత్యక్ష ఐఓటీ సెన్సార్ డేటా, బయో-గ్యాస్ స్థాయిలు మరియు పర్యావరణ ప్రభావాలను పరిశీలించండి.",
      தமிழ்: "அறிவியல் போட்டிச் சிறப்பு. நேரடி சென்சார் அளவீடுகள், உயிர் வாயு வெளியேற்றம் மற்றும் கரிம மட்கும் அறிவியல் தரவுகளைக் காணுங்கள்.",
      ಕನ್ನಡ: "ರಾಷ್ಟ್ರೀಯ ವಿಜ್ಞಾನ ಸ್ಪರ್ಧೆಯ ವಿಶೇಷ. ಸಕ್ರಿಯ ಸೆನ್ಸಾರ್ ಟೆಲಿಮೆಟ್ರಿ, ಜೈವಿಕ ಅನಿಲ ಸೂಸುವಿಕೆ, ಕೊಳೆಯುವ ನಿಯತಾಂಕಗಳು ಮತ್ತು ಕಾರ್ಬನ್ ಪ್ರಭಾವವನ್ನು ಪರಿಶೀಲಿಸಿ.",
      मराठी: "राष्ट्रीय विज्ञान स्पर्धा विशेष. सक्रिय सेन्सर टेलिमेट्री, बायोगॅस उत्सर्जन, कुजण्याचे निकष आणि कार्बन प्रभाव तपासा.",
      বাংলা: "জাতীয় বিজ্ঞান প্রতিযোগিতা বিশেষ। সক্রিয় সেন্সর পরিমাপ, বায়োগ্যাস নির্গমন, পচন প্রক্রিয়া এবং পরিবেশগত কার্বন প্রভাব লাইভ পর্যবেক্ষণ করুন।",
      മലയാളം: "ദേശീയ ശാസ്ത്ര മത്സര പ്രത്യേക പതിപ്പ്. സജീവ സെൻസർ ടെലിമെട്രി, ബയോ ഗ്യാസ് പുറന്തള്ളൽ, ജൈവ വിഘടന തോത്, കാർബൺ ആഘാതം എന്നിവ തത്സമയം നിരീക്ഷിക്കുക."
    },
    bannerTag: {
      English: "Prevent stubble burning, flower waste dumps, and toxic e-waste leaching. Join India's smartest decentralized bio & tech-scrap circular net.",
      हिंदी: "फसल ठूंठ जलाने को रोकें और फूल एवं कृषि कचरे को 100% पल्प रीसायकल द्वारा पर्यावरण-अनुकूल पन्नों में बदलें।",
      తెలుగు: "పంట అవశేషాల దహనాన్ని మరియు పూల చెత్త కుప్పలను నివారించండి. భారతదేశపు అత్యంత తెలివైన వికేంద్రీకృత బయో-సెల్యులోజ్ సేకరణ నెట్‌వర్క్‌లో చేరండి.",
      தமிழ்: "விவசாயக் கழிவுகள் எரிப்பதைத் தவிர்த்து, நகர்ப்புறப் பூக்கள் குப்பைகளைக் குறையுங்கள். இந்தியாவின் அதிநவீனப் பரவலாக்கப்பட்ட உயிர்மக் கூழ் சேகரிப்பு வலையமைப்பில் இணையுங்கள்.",
      ಕನ್ನಡ: "ಬೆಳೆ ತ್ಯಾಜ್ಯ ಸುಡುವುದನ್ನು ಮತ್ತು ನಗರ ಪ್ರದೇಶದ ಹೂವಿನ ಕಸದ ರಾಶಿಯನ್ನು ತಡೆಗಟ್ಟಿ. ಭಾರತದ ಅತ್ಯಂತ ಸ್ಮಾರ್ಟ್ ವಿಕೇಂದ್ರೀಕೃತ ಬಯೋ-ಸೆಲ್ಯುಲೋಸ್ ಸಂಗ್ರಹಣಾ ಜಾಲಕ್ಕೆ ಸೇರಿಕೊಳ್ಳಿ.",
      मराठी: "पिकांचे अवशेष पेटवण्यास विरोध करा आणि फुलांच्या कचऱ्याची विल्हेवाट लावा. भारतातील सर्वात प्रगत विकेंद्रित जैव-सेल्युलोज कचरा संकलन जाळ्यात सामील व्हा.",
      বাংলা: "ফসলের অবশিষ্টাংশ পোড়ানো এবং শহরের ফুলের বর্জ্যের স্তূপ প্রতিরোধ করুন। ভারতের সবচেয়ে স্মার্ট বিকেন্দ্রীকৃত বায়ো-সেলুলোজ সংগ্রহ নেটওয়ার্কে যোগ দিন।",
      മലയാളം: "വൈക്കോൽ കത്തിക്കുന്നതും നഗരങ്ങളിൽ പൂക്കൾ ചീഞ്ഞു തങ്ങുന്നതും തടയുക. ഭാരതത്തിലെ ഏറ്റവും മികച്ച വികേന്ദ്രീകൃത ബയോ-സെല്ലുലോസ് ശേഖരണ ശൃംഖലയിൽ പങ്കാളിയാകൂ."
    }
  };

  const getLangKey = (): 'English' | 'हिंदी' | 'తెలుగు' | 'தமிழ்' | 'ಕನ್ನಡ' | 'मराठी' | 'বাংলা' | 'മലയാളം' => {
    const valid = ['English', 'हिंदी', 'తెలుగు', 'தமிழ்', 'ಕನ್ನಡ', 'मराठी', 'বাংলা', 'മലയാളം'];
    if (valid.includes(language)) {
      return language as any;
    }
    return 'English';
  };

  const lk = getLangKey();

  return (
    <div className="relative py-12 md:py-20 px-4 max-w-7xl mx-auto flex flex-col items-center">
      {/* Background Organic/Eco Elements */}
      <div className="absolute top-0 right-10 w-[300px] h-[300px] bg-emerald-500/5 organic-shape -z-10 blur-3xl animate-pulse"></div>
      <div className="absolute bottom-10 left-5 w-[350px] h-[350px] bg-amber-500/5 organic-shape -z-10 blur-2xl"></div>

      {/* Hero Header */}
      <header className="text-center mb-12 max-w-3xl animate-float">
        <div className="flex items-center justify-center mb-4">
          <div className="w-16 h-16 bg-emerald-800 flex items-center justify-center rounded-2xl shadow-xl shadow-emerald-950/10">
            <Sprout className="w-8 h-8 text-white animate-pulse" />
          </div>
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-emerald-950 tracking-tight leading-tight">
          {h.title[lk]}
        </h1>
        <p className="mt-2 text-base sm:text-lg md:text-xl font-medium italic text-emerald-700">
          {h.subtitle[lk]}
        </p>
        <p className="mt-4 text-xs sm:text-sm text-slate-500 max-w-md mx-auto leading-relaxed">
          {h.bannerTag[lk]}
        </p>
      </header>

      {/* Role Selection Grid - 4 Columns including Science Competition dashboard! */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full mt-6">
        
        {/* Role: Farmer / Flower Vendor */}
        <button
          onClick={() => onSelectRole('farmer')}
          className="group text-left bg-white p-6 rounded-2xl border border-emerald-100 shadow-sm hover:shadow-xl hover:border-emerald-300 active:scale-[0.98] transition-all flex flex-col items-start focus:ring-2 focus:ring-emerald-700 outline-none"
        >
          <div className="w-12 h-12 bg-amber-50 rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 group-hover:bg-amber-100 transition-all">
            <Sprout className="w-6 h-6 text-amber-700" />
          </div>
          <h3 className="text-lg font-bold text-emerald-950 leading-snug tracking-tight">
            {h.farmerTitle[lk]}
          </h3>
          <p className="mt-2 text-xs text-slate-500 leading-relaxed flex-grow">
            {h.farmerDesc[lk]}
          </p>
          <div className="mt-6 pt-4 border-t border-slate-50 w-full flex items-center justify-between text-emerald-800 text-xs font-bold font-sans">
            <span>Get Started</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
          </div>
        </button>

        {/* Role: Collector */}
        <button
          onClick={() => onSelectRole('collector')}
          className="group text-left bg-white p-6 rounded-2xl border border-emerald-100 shadow-sm hover:shadow-xl hover:border-emerald-300 active:scale-[0.98] transition-all flex flex-col items-start focus:ring-2 focus:ring-emerald-700 outline-none"
        >
          <div className="w-12 h-12 bg-sky-50 rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 group-hover:bg-sky-100 transition-all">
            <Truck className="w-6 h-6 text-sky-700" />
          </div>
          <h3 className="text-lg font-bold text-emerald-950 leading-snug tracking-tight">
            {h.collectorTitle[lk]}
          </h3>
          <p className="mt-2 text-xs text-slate-500 leading-relaxed flex-grow font-sans">
            {h.collectorDesc[lk]}
          </p>
          <div className="mt-6 pt-4 border-t border-slate-50 w-full flex items-center justify-between text-emerald-800 text-xs font-bold">
            <span>Join Fleet</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
          </div>
        </button>

        {/* Role: Buyer (Marketplace) */}
        <button
          onClick={() => onSelectRole('buyer')}
          className="group text-left bg-white p-6 rounded-2xl border border-emerald-100 shadow-sm hover:shadow-xl hover:border-emerald-300 active:scale-[0.98] transition-all flex flex-col items-start focus:ring-2 focus:ring-emerald-700 outline-none"
        >
          <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 group-hover:bg-emerald-100 transition-all">
            <ShoppingBasket className="w-6 h-6 text-emerald-700" />
          </div>
          <h3 className="text-lg font-bold text-emerald-950 leading-snug tracking-tight">
            {h.buyerTitle[lk]}
          </h3>
          <p className="mt-2 text-xs text-slate-500 leading-relaxed flex-grow">
            {h.buyerDesc[lk]}
          </p>
          <div className="mt-6 pt-4 border-t border-slate-50 w-full flex items-center justify-between text-emerald-800 text-xs font-bold">
            <span>Shop Paper</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
          </div>
        </button>

        {/* Role: Science IoT Telemetry (Competition Highlights) */}
        <button
          onClick={() => onSelectRole('science')}
          className="group text-left bg-emerald-900 p-6 rounded-2xl border-2 border-amber-300 shadow-md shadow-emerald-950/20 hover:shadow-2xl hover:bg-emerald-950 active:scale-[0.98] transition-all flex flex-col items-start focus:ring-2 focus:ring-amber-300 outline-none ring-offset-2"
        >
          <div className="w-12 h-12 bg-amber-300 rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-all">
            <Activity className="w-6 h-6 text-emerald-950 animate-pulse" />
          </div>
          <div className="flex items-center gap-2">
            <h3 className="text-lg font-bold text-white leading-snug tracking-tight">
              {h.scienceTitle[lk]}
            </h3>
            <span className="bg-red-500 text-white text-[8px] font-extrabold px-1.5 py-0.5 rounded tracking-wide uppercase animate-bounce">
              Live IoT
            </span>
          </div>
          <p className="mt-2 text-xs text-emerald-200/90 leading-relaxed flex-grow font-sans">
            {h.scienceDesc[lk]}
          </p>
          <div className="mt-6 pt-4 border-t border-emerald-800/80 w-full flex items-center justify-between text-amber-300 text-xs font-bold">
            <span>Launch Science Dashboard</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform text-amber-300" />
          </div>
        </button>

      </div>

      {/* Verified Stats Section */}
      <section className="mt-16 w-full max-w-2xl text-center space-y-4">
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-3 pt-6 border-t border-emerald-100">
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
            <span>40K+ Trees Saved equivalent</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
            <span>120+ On-Grid Indian blocks</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
            <span>Real-time IoT telemetry</span>
          </div>
        </div>
      </section>
    </div>
  );
}
