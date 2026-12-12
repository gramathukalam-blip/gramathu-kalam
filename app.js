(() => {
  const PHONE_DISPLAY = "+91 7010857059";
  const WHATSAPP_NUMBER = "917010857059";

  const i18n = {
    ta: {
      skip: "முதன்மைப் பகுதிக்குச் செல்ல",
      navHome: "முகப்பு",
      navAbout: "எங்களைப் பற்றி",
      navServices: "சேவைகள்",
      navMarketplace: "பொருட்கள் சந்தை",
      navGallery: "புகைப்படங்கள்",
      navContact: "தொடர்புக்கு",
      headerCta: "வாட்ஸ்அப்",
      waFloat: "வாட்ஸ்அப்",
      heroBadge: "இயற்கை மற்றும் பாரம்பரியம் • Nature & Tradition",
      heroLead:
        "கிராமிய பாரம்பரியத்தின் விழுமியங்களைப் போற்றி, விரைவான அரசு இ-சேவைகள், நம்பிக்கையான பண்டமாற்று வணிகம் மற்றும் தரமான பாதுகாப்பான பட்டாசுகளை உங்கள் இல்லம் தேடி வழங்கும் நம்பகமான வணிகத் தளம்.",
      heroExplore: "எங்கள் சேவைகள்",
      heroEnquire: "சேவை கோரிக்கை அனுப்ப",
      pillar1Title: "இ-சேவை மையம்",
      pillar1Sub: "விரைவான அரசு சேவைகள்",
      pillar2Title: "பண்டமாற்று வணிகம்",
      pillar2Sub: "உறவு மேம்படும் வணிகம்",
      pillar3Title: "பட்டாசு பஜார்",
      pillar3Sub: "தரமான பாதுகாப்பான பட்டாசுகள்",
      aboutEyebrow: "எங்களைப் பற்றி",
      aboutTitle: "நவீன வசதிகளும் கிராமியப் பாரம்பரியமும் இணையும் களம்",
      aboutLead:
        "“இயற்கை மற்றும் பாரம்பரியம்” என்ற தாரக மந்திரத்துடன் தொடங்கப்பட்ட கிராமத்து களம், கிராமப்புற மற்றும் நகர்ப்புறக் குடும்பங்களின் அன்றாடத் தேவைகளை நேர்மையோடும் அக்கறையோடும் நிறைவேற்றி வருகிறது.",
      aboutBody:
        "அரசு சான்றிதழ்களுக்காக அலையாமல் வீட்டிலிருந்தே விரைவான இ-சேவை பெறவும், உழவர்களின் விளைபொருட்களை இடைத்தரகர்கள் இன்றி பண்டமாற்று வணிகம் மூலம் பகிர்ந்து கொள்ளவும், பண்டிகை நாட்களில் தரமான பாதுகாப்பான பட்டாசுகளை நியாய விலையில் பெறவும் ஒரே நம்பிக்கையான முகவரியாகத் திகழ்கிறோம்.",
      m1Num: "3+",
      m1Label: "முதன்மை மக்கள் சேவைத் துறைகள்",
      m2Num: "100%",
      m2Label: "தரம் மற்றும் நம்பிக்கை உத்தரவாதம்",
      m3Num: "இல்லம் தேடி",
      m3Label: "விரைவான வழிகாட்டல் & வாட்ஸ்அப் உதவி",
      v1Title: "நம்பகத்தன்மை & வெளிப்படைத்தன்மை",
      v1Desc: "ஒவ்வொரு சேவையிலும் துல்லியமான ஆவணப் பரிசீலனை மற்றும் நியாயமான நேரடி விலை.",
      v2Title: "உறவு மேம்படும் வணிகப் பண்பாடு",
      v2Desc: "வணிகத்தைத் தாண்டி கிராமிய உறவுகளையும் உழவர்களின் வாழ்வாதாரத்தையும் வலுப்படுத்தும் முயற்சி.",
      v3Title: "விரைவான இல்லம் தேடிய சேவை",
      v3Desc: "வாட்ஸ்அப் மற்றும் தொலைபேசி வழியாக உடனடித் தொடர்பும் காலதாமதமற்ற சேவையும்.",
      servicesEyebrow: "எங்கள் சேவைகள்",
      servicesTitle: "மக்கள் சேவையும் மண் சார்ந்த வணிகமும்",
      servicesDesc:
        "ஒவ்வொரு குடும்பத்தின் அன்றாட அரசுத் தேவைகள் முதல் பாரம்பரிய வணிகம் மற்றும் விழாக்கால மகிழ்ச்சி வரை அனைத்தும் ஒரே கூரையின் கீழ்.",
      s1Tag: "டிஜிட்டல் சேவை",
      s1Title: "இ-சேவை மையம்",
      s1Quote: "“விரைவான அரசு சேவைகள், உங்கள் இல்லம் தேடி!”",
      s1Desc:
        "வருமானம், இருப்பிடம், சாதிச் சான்றிதழ்கள், ஆதார்/பான் திருத்தங்கள், ரேஷன் கார்டு மற்றும் பட்டா-சிட்டா சேவைகள் துல்லியமாகவும் விரைவாகவும் செய்து தரப்படும்.",
      s1Item1: "வருமானம், சாதி & இருப்பிடச் சான்றிதழ்கள்",
      s1Item2: "ஆதார், பான் கார்டு & ஸ்மார்ட் கார்டு சேவைகள்",
      s1Item3: "பட்டா / சிட்டா, EC & நில ஆவணங்கள்",
      s1Item4: "தேர்வு, உதவித்தொகை & மின்கட்டண சேவைகள்",
      s1Btn: "இ-சேவை விண்ணப்பிக்க",
      s2Tag: "பாரம்பரிய வணிகம்",
      s2Title: "பண்டமாற்று வணிகம்",
      s2Quote: "“பண்பாடு போற்றும் பண்டமாற்று, உறவு மேம்படும் வணிகம்!”",
      s2Desc:
        "நமது முன்னோர்களின் உயரிய பண்டமாற்று முறையைப் போற்றி, இயற்கை விளைபொருட்கள், தானியங்கள் மற்றும் கைவினைப் பொருட்களை நேரடியாகப் பரிமாறிக்கொள்ளும் நம்பிக்கையான கிராமிய சந்தை.",
      s2Item1: "நெல், சிறுதானியங்கள் & பருப்பு வகைகள் பரிமாற்றம்",
      s2Item2: "இடைத்தரகர்கள் இல்லாத நேரடி விவசாயக் கூட்டுறவு",
      s2Item3: "கலப்படமற்ற இயற்கை & பாரம்பரியப் பொருட்கள்",
      s2Item4: "கிராமிய உறவுகளையும் பொருளாதாரத்தையும் வலுப்படுத்தல்",
      s2Btn: "பண்டமாற்று வணிகத்தில் இணைய",
      s3Tag: "விழாக்கால சிறப்பு",
      s3Title: "பட்டாசு பஜார்",
      s3Quote: "“விழாக்களை ஒளிரச் செய்யும், தரமான பாதுகாப்பான பட்டாசுகள்!”",
      s3Desc:
        "தீபாவளி, கோவில் திருவிழாக்கள் மற்றும் குடும்ப கொண்டாட்டங்களை பாதுகாப்பாகவும் வண்ணமயமாகவும் கொண்டாட, தரமான பசுமைப் பட்டாசுகள் நியாயமான விலையில்.",
      s3Item1: "குழந்தைகளுக்கான பாதுகாப்பான & பசுமைப் பட்டாசுகள்",
      s3Item2: "குடும்ப பரிசுப் பெட்டிகள் (Family Gift Boxes)",
      s3Item3: "விழாக்கள் & சுப நிகழ்ச்சிகளுக்கான மொத்த ஆர்டர்கள்",
      s3Item4: "நியாயமான நேரடி விற்பனை விலை & தர உத்தரவாதம்",
      s3SchemeBtn: "பட்டாசு சேமிப்புத் திட்டம் (Scheme)",
      s3Btn: "பட்டாசு பட்டியல் & ஆர்டர்",
      barterEyebrow: "பண்டமாற்று வணிகம்",
      barterTitle: "Join Account – உறுப்பினர் பதிவு",
      barterDesc:
        "உங்கள் விளைபொருட்கள் மற்றும் இயற்கை பொருட்களைப் பரிமாற அல்லது விற்பனை செய்ய உறுப்பினர் விவரங்களைப் பதிவு செய்யவும்.",
      bStep1: "1. உறுப்பினர் விவரம்",
      bNameLabel: "பெயர்",
      bNamePh: "உங்கள் முழுப் பெயர்",
      bPhoneLabel: "தொடர்பு எண்",
      bPhonePh: "+91 98765 43210",
      bVillageLabel: "ஊர் (Village)",
      bVillagePh: "எ.கா. மேலூர் / நந்திவரம்",
      bDistrictLabel: "மாவட்டம் (District)",
      bDistrictPh: "எ.கா. மதுரை / செங்கல்பட்டு",
      bPhoneConsent:
        "பொருட்கள் சந்தையில் எனது தொடர்பு எண்ணைப் பொதுவாகக் காட்ட சம்மதிக்கிறேன் (விருப்பத் தேர்வு)",
      bStep2: "2. பொருள் விவரம்",
      bProdLabel: "Product Name",
      bProdPh: "எ.கா. பாரம்பரிய நெல் / தினை / தேன்",
      bCatLabel: "வகை (Category)",
      bCatGrains: "தானியங்கள்",
      bCatPulses: "பருப்பு & எண்ணெய்",
      bCatProduce: "காய்கறி & பழங்கள்",
      bCatNatural: "தேன் & இயற்கை பொருட்கள்",
      bCatCrafts: "கைவினைப் பொருட்கள்",
      bCatOther: "மற்றவை",
      bDescLabel: "பொருள் விளக்கம் (Description)",
      bDescPh: "பொருளின் வகை, அறுவடை விவரம் அல்லது சிறப்புத் தன்மை...",
      bQualLabel: "Quality – தரம்",
      bQual1: "முதல் தரம்",
      bQual2: "இரண்டாம் தரம்",
      bQual3: "இயற்கை / நஞ்சில்லா தரம்",
      bRateLabel: "Rate – ஒரு யூனிட்டின் விலை (₹)",
      bRatePh: "எ.கா. 80",
      bQtyLabel: "Quantity – அளவு",
      bQtyPh: "எ.கா. 25",
      bUnitKg: "கிலோ",
      bUnitLitre: "லிட்டர்",
      bUnitBag: "மூட்டை",
      bUnitPcs: "எண்ணிக்கை",
      bExchangeLabel: "மாற்றாகத் தேவைப்படும் பொருள்",
      bExchangePh: "எ.கா. நல்லெண்ணெய், நாட்டுச் சர்க்கரை, பருப்பு",
      bTradeLabel: "வணிக முறை",
      bTradeCash: "பண விற்பனை",
      bTradeBarter: "பண்டமாற்று",
      bTradeBoth: "இரண்டும்",
      bViewMarketBtn: "பொருட்கள் சந்தையைப் பார்க்க",
      bCopyBtn: "பதிவு விவரங்களை நகலெடுக்கவும்",
      bSubmitWaBtn: "பதிவு செய்து வாட்ஸ்அப்பில் அனுப்புக",
      bErrRequired: "தயவுசெய்து * குறியிட்ட அனைத்து கட்டாய விவரங்களையும் பூர்த்தி செய்யவும்.",
      bErrEmptyCopy: "நகலெடுக்க குறைந்தபட்சம் பெயர் அல்லது பொருள் விவரங்களை உள்ளிடவும்.",
      bCopiedMsg: "விவரங்கள் வெற்றிகரமாக நகலெடுக்கப்பட்டன",
      bCopyFailMsg: "தானாக நகலெடுக்க முடியவில்லை. கீழுள்ள பெட்டியிலிருந்து கைமுறையாக நகலெடுக்கவும்.",
      bWaSuccessMsg: "உறுப்பினர் பதிவு தயார்! வாட்ஸ்அப் சாளரம் திறக்கப்படுகிறது.",
      bDbSavedMsg: "பொருட்கள் சந்தையில் வெற்றிகரமாகப் பதிவு செய்யப்பட்டது! வாட்ஸ்அப் திறக்கப்படுகிறது.",
      bDbFailWaOkMsg: "தரவுத்தளத்தில் சேமிக்க முடியவில்லை; ஆனால் வாட்ஸ்அப் செய்தி அனுப்பத் தயார்.",
      bWaBlockedPrefix: "உலாவி பாப்-அப் தடுக்கப்பட்டது. வாட்ஸ்அப்பைத் திறக்க இங்கே தொடவும்:",
      bWaOpenLink: "வாட்ஸ்அப்பில் அனுப்புக",
      contactDbSavedMsg: "உங்கள் கோரிக்கை சேமிக்கப்பட்டது! வாட்ஸ்அப் சாளரம் திறக்கப்படுகிறது.",
      mktEyebrow: "பண்டமாற்று வணிகம் • பொதுச் சந்தை",
      mktTitle: "பொருட்கள் சந்தை",
      mktDesc:
        "உறுப்பினர்கள் பதிவு செய்த இயற்கை விளைபொருட்கள் மற்றும் பண்டமாற்றுப் பொருட்களைத் தேடி நேரடியாகத் தொடர்பு கொள்ளலாம்.",
      mktRegisterBtn: "பொருள் பதிவு செய்ய",
      mktRefreshBtn: "புதுப்பிக்க",
      mktSearchLabel: "பொருள் அல்லது ஊர் தேடல்",
      mktSearchPh: "பொருள் பெயர், ஊர் அல்லது மாவட்டம் தேடவும்...",
      mktCatLabel: "வகை",
      mktAllCats: "அனைத்து வகைகளும்",
      mktDistLabel: "மாவட்டம்",
      mktAllDists: "அனைத்து மாவட்டங்களும்",
      mktResetBtn: "வடிகட்டலை நீக்கு",
      mktPrivacyNote: "உறுப்பினரின் அனுமதி இல்லாமல் தனிப்பட்ட தொலைபேசி எண்கள் பகிரப்படாது.",
      mktErrorText: "பொருட்கள் பட்டியலைப் பெற முடியவில்லை. தயவுசெய்து மீண்டும் முயற்சிக்கவும்.",
      mktRetryBtn: "மீண்டும் முயற்சிக்கவும்",
      mktEmptyText: "தற்போது பதிவு செய்யப்பட்ட பொருட்கள் இல்லை. உங்கள் விளைபொருளை முதலில் பதிவு செய்யுங்கள்!",
      mktNoMatchesText: "உங்கள் தேடல் அல்லது வடிகட்டலுக்குப் பொருத்தமான பொருட்கள் இல்லை.",
      mktQtyLabel: "கிடைக்கும் அளவு",
      mktPriceLabel: "விலை / மதிப்பு",
      mktLocationLabel: "ஊர் & மாவட்டம்",
      mktExchangeLabel: "மாற்றாகத் தேவைப்படும் பொருள்",
      mktBarterRateFallback: "பண்டமாற்று பரிமாற்றம்",
      mktDescFallback: "தரமான கிராமிய விளைபொருள்.",
      mktContactShop: "களம் வழியாகக் கேட்க",
      mktDirectCall: "அழைக்க",
      mktCountPrefix: "மொத்தப் பொருட்கள்:",
      adminActiveBadge: "நிர்வாகி பயன்முறை (Admin Mode Active)",
      adminLogoutBtn: "வெளியேறு (Logout)",
      adminLoginFooter: "Admin Login (நிர்வாகி உள்நுழைவு)",
      adminLogoutFooter: "Admin Mode Active (Logout)",
      adminEyebrow: "கிராமத்து களம் • நிர்வாகம்",
      adminLoginTitle: "நிர்வாகி உள்நுழைவு (Admin Login)",
      adminLoginDesc: "பொருட்களைத் திருத்த அல்லது நீக்க நிர்வாகி கடவுச்சொல்லை உள்ளிடவும்.",
      adminPasswordLabel: "கடவுச்சொல் (Admin Password)",
      adminPasswordPh: "நிர்வாகி கடவுச்சொல்...",
      adminLoginSubmit: "உள்நுழைக (Login)",
      btnCancel: "ரத்து செய்",
      adminWrongPw: "தவறான நிர்வாகி கடவுச்சொல். மீண்டும் முயற்சிக்கவும்.",
      adminErrEmpty: "தயவுசெய்து நிர்வாகி கடவுச்சொல்லை உள்ளிடவும்.",
      adminNetworkErr: "சரிபார்ப்பதில் பிழை ஏற்பட்டது. மீண்டும் முயற்சிக்கவும்.",
      editEyebrow: "நிர்வாகி திருத்தம் • Admin Edit",
      editModalTitle: "பொருள் விவரத்தைத் திருத்து (Edit Listing)",
      editSaveBtn: "மாற்றங்களைச் சேமி (Save Changes)",
      editErrRequired: "தயவுசெய்து * குறியிட்ட அனைத்து கட்டாய விவரங்களையும் பூர்த்தி செய்யவும்.",
      deleteEyebrow: "நிர்வாகி உறுதிப்படுத்தல்",
      deleteModalTitle: "பொருளை நீக்கவா? (Delete Listing)",
      deleteConfirmPrompt: "இந்தப் பொருளை நிரந்தரமாக நீக்க விரும்புகிறீர்களா?",
      deleteConfirmBtn: "ஆம், நீக்கு (Delete)",
      cardEditBtn: "திருத்து (Edit)",
      cardDeleteBtn: "நீக்கு (Delete)",
      heritageEyebrow: "மண்ணும் மனமும்",
      heritageTitle: "ஐந்திணைப் பாரம்பரியத்தின் அடையாளம்",
      heritageDesc:
        "எங்கள் சின்னத்தில் பொறிக்கப்பட்டுள்ள ஐந்து தமிழ் நிலத்திணைகளின் இயற்கை வளத்தையும் வாழ்வியலையும் மதித்து செயல்படுகிறோம்.",
      galleryEyebrow: "படத்தொகுப்பு",
      galleryTitle: "எங்கள் அடையாளமும் சேவைக் காட்சிகளும்",
      galleryDesc: "எந்தப் படத்தையும் தொட்டு முழு அளவில் தெளிவாகப் பார்க்கலாம்.",
      gBannerTitle: "அதிகாரப்பூர்வ அறிமுகப் பதாகை",
      gBannerSub: "கிராமத்து களம் — இயற்கை மற்றும் பாரம்பரியம்",
      gEmblemTitle: "ஐந்திணை பாரம்பரிய சின்னம்",
      gEmblemSub: "மண்ணின் வளத்தைக் குறிக்கும் அடையாளம்",
      gEsevaiTitle: "இ-சேவை மையம்",
      gEsevaiSub: "விரைவான அரசு ஆவண உதவி",
      gBarterTitle: "பண்டமாற்று வணிகம்",
      gBarterSub: "நேரடி இயற்கை விளைபொருள் பரிமாற்றம்",
      gPattasuTitle: "பட்டாசு பஜார்",
      gPattasuSub: "தரமான பாதுகாப்பான விழாக்கால பட்டாசுகள்",
      contactEyebrow: "தொடர்பு கொள்ள",
      contactTitle: "எங்களுடன் இணையுங்கள்",
      contactDesc:
        "இ-சேவை சந்தேகங்கள், பண்டமாற்றுப் பொருட்கள் பரிமாற்றம் அல்லது பட்டாசு முன்பதிவுகளுக்கு உடனடியாகத் தொடர்பு கொள்ளவும்.",
      phoneLabel: "தொலைபேசி & வாட்ஸ்அப்",
      copyBtn: "நகலெடு",
      copiedBtn: "நகலெடுக்கப்பட்டது!",
      socialLabel: "சமூக வலைதளங்கள்",
      addressLabel: "முகவரி & UPI கட்டணம்",
      addressValue:
        "Kalam E Sevai, No. 7, Omsakthi Avenue, Near Omsakthi Nagar Bus Stop, Nellikuppam Road, Nandivaram, Guduvancheri – 603202",
      hoursLabel: "சேவை நேரம்",
      hoursValue: "திங்கள் – சனி: காலை 9:00 – இரவு 8:00",
      schemeEyebrow: "பட்டாசு பஜார் சேமிப்புத் திட்டம்",
      schemeTitle: "Crackers Bazaar Fund Scheme",
      schemeSubtitle:
        "இலவசமாக இணைந்து GPay / PhonePe / Paytm மூலம் செலுத்தி உங்கள் போனஸ் மற்றும் சேமிப்பை எந்நேரமும் பார்க்கலாம்",
      schemeMonthlyTitle: "மாதாந்திரத் திட்டம் (Monthly)",
      schemeMonthlyDesc:
        "9 மாதங்கள் செலுத்தினால், 10-வது மாதம் போனஸ்! (எ.கா. ₹250 × 9 மாதங்கள் → ₹2,500 மதிப்பு)",
      schemeDailyTitle: "தினசரித் திட்டம் (Daily)",
      schemeDailyDesc:
        "280 நாட்கள் செலுத்தினால் + 20 நாட்கள் போனஸ்! (எ.கா. ₹10 × 280 நாட்கள் → ₹3,000 மதிப்பு)",
      schemeStepsTitle: "இணைவது எப்படி? (How to join)",
      schemeStep1: "QR குறியீட்டை ஸ்கேன் செய்யவும் அல்லது கீழுள்ள திட்டப் பக்கத்தைத் திறக்கவும்.",
      schemeStep2: "உங்கள் மின்னஞ்சல் மற்றும் கடவுச்சொல் கொண்டு இலவசமாக பதிவு செய்யவும்.",
      schemeStep3: "பெயர், அலைபேசி எண், முகவரி மற்றும் 4-இலக்க PIN உள்ளிடவும்.",
      schemeStep4: "UPI மூலம் பணம் செலுத்தி Transaction ID-ஐ அனுப்பவும்.",
      schemeStep5: "கடை ஒப்புதலுக்குப் பிறகு உங்கள் சேமிப்புத் திட்டம் உடனே தொடங்கும்.",
      schemeOpenPortalBtn: "திட்டப் பக்கத்தில் இணைய",
      schemeFlyerBtn: "முழுப் பதாகையைப் பார்க்க",
      gSchemeTitle: "பட்டாசு சேமிப்புத் திட்டம் (Fund Scheme)",
      gSchemeSub: "மாதாந்திர & தினசரி போனஸ் சேமிப்புத் திட்டம்",
      waDirectBtn: "வாட்ஸ்அப்பில் நேரடியாகப் பேச",
      formTitle: "விரைவு சேவை கோரிக்கை",
      formSub: "விவரங்களைப் பூர்த்தி செய்யவும் — நேரடியாக வாட்ஸ்அப் செய்தியாக அனுப்பலாம்.",
      labelName: "உங்கள் பெயர்",
      labelPhone: "அலைபேசி எண்",
      labelService: "தேவைப்படும் சேவை",
      optEsevai: "இ-சேவை மையம் (e-Sevai Maiyam)",
      optBarter: "பண்டமாற்று வணிகம் (Barter Trade)",
      optPattasu: "பட்டாசு பஜார் (Pattasu Bazaar)",
      optGeneral: "பொதுவான விசாரணை (General Inquiry)",
      labelMsg: "விவரங்கள் / செய்தி",
      phName: "எ.கா. முருகன்",
      phPhone: "+91 98765 43210",
      phMsg: "உங்களுக்குத் தேவையான சேவை அல்லது பொருள் விவரம்...",
      formSubmit: "வாட்ஸ்அப் வழியாக அனுப்புக",
      footerTagline: "இயற்கை மற்றும் பாரம்பரியம்",
      dialogWaBtn: "வாட்ஸ்அப்பில் தொடரவும்",
      dialogCallBtn: "அழைக்க: +91 7010857059",
      formError: "தயவுசெய்து உங்கள் பெயரையும் சரியான அலைபேசி எண்ணையும் உள்ளிடவும்.",
      formSuccess: "உங்கள் கோரிக்கை தயார்! வாட்ஸ்அப் சாளரம் திறக்கப்படுகிறது."
    },
    en: {
      skip: "Skip to main content",
      navHome: "Home",
      navAbout: "About Us",
      navServices: "Our Services",
      navMarketplace: "Marketplace",
      navGallery: "Gallery",
      navContact: "Contact Us",
      headerCta: "WhatsApp",
      waFloat: "WhatsApp",
      heroBadge: "Nature & Tradition • இயற்கை மற்றும் பாரம்பரியம்",
      heroLead:
        "Honoring rural Tamil heritage while bringing fast government e-services, trust-based barter trade, and safe quality festival crackers right to your doorstep.",
      heroExplore: "Our Services",
      heroEnquire: "Request a Service",
      pillar1Title: "e-Sevai Maiyam",
      pillar1Sub: "Fast Govt e-Services",
      pillar2Title: "Barter Trade",
      pillar2Sub: "Relationship-First Commerce",
      pillar3Title: "Pattasu Bazaar",
      pillar3Sub: "Safe Quality Crackers",
      aboutEyebrow: "About Us",
      aboutTitle: "Where Modern Convenience Meets Rural Heritage",
      aboutLead:
        "Founded on the timeless principle of “Nature and Tradition,” Gramathu Kalam serves families across villages and towns with integrity, warmth, and dependable service.",
      aboutBody:
        "From effortless doorstep digital government documentation to direct farmer-to-family barter exchange and certified safe festival crackers at fair prices, we bring essential community services together under one trusted name.",
      m1Num: "3+",
      m1Label: "Dedicated Community Service Pillars",
      m2Num: "100%",
      m2Label: "Commitment to Quality & Trust",
      m3Num: "Doorstep",
      m3Label: "Prompt Guidance & WhatsApp Support",
      v1Title: "Trust & Transparency",
      v1Desc: "Accurate documentation handling and honest, direct pricing across every service.",
      v2Title: "Community-First Commerce",
      v2Desc: "Commerce built to strengthen neighborly bonds and support local growers.",
      v3Title: "Responsive Doorstep Help",
      v3Desc: "Quick phone and WhatsApp assistance without unnecessary delays.",
      servicesEyebrow: "Our Services",
      servicesTitle: "Community Services & Rooted Commerce",
      servicesDesc:
        "From everyday government documentation to traditional produce exchange and joyful festive celebrations — all under one trusted name.",
      s1Tag: "Digital Desk",
      s1Title: "e-Sevai Maiyam (e-Service Center)",
      s1Quote: "“Fast government services, right to your doorstep!”",
      s1Desc:
        "Accurate and prompt assistance for Income, Community & Nativity certificates, Aadhaar/PAN updates, Smart Ration Cards, Patta/Chitta, and online applications.",
      s1Item1: "Income, Community & Nativity Certificates",
      s1Item2: "Aadhaar, PAN & Smart Ration Card Updates",
      s1Item3: "Patta / Chitta, EC & Land Records",
      s1Item4: "Exam Forms, Scholarships & Utility Bills",
      s1Btn: "Request e-Sevai Assistance",
      s2Tag: "Heritage Exchange",
      s2Title: "Pandamaatru Vanigam (Barter Trade)",
      s2Quote: "“Culture-honoring barter, relationship-building trade!”",
      s2Desc:
        "Reviving our ancestors' noble barter tradition — connecting rural farmers and households to exchange paddy, millets, pulses, and natural goods with mutual trust.",
      s2Item1: "Paddy, Millets, Pulses & Farm Produce Exchange",
      s2Item2: "Direct Farmer-to-Family Community Network",
      s2Item3: "Pure, Unadulterated Traditional Goods",
      s2Item4: "Strengthening Village Bonds & Local Economy",
      s2Btn: "Join Barter Network",
      s3Tag: "Festive Special",
      s3Title: "Pattasu Bazaar (Crackers Bazaar)",
      s3Quote: "“Quality, safe crackers that brighten your festivals!”",
      s3Desc:
        "Celebrate Deepavali, temple festivals, and family occasions safely and vibrantly with certified green crackers and family gift boxes at fair direct prices.",
      s3Item1: "Child-Safe & Certified Green Crackers",
      s3Item2: "Curated Family Gift Boxes",
      s3Item3: "Bulk Orders for Festivals & Celebrations",
      s3Item4: "Fair Bazaar Pricing & Quality Assurance",
      s3SchemeBtn: "Join Crackers Fund Scheme",
      s3Btn: "View Crackers & Order",
      barterEyebrow: "Pandamaatru Vanigam",
      barterTitle: "Join Account – Member Registration",
      barterDesc:
        "Register your member and product details to list items for barter exchange or direct sale.",
      bStep1: "1. Member Details",
      bNameLabel: "Name",
      bNamePh: "Your full name",
      bPhoneLabel: "Contact Number",
      bPhonePh: "+91 98765 43210",
      bVillageLabel: "Village / Town",
      bVillagePh: "e.g. Melur / Nandivaram",
      bDistrictLabel: "District",
      bDistrictPh: "e.g. Madurai / Chengalpattu",
      bPhoneConsent:
        "I consent to display my contact number publicly on the Marketplace listing (optional)",
      bStep2: "2. Product Details",
      bProdLabel: "Product Name",
      bProdPh: "e.g. Heritage Paddy / Millet / Honey",
      bCatLabel: "Category",
      bCatGrains: "Grains & Millets",
      bCatPulses: "Pulses & Oils",
      bCatProduce: "Vegetables & Fruits",
      bCatNatural: "Honey & Natural Goods",
      bCatCrafts: "Handicrafts",
      bCatOther: "Others",
      bDescLabel: "Product Description",
      bDescPh: "Mention variety, harvest season, or organic details...",
      bQualLabel: "Quality – தரம்",
      bQual1: "First Quality (முதல் தரம்)",
      bQual2: "Standard Quality (இரண்டாம் தரம்)",
      bQual3: "Natural / Organic Grade",
      bRateLabel: "Rate – Price per unit (₹)",
      bRatePh: "e.g. 80",
      bQtyLabel: "Quantity – அளவு",
      bQtyPh: "e.g. 25",
      bUnitKg: "Kg (கிலோ)",
      bUnitLitre: "Litre (லிட்டர்)",
      bUnitBag: "Bag (மூட்டை)",
      bUnitPcs: "Pieces (எண்ணிக்கை)",
      bExchangeLabel: "Item Wanted in Exchange",
      bExchangePh: "e.g. Sesame oil, Palm jaggery, Pulses",
      bTradeLabel: "Trade Mode",
      bTradeCash: "Cash Sale (பண விற்பனை)",
      bTradeBarter: "Barter (பண்டமாற்று)",
      bTradeBoth: "Both (இரண்டும்)",
      bViewMarketBtn: "Browse Marketplace",
      bCopyBtn: "Copy Registration Details",
      bSubmitWaBtn: "Save & Send via WhatsApp",
      bErrRequired: "Please fill in all required (*) member and product fields.",
      bErrEmptyCopy: "Please enter at least your name or product details before copying.",
      bCopiedMsg: "Registration details copied successfully!",
      bCopyFailMsg: "Automatic copy failed. Please copy the details from the preview box below.",
      bWaSuccessMsg: "Registration summary ready! Opening WhatsApp.",
      bDbSavedMsg: "Saved to Marketplace! Opening WhatsApp.",
      bDbFailWaOkMsg: "Could not save to database, but your WhatsApp message is ready.",
      bWaBlockedPrefix: "Popup blocked by browser. Tap here to open WhatsApp:",
      bWaOpenLink: "Open WhatsApp",
      contactDbSavedMsg: "Inquiry saved! Opening WhatsApp chat.",
      mktEyebrow: "Pandamaatru Vanigam • Public Marketplace",
      mktTitle: "பொருட்கள் சந்தை (Products Marketplace)",
      mktDesc:
        "Browse active barter and farm produce listings registered by community members and connect safely.",
      mktRegisterBtn: "List a Product",
      mktRefreshBtn: "Refresh",
      mktSearchLabel: "Search by product or location",
      mktSearchPh: "Search product name, village, or district...",
      mktCatLabel: "Category",
      mktAllCats: "All Categories",
      mktDistLabel: "District",
      mktAllDists: "All Districts",
      mktResetBtn: "Clear Filters",
      mktPrivacyNote: "Personal phone numbers are hidden unless explicitly permitted by the member.",
      mktErrorText: "Could not load marketplace listings right now. Please try again.",
      mktRetryBtn: "Retry",
      mktEmptyText: "No active listings yet. Be the first member to register a product!",
      mktNoMatchesText: "No listings match your current search or filters.",
      mktQtyLabel: "Available Qty",
      mktPriceLabel: "Price / Rate",
      mktLocationLabel: "Village & District",
      mktExchangeLabel: "Exchange Needed",
      mktBarterRateFallback: "Barter Exchange",
      mktDescFallback: "Fresh rural produce from our community network.",
      mktContactShop: "Inquire via Gramathu Kalam",
      mktDirectCall: "Call",
      mktCountPrefix: "Showing listings:",
      adminActiveBadge: "Admin Mode Active",
      adminLogoutBtn: "Logout",
      adminLoginFooter: "Admin Login (நிர்வாகி உள்நுழைவு)",
      adminLogoutFooter: "Admin Mode Active (Logout)",
      adminEyebrow: "Gramathu Kalam • Admin",
      adminLoginTitle: "Admin Login (நிர்வாகி உள்நுழைவு)",
      adminLoginDesc: "Enter the admin password to edit or delete marketplace listings.",
      adminPasswordLabel: "Admin Password",
      adminPasswordPh: "Enter admin password...",
      adminLoginSubmit: "Login",
      btnCancel: "Cancel",
      adminWrongPw: "Invalid admin password. Please try again.",
      adminErrEmpty: "Please enter the admin password.",
      adminNetworkErr: "Could not verify admin password. Please try again.",
      editEyebrow: "Admin Edit • நிர்வாகி திருத்தம்",
      editModalTitle: "Edit Listing (பொருள் திருத்தம்)",
      editSaveBtn: "Save Changes",
      editErrRequired: "Please fill in all required (*) member and product fields.",
      deleteEyebrow: "Admin Confirmation",
      deleteModalTitle: "Delete Listing?",
      deleteConfirmPrompt: "Are you sure you want to permanently delete this listing? (இந்தப் பொருளை நிரந்தரமாக நீக்க விரும்புகிறீர்களா?)",
      deleteConfirmBtn: "Yes, Delete",
      cardEditBtn: "Edit (திருத்து)",
      cardDeleteBtn: "Delete (நீக்கு)",
      heritageEyebrow: "Land & Culture",
      heritageTitle: "Rooted in the Five Tamil Thinai",
      heritageDesc:
        "Inspired by the five classical Tamil ecological landscapes inscribed on our emblem, celebrating nature and rural livelihoods.",
      galleryEyebrow: "Gallery",
      galleryTitle: "Our Identity & Service Showcase",
      galleryDesc: "Click any image below to view it in full-screen detail.",
      gBannerTitle: "Official Brand Banner",
      gBannerSub: "Gramathu Kalam — Nature and Tradition",
      gEmblemTitle: "Five Thinai Heritage Emblem",
      gEmblemSub: "Symbol of Tamil land and prosperity",
      gEsevaiTitle: "e-Sevai Maiyam Desk",
      gEsevaiSub: "Fast, friendly government document help",
      gBarterTitle: "Pandamaatru Vanigam",
      gBarterSub: "Direct natural produce exchange",
      gPattasuTitle: "Pattasu Bazaar",
      gPattasuSub: "Quality safe crackers for every celebration",
      contactEyebrow: "Contact Us",
      contactTitle: "Get in Touch With Us",
      contactDesc:
        "Reach out anytime for e-Sevai document support, barter produce exchange, or festival crackers bookings.",
      phoneLabel: "Phone & WhatsApp",
      copyBtn: "Copy",
      copiedBtn: "Copied!",
      socialLabel: "Social Channels",
      addressLabel: "Shop Address & UPI",
      addressValue:
        "Kalam E Sevai, No. 7, Omsakthi Avenue, Near Omsakthi Nagar Bus Stop, Nellikuppam Road, Nandivaram, Guduvancheri – 603202",
      hoursLabel: "Service Hours",
      hoursValue: "Mon – Sat: 9:00 AM – 8:00 PM",
      schemeEyebrow: "Gramathu Kalam • Pattasu Bazaar",
      schemeTitle: "Crackers Bazaar Fund Scheme",
      schemeSubtitle:
        "Join free, pay via GPay / PhonePe / Paytm, and track your savings and bonus anytime on your phone.",
      schemeMonthlyTitle: "Monthly Scheme",
      schemeMonthlyDesc:
        "Pay 9 months, get the 10th month FREE bonus! (e.g., ₹250 × 9 months → get back ₹2,500)",
      schemeDailyTitle: "Daily Scheme",
      schemeDailyDesc:
        "280 paid days + 20 bonus days free! (e.g., ₹10 × 280 days → get back ₹3,000)",
      schemeStepsTitle: "How to Join",
      schemeStep1: "Scan the QR code or open the scheme portal link below.",
      schemeStep2: "Sign up free with your email and password.",
      schemeStep3: "Enter your name, mobile, address, and 4-digit PIN.",
      schemeStep4: "Pay by UPI and send your transaction ID.",
      schemeStep5: "Your scheme opens right after shop approval.",
      schemeOpenPortalBtn: "Open My Scheme Portal",
      schemeFlyerBtn: "View Full Scheme Flyer",
      gSchemeTitle: "Crackers Bazaar Fund Scheme",
      gSchemeSub: "Monthly & Daily Bonus Savings Plans",
      waDirectBtn: "Chat Directly on WhatsApp",
      formTitle: "Quick Service Request",
      formSub: "Fill in your details to send a pre-formatted inquiry directly via WhatsApp.",
      labelName: "Your Name",
      labelPhone: "Mobile Number",
      labelService: "Select Service",
      optEsevai: "e-Sevai Maiyam (Digital Govt Services)",
      optBarter: "Pandamaatru Vanigam (Barter Trade)",
      optPattasu: "Pattasu Bazaar (Crackers Bazaar)",
      optGeneral: "General Inquiry",
      labelMsg: "Details / Message",
      phName: "e.g. Murugan",
      phPhone: "+91 98765 43210",
      phMsg: "Tell us which service or product you need...",
      formSubmit: "Send via WhatsApp",
      footerTagline: "Nature and Tradition",
      dialogWaBtn: "Continue on WhatsApp",
      dialogCallBtn: "Call: +91 7010857059",
      formError: "Please enter your name and a valid phone number.",
      formSuccess: "Inquiry ready! Opening WhatsApp chat."
    }
  };

  const thinaiData = {
    ta: {
      kurinji: {
        landscape: "மலையும் மலை சார்ந்த இடமும்",
        heading: "குறிஞ்சி — இயற்கை வளமும் தூய விளைபொருட்களும்",
        copy: "மலைவாழ் மக்களின் தேன், தினை, மிளகு மற்றும் இயற்கை மூலிகைகளைப் பாரம்பரிய பண்டமாற்று முறையில் மதிப்பு கூட்டிக் கொண்டு சேர்க்கும் தூய இணைப்பு."
      },
      mullai: {
        landscape: "காடும் காடு சார்ந்த இடமும்",
        heading: "முல்லை — கால்நடை வளமும் கூட்டுறவு வாழ்க்கையும்",
        copy: "ஆனிரை வளர்ப்பு, பால் பொருட்கள் மற்றும் இயற்கை உர விவசாயத்தை ஊக்குவித்து கிராமியப் பொருளாதாரத்தை நிலைநிறுத்தும் பாரம்பரியம்."
      },
      marutham: {
        landscape: "வயலும் வயல் சார்ந்த இடமும்",
        heading: "மருதம் — வேளாண் செழிப்பும் பண்டமாற்றுச் சந்தையும்",
        copy: "நெல், கரும்பு, பயறு வகைகள் விளைவிக்கும் உழவர்களுக்கு இடைத்தரகர் இன்றி நேரடி மதிப்பும் அரசு இ-சேவை வழிகாட்டலும் வழங்கும் களம்."
      },
      neithal: {
        landscape: "கடலும் கடல் சார்ந்த இடமும்",
        heading: "நெய்தல் — கடலோர வணிகமும் உப்புப் பரிமாற்றமும்",
        copy: "பண்டைய தமிழரின் உப்பு-நெல் பண்டமாற்றுப் பண்பாட்டைப் போல, அனைத்துத் திணை மக்களையும் இணைக்கும் நம்பிக்கை வணிகம்."
      },
      palai: {
        landscape: "சுரமும் சுரம் சார்ந்த இடமும்",
        heading: "பாலை — விடாமுயற்சியும் பாதுகாப்பான கொண்டாட்டமும்",
        copy: "வெயிலையும் சவால்களையும் வென்று வாழும் மக்களின் வாழ்க்கையில், கல்வி மற்றும் விழாக்கால மகிழ்ச்சியைப் பாதுகாப்பாகக் கொண்டு சேர்க்கும் சேவை."
      }
    },
    en: {
      kurinji: {
        landscape: "Mountains & Hilly Regions",
        heading: "Kurinji — Forest Honey, Millets & Natural Heritage",
        copy: "Connecting hill produce such as wild honey, foxtail millet, pepper, and traditional herbs directly with households through respectful barter."
      },
      mullai: {
        landscape: "Forests & Pastoral Grasslands",
        heading: "Mullai — Pastoral Abundance & Community Care",
        copy: "Supporting dairy farmers, traditional livestock keepers, and sustainable village livelihoods with accessible digital and trade support."
      },
      marutham: {
        landscape: "Fertile Plains & Farmlands",
        heading: "Marutham — Agricultural Prosperity & Direct Exchange",
        copy: "Empowering paddy and pulse growers with transparent barter opportunities and hassle-free government e-services."
      },
      neithal: {
        landscape: "Coastal Regions & Shores",
        heading: "Neithal — Historic Salt-and-Grain Barter Legacy",
        copy: "Inspired by ancient coastal-to-inland trade networks, fostering fair exchange without middlemen."
      },
      palai: {
        landscape: "Arid Lands & Resilience",
        heading: "Palai — Resilience, Service & Joyful Celebrations",
        copy: "Standing beside hardworking rural families with dependable doorstep services and vibrant, safe festival celebrations."
      }
    }
  };

  const serviceModalData = {
    ta: {
      esevai: {
        eyebrow: "இ-சேவை மையம்",
        title: "விரைவான அரசு சேவைகள், உங்கள் இல்லம் தேடி!",
        desc: "சான்றிதழ்கள் மற்றும் ஆன்லைன் விண்ணப்பங்களுக்கு தேவையான ஆவண விவரங்களை வாட்ஸ்அப்பில் கேட்டுத் தெரிந்துகொள்ளலாம்.",
        chips: ["வருமானச் சான்றிதழ்", "சாதிச் சான்றிதழ்", "ஆதார் / பான்", "பட்டா & சிட்டா", "ஸ்மார்ட் கார்டு", "மின்கட்டணம்"],
        waText: "வணக்கம் கிராமத்து களம்! இ-சேவை மையம் சேவை குறித்து விண்ணப்பிக்க விரும்புகிறேன்."
      },
      barter: {
        eyebrow: "பண்டமாற்று வணிகம்",
        title: "பண்பாடு போற்றும் பண்டமாற்று, உறவு மேம்படும் வணிகம்!",
        desc: "உங்களிடம் உள்ள இயற்கை விளைபொருட்கள் அல்லது தானியங்களைப் பரிமாறிக்கொள்ள வாட்ஸ்அப்பில் தொடர்பு கொள்ளவும்.",
        chips: ["நெல் & அரிசி", "சிறுதானியங்கள்", "பருப்பு வகைகள்", "நாட்டுச் சர்க்கரை", "மரச்செக்கு எண்ணெய்", "இயற்கை பொருட்கள்"],
        waText: "வணக்கம் கிராமத்து களம்! பண்டமாற்று வணிகம் மூலம் பொருட்கள் பரிமாற்றம் செய்ய விரும்புகிறேன்."
      },
      pattasu: {
        eyebrow: "பட்டாசு பஜார்",
        title: "விழாக்களை ஒளிரச் செய்யும், தரமான பாதுகாப்பான பட்டாசுகள்!",
        desc: "குடும்ப பரிசுப் பெட்டிகள், குழந்தைகள் பட்டாசுகள் மற்றும் மொத்த ஆர்டர் விலை பட்டியலைப் பெற வாட்ஸ்அப்பில் செய்தி அனுப்புங்கள்.",
        chips: ["பசுமைப் பட்டாசுகள்", "குடும்ப பரிசுப் பெட்டி", "குழந்தைகள் சிறப்பு", "விழா மொத்த ஆர்டர்", "தர உத்தரவாதம்"],
        waText: "வணக்கம் கிராமத்து களம்! பட்டாசு பஜார் விலை பட்டியல் மற்றும் ஆர்டர் விவரங்கள் வேண்டும்."
      },
      general: {
        eyebrow: "கிராமத்து களம்",
        title: "எங்கள் சேவைகளில் ஒன்றைத் தேர்ந்தெடுக்கவும்",
        desc: "இ-சேவை, பண்டமாற்று வணிகம் அல்லது பட்டாசு பஜார் — எதுவாக இருந்தாலும் உடனடி உதவிக்குத் தொடர்பு கொள்ளவும்.",
        chips: ["இ-சேவை மையம்", "பண்டமாற்று வணிகம்", "பட்டாசு பஜார்"],
        waText: "வணக்கம் கிராமத்து களம்! உங்கள் சேவைகள் பற்றி தெரிந்துகொள்ள விரும்புகிறேன்."
      }
    },
    en: {
      esevai: {
        eyebrow: "e-Sevai Maiyam",
        title: "Fast Government Services, Right to Your Doorstep!",
        desc: "Message us on WhatsApp for checklist guidance, certificate status, and quick doorstep document assistance.",
        chips: ["Income Certificate", "Community Certificate", "Aadhaar / PAN", "Patta & Chitta", "Smart Ration Card", "Utility Bills"],
        waText: "Hello Gramathu Kalam! I would like assistance with e-Sevai government services."
      },
      barter: {
        eyebrow: "Pandamaatru Vanigam",
        title: "Culture-Honoring Barter, Relationship-Building Trade!",
        desc: "Connect with us to list or exchange grains, millets, pulses, and farm-fresh natural produce directly.",
        chips: ["Paddy & Rice", "Traditional Millets", "Pulses", "Palm Jaggery", "Cold-Pressed Oils", "Natural Produce"],
        waText: "Hello Gramathu Kalam! I am interested in joining Pandamaatru Vanigam (Barter Trade)."
      },
      pattasu: {
        eyebrow: "Pattasu Bazaar",
        title: "Quality, Safe Crackers That Brighten Festivals!",
        desc: "Message us on WhatsApp to receive our latest price list, family gift box options, and bulk celebration deals.",
        chips: ["Green Crackers", "Family Gift Boxes", "Kids-Safe Sparklers", "Festival Bulk Orders", "Quality Assured"],
        waText: "Hello Gramathu Kalam! Please share the Pattasu Bazaar catalog and pricing."
      },
      general: {
        eyebrow: "Gramathu Kalam",
        title: "How Can We Help You Today?",
        desc: "Reach us directly on WhatsApp or call us for e-Sevai, Barter Trade, or Crackers Bazaar inquiries.",
        chips: ["e-Sevai Maiyam", "Barter Trade", "Pattasu Bazaar"],
        waText: "Hello Gramathu Kalam! I would like to know more about your services."
      }
    }
  };

  let currentLang = "ta";
  let currentThinai = "kurinji";

  const langButtons = document.querySelectorAll(".lang-btn");
  const thinaiTabs = document.querySelectorAll(".thinai-tab");
  const menuToggle = document.getElementById("menu-toggle");
  const mainNav = document.getElementById("main-nav");
  const serviceDialog = document.getElementById("service-dialog");
  const schemeDialog = document.getElementById("scheme-dialog");
  const galleryDialog = document.getElementById("gallery-dialog");
  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");
  const copyPhoneBtn = document.getElementById("copy-phone-btn");
  const copyUpiBtn = document.getElementById("copy-upi-btn");
  const barterForm = document.getElementById("barter-form");
  const barterStatus = document.getElementById("barter-status");
  const barterPreview = document.getElementById("barter-preview");
  const copyBarterBtn = document.getElementById("copy-barter-btn");
  const marketplaceGrid = document.getElementById("marketplace-grid");
  const marketplaceLoading = document.getElementById("marketplace-loading");
  const marketplaceError = document.getElementById("marketplace-error");
  const marketplaceEmpty = document.getElementById("marketplace-empty");
  const marketplaceEmptyText = document.getElementById("marketplace-empty-text");
  const marketplaceClearEmptyBtn = document.getElementById("marketplace-clear-empty-btn");
  const marketplaceCount = document.getElementById("marketplace-count");
  const marketplaceSearch = document.getElementById("marketplace-search");
  const marketplaceCategory = document.getElementById("marketplace-category");
  const marketplaceDistrict = document.getElementById("marketplace-district");
  const marketplaceResetBtn = document.getElementById("marketplace-reset-btn");
  const marketplaceRefreshBtn = document.getElementById("marketplace-refresh-btn");
  const marketplaceRetryBtn = document.getElementById("marketplace-retry-btn");
  const adminModeBar = document.getElementById("admin-mode-bar");
  const adminLogoutBarBtn = document.getElementById("admin-logout-bar-btn");
  const footerAdminBtn = document.getElementById("footer-admin-btn");
  const adminLoginDialog = document.getElementById("admin-login-dialog");
  const adminLoginForm = document.getElementById("admin-login-form");
  const adminPasswordInput = document.getElementById("admin-password-input");
  const adminLoginStatus = document.getElementById("admin-login-status");
  const editListingDialog = document.getElementById("edit-listing-dialog");
  const editListingForm = document.getElementById("edit-listing-form");
  const editListingStatus = document.getElementById("edit-listing-status");
  const deleteConfirmDialog = document.getElementById("delete-confirm-dialog");
  const deleteTargetName = document.getElementById("delete-target-name");
  const deleteListingStatus = document.getElementById("delete-listing-status");
  const confirmDeleteBtn = document.getElementById("confirm-delete-btn");

  const ADMIN_STORAGE_KEY = "gk_admin_password";
  let adminPassword = "";
  let pendingDeleteId = null;
  let allListings = [];
  let marketplaceState = "loading";

  function isAdminLoggedIn() {
    return Boolean(adminPassword);
  }

  function syncAdminUI() {
    const active = isAdminLoggedIn();
    if (adminModeBar) {
      adminModeBar.hidden = !active;
    }
    if (footerAdminBtn) {
      footerAdminBtn.textContent = active
        ? i18n[currentLang].adminLogoutFooter
        : i18n[currentLang].adminLoginFooter;
    }
  }

  function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang === "ta" ? "ta" : "en";

    langButtons.forEach((btn) => {
      const active = btn.dataset.lang === lang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    const dict = i18n[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.dataset.i18nPlaceholder;
      if (dict[key]) {
        el.setAttribute("placeholder", dict[key]);
      }
    });

    renderThinai(currentThinai);
    syncAdminUI();
    if (marketplaceState !== "loading" && marketplaceState !== "error") {
      applyMarketplaceFilters();
    }
  }

  function renderThinai(key) {
    currentThinai = key;
    const item = thinaiData[currentLang][key];
    if (!item) return;

    thinaiTabs.forEach((tab) => {
      const active = tab.dataset.thinai === key;
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-selected", String(active));
    });

    document.getElementById("thinai-landscape").textContent = item.landscape;
    document.getElementById("thinai-heading").textContent = item.heading;
    document.getElementById("thinai-copy").textContent = item.copy;
  }

  function openServiceModal(serviceKey) {
    const info = serviceModalData[currentLang][serviceKey] || serviceModalData[currentLang].general;
    document.getElementById("dialog-eyebrow").textContent = info.eyebrow;
    document.getElementById("dialog-title").textContent = info.title;
    document.getElementById("dialog-desc").textContent = info.desc;

    const chipsContainer = document.getElementById("dialog-chips");
    chipsContainer.replaceChildren();
    info.chips.forEach((label) => {
      const chip = document.createElement("span");
      chip.className = "dialog-chip";
      chip.textContent = label;
      chipsContainer.appendChild(chip);
    });

    const waBtn = document.getElementById("dialog-whatsapp-link");
    waBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(info.waText)}`;

    serviceDialog.showModal();
  }

  function openGalleryModal(src, galleryKey) {
    const dict = i18n[currentLang];
    const title = dict[`${galleryKey}Title`] || "Gramathu Kalam";
    const sub = dict[`${galleryKey}Sub`] || "";

    const img = document.getElementById("gallery-dialog-img");
    img.src = src;
    img.alt = title;
    document.getElementById("gallery-dialog-title").textContent = title;
    document.getElementById("gallery-dialog-sub").textContent = sub;

    galleryDialog.showModal();
  }

  // Language switch
  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  // Thinai tabs
  thinaiTabs.forEach((tab) => {
    tab.addEventListener("click", () => renderThinai(tab.dataset.thinai));
  });

  // Mobile menu toggle
  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Service modal triggers
  document.querySelectorAll("[data-open-inquiry]").forEach((btn) => {
    btn.addEventListener("click", () => openServiceModal(btn.dataset.openInquiry));
  });

  document.getElementById("close-service-dialog").addEventListener("click", () => {
    serviceDialog.close();
  });

  // Scheme modal triggers
  document.querySelectorAll("[data-open-scheme]").forEach((btn) => {
    btn.addEventListener("click", () => {
      schemeDialog.showModal();
    });
  });

  document.getElementById("close-scheme-dialog").addEventListener("click", () => {
    schemeDialog.close();
  });

  document.getElementById("open-scheme-flyer-btn").addEventListener("click", () => {
    schemeDialog.close();
    openGalleryModal("assets/scheme-flyer.jpg", "gScheme");
  });

  if (copyUpiBtn) {
    copyUpiBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText("gramathukalam-1@okaxis");
        copyUpiBtn.textContent = i18n[currentLang].copiedBtn;
        setTimeout(() => {
          copyUpiBtn.textContent = i18n[currentLang].copyBtn;
        }, 2000);
      } catch {
        copyUpiBtn.textContent = "gramathukalam-1@okaxis";
      }
    });
  }

  // Gallery lightbox triggers
  document.querySelectorAll("[data-gallery-src]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openGalleryModal(btn.dataset.gallerySrc, btn.dataset.galleryKey);
    });
  });

  document.getElementById("close-gallery-dialog").addEventListener("click", () => {
    galleryDialog.close();
  });

  // Light-dismiss backdrop clicks for native <dialog>
  [serviceDialog, schemeDialog, galleryDialog, adminLoginDialog, editListingDialog, deleteConfirmDialog]
    .filter(Boolean)
    .forEach((dialog) => {
      dialog.addEventListener("click", (event) => {
        if (event.target === dialog) {
          dialog.close();
        }
      });
    });

  // Copy phone number
  if (copyPhoneBtn) {
    copyPhoneBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(PHONE_DISPLAY);
        copyPhoneBtn.textContent = i18n[currentLang].copiedBtn;
        setTimeout(() => {
          copyPhoneBtn.textContent = i18n[currentLang].copyBtn;
        }, 2000);
      } catch {
        copyPhoneBtn.textContent = PHONE_DISPLAY;
      }
    });
  }

  // Contact form -> Netlify Database + WhatsApp pre-filled message
  if (contactForm) {
    contactForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      const name = document.getElementById("customer-name").value.trim();
      const phone = document.getElementById("customer-phone").value.trim();
      const serviceSelect = document.getElementById("service-select");
      const serviceType = serviceSelect.value;
      const serviceText = serviceSelect.options[serviceSelect.selectedIndex].textContent;
      const message = document.getElementById("customer-message").value.trim();

      if (!name || phone.length < 8 || !contactForm.checkValidity()) {
        formStatus.className = "form-status error";
        formStatus.textContent = i18n[currentLang].formError;
        contactForm.reportValidity();
        return;
      }

      const fullMsg = [
        "வணக்கம் கிராமத்து களம் (Gramathu Kalam)!",
        `பெயர் / Name: ${name}`,
        `தொலைபேசி / Phone: ${phone}`,
        `சேவை / Service: ${serviceText}`,
        message ? `விவரம் / Details: ${message}` : ""
      ]
        .filter(Boolean)
        .join("\n");

      const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(fullMsg)}`;
      const savePromise = fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, serviceType, message }),
        keepalive: true
      }).catch(() => null);

      const waWin = window.open(waUrl, "_blank");
      if (waWin) waWin.opener = null;

      let savedToDb = false;
      const res = await savePromise;
      savedToDb = Boolean(res && res.ok);

      formStatus.className = "form-status success";
      formStatus.textContent = savedToDb
        ? i18n[currentLang].contactDbSavedMsg
        : i18n[currentLang].formSuccess;
    });
  }

  // Public Barter Marketplace ("பொருட்கள் சந்தை") & Registration Workflow
  function setMarketplaceViewState(state, hasActiveFilters = false) {
    marketplaceState = state;
    if (marketplaceLoading) marketplaceLoading.hidden = state !== "loading";
    if (marketplaceError) marketplaceError.hidden = state !== "error";
    if (marketplaceEmpty) marketplaceEmpty.hidden = state !== "empty";
    if (marketplaceGrid) marketplaceGrid.hidden = state !== "ready";

    if (state === "empty" && marketplaceEmptyText) {
      marketplaceEmptyText.textContent = hasActiveFilters
        ? i18n[currentLang].mktNoMatchesText
        : i18n[currentLang].mktEmptyText;
      if (marketplaceClearEmptyBtn) {
        marketplaceClearEmptyBtn.hidden = !hasActiveFilters;
      }
    }
  }

  function populateDistrictOptions(listings) {
    if (!marketplaceDistrict) return;
    const prevValue = marketplaceDistrict.value || "all";
    const districts = new Set();

    listings.forEach((item) => {
      const dist = String(item.district || "").trim();
      if (dist) districts.add(dist);
    });

    marketplaceDistrict.replaceChildren();
    const allOpt = document.createElement("option");
    allOpt.value = "all";
    allOpt.dataset.i18n = "mktAllDists";
    allOpt.textContent = i18n[currentLang].mktAllDists;
    marketplaceDistrict.appendChild(allOpt);

    Array.from(districts)
      .sort((a, b) => a.localeCompare(b))
      .forEach((dist) => {
        const opt = document.createElement("option");
        opt.value = dist;
        opt.textContent = dist;
        marketplaceDistrict.appendChild(opt);
      });

    marketplaceDistrict.value = districts.has(prevValue) ? prevValue : "all";
  }

  function createSpecRow(label, value) {
    const row = document.createElement("div");
    row.className = "market-spec-row";
    const dt = document.createElement("dt");
    dt.textContent = label;
    const dd = document.createElement("dd");
    dd.textContent = value;
    row.append(dt, dd);
    return row;
  }

  function renderMarketplaceCards(listings, hasActiveFilters) {
    if (!marketplaceGrid) return;
    marketplaceGrid.replaceChildren();

    if (marketplaceCount) {
      marketplaceCount.textContent = `${i18n[currentLang].mktCountPrefix} ${listings.length}`;
    }

    if (listings.length === 0) {
      setMarketplaceViewState("empty", hasActiveFilters);
      return;
    }

    const dict = i18n[currentLang];
    listings.forEach((item) => {
      const card = document.createElement("article");
      card.className = "market-card";

      const badges = document.createElement("div");
      badges.className = "market-card-badges";

      const catBadge = document.createElement("span");
      catBadge.className = "market-cat-badge";
      catBadge.textContent = item.category || "தானியங்கள்";

      const modeBadge = document.createElement("span");
      modeBadge.className = "market-mode-badge";
      modeBadge.textContent = item.trade_mode || "பண்டமாற்று";

      badges.append(catBadge, modeBadge);

      const title = document.createElement("h3");
      title.className = "market-card-title";
      title.textContent = item.product_name;

      const desc = document.createElement("p");
      desc.className = "market-card-desc";
      desc.textContent = item.product_description || dict.mktDescFallback;

      const specs = document.createElement("dl");
      specs.className = "market-specs";

      const qtyText = `${item.quantity} ${item.unit} (${item.quality})`;
      const rateText =
        item.rate !== null && item.rate !== undefined && item.rate !== ""
          ? `₹${item.rate} / ${item.unit}`
          : dict.mktBarterRateFallback;
      const locationParts = [item.village, item.district].filter(Boolean);
      const locationText =
        locationParts.length > 0 ? locationParts.join(", ") : item.member_location;

      specs.append(
        createSpecRow(dict.mktQtyLabel, qtyText),
        createSpecRow(dict.mktPriceLabel, rateText),
        createSpecRow(dict.mktLocationLabel, locationText)
      );

      card.append(badges, title, desc, specs);

      if (item.exchange_item) {
        const exchangeBox = document.createElement("div");
        exchangeBox.className = "market-exchange-box";
        const exLabel = document.createElement("strong");
        exLabel.textContent = `${dict.mktExchangeLabel}: `;
        const exText = document.createTextNode(item.exchange_item);
        exchangeBox.append(exLabel, exText);
        card.appendChild(exchangeBox);
      }

      const foot = document.createElement("div");
      foot.className = "market-card-foot";

      const memberSpan = document.createElement("span");
      memberSpan.className = "market-member";
      memberSpan.textContent = item.member_name;

      const contactLink = document.createElement("a");
      contactLink.className = "btn btn-emerald market-contact-link";
      if (item.public_phone) {
        contactLink.href = `tel:${item.public_phone.replace(/\s+/g, "")}`;
        contactLink.textContent = `${dict.mktDirectCall}: ${item.public_phone}`;
      } else {
        const waMsg = `வணக்கம் கிராமத்து களம்! பொருட்கள் சந்தையில் "${item.product_name}" (${locationText}) பற்றித் தெரிந்துகொள்ள விரும்புகிறேன்.`;
        contactLink.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waMsg)}`;
        contactLink.target = "_blank";
        contactLink.rel = "noopener noreferrer";
        contactLink.textContent = dict.mktContactShop;
      }

      foot.append(memberSpan, contactLink);
      card.appendChild(foot);

      if (isAdminLoggedIn()) {
        const adminActions = document.createElement("div");
        adminActions.className = "market-admin-actions";

        const editBtn = document.createElement("button");
        editBtn.type = "button";
        editBtn.className = "btn btn-outline-emerald market-admin-btn";
        editBtn.dataset.adminAction = "edit";
        editBtn.textContent = dict.cardEditBtn;
        editBtn.addEventListener("click", () => openEditListingModal(item));

        const deleteBtn = document.createElement("button");
        deleteBtn.type = "button";
        deleteBtn.className = "btn btn-danger market-admin-btn";
        deleteBtn.dataset.adminAction = "delete";
        deleteBtn.textContent = dict.cardDeleteBtn;
        deleteBtn.addEventListener("click", () => openDeleteConfirmModal(item));

        adminActions.append(editBtn, deleteBtn);
        card.appendChild(adminActions);
      }

      marketplaceGrid.appendChild(card);
    });

    setMarketplaceViewState("ready", hasActiveFilters);
  }

  function applyMarketplaceFilters() {
    const query = (marketplaceSearch?.value || "").trim().toLowerCase();
    const category = marketplaceCategory?.value || "all";
    const district = marketplaceDistrict?.value || "all";
    const hasActiveFilters = Boolean(query) || category !== "all" || district !== "all";

    if (marketplaceResetBtn) {
      marketplaceResetBtn.hidden = !hasActiveFilters;
    }

    const filtered = allListings.filter((item) => {
      if (category !== "all" && item.category !== category) {
        return false;
      }
      const itemDistrict = String(item.district || "").trim();
      if (district !== "all" && itemDistrict.toLowerCase() !== district.toLowerCase()) {
        return false;
      }
      if (query) {
        const haystack = [
          item.product_name,
          item.product_description,
          item.category,
          item.village,
          item.district,
          item.member_location,
          item.exchange_item
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        return haystack.includes(query);
      }
      return true;
    });

    renderMarketplaceCards(filtered, hasActiveFilters);
  }

  async function loadMarketplaceListings() {
    setMarketplaceViewState("loading");
    if (marketplaceCount) marketplaceCount.textContent = "";

    try {
      const headers = { Accept: "application/json" };
      if (adminPassword) {
        headers["x-admin-password"] = adminPassword;
      }
      const res = await fetch("/api/barter-listings", { headers });
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      const data = await res.json();
      allListings = Array.isArray(data.listings) ? data.listings : [];
      populateDistrictOptions(allListings);
      applyMarketplaceFilters();
    } catch {
      allListings = [];
      setMarketplaceViewState("error");
    }
  }

  function logoutAdmin() {
    adminPassword = "";
    try {
      sessionStorage.removeItem(ADMIN_STORAGE_KEY);
    } catch {}
    syncAdminUI();
    loadMarketplaceListings();
  }

  function openEditListingModal(item) {
    if (!editListingDialog || !editListingForm) return;
    editListingStatus.textContent = "";
    editListingStatus.className = "form-status";

    document.getElementById("edit-listing-id").value = String(item.id);
    document.getElementById("edit-member-name").value = item.member_name || "";
    document.getElementById("edit-member-phone").value = item.admin_phone || item.public_phone || "";
    document.getElementById("edit-village").value = item.village || "";
    document.getElementById("edit-district").value = item.district || "";
    document.getElementById("edit-phone-consent").checked = Boolean(item.share_phone_consent);

    document.getElementById("edit-product-name").value = item.product_name || "";
    const editCat = document.getElementById("edit-category");
    editCat.value = item.category || "தானியங்கள்";
    document.getElementById("edit-description").value = item.product_description || "";

    const editQual = document.getElementById("edit-quality");
    const qualVal = item.quality || "முதல் தரம்";
    const matchingQual = Array.from(editQual.options).find(
      (opt) => opt.value === qualVal || opt.textContent === qualVal
    );
    editQual.value = matchingQual ? matchingQual.value : "முதல் தரம்";

    document.getElementById("edit-rate").value =
      item.rate !== null && item.rate !== undefined ? String(item.rate) : "";
    document.getElementById("edit-qty").value =
      item.quantity !== null && item.quantity !== undefined ? String(item.quantity) : "";

    const editUnit = document.getElementById("edit-unit");
    const unitVal = item.unit || "கிலோ";
    const matchingUnit = Array.from(editUnit.options).find(
      (opt) => opt.value === unitVal || opt.textContent === unitVal
    );
    editUnit.value = matchingUnit ? matchingUnit.value : "கிலோ";

    document.getElementById("edit-exchange").value = item.exchange_item || "";

    const modeVal = item.trade_mode || "பண்டமாற்று";
    document.querySelectorAll('input[name="editTradeMode"]').forEach((radio) => {
      radio.checked = radio.value === modeVal;
    });

    editListingDialog.showModal();
  }

  function openDeleteConfirmModal(item) {
    if (!deleteConfirmDialog) return;
    pendingDeleteId = item.id;
    deleteListingStatus.textContent = "";
    deleteListingStatus.className = "form-status";
    const loc = [item.village, item.district].filter(Boolean).join(", ") || item.member_location;
    deleteTargetName.textContent = `${item.product_name} — ${item.member_name} (${loc})`;
    deleteConfirmDialog.showModal();
  }

  function resetMarketplaceFilters() {
    if (marketplaceSearch) marketplaceSearch.value = "";
    if (marketplaceCategory) marketplaceCategory.value = "all";
    if (marketplaceDistrict) marketplaceDistrict.value = "all";
    applyMarketplaceFilters();
  }

  function getBarterPayload() {
    const memberName = document.getElementById("barter-name").value.trim();
    const memberPhone = document.getElementById("barter-phone").value.trim();
    const village = document.getElementById("barter-village").value.trim();
    const district = document.getElementById("barter-district").value.trim();
    const memberLocation = [village, district].filter(Boolean).join(", ");
    const sharePhoneConsent = Boolean(document.getElementById("barter-phone-consent")?.checked);
    const productName = document.getElementById("barter-product").value.trim();
    const categoryEl = document.getElementById("barter-category");
    const category = categoryEl ? categoryEl.value : "தானியங்கள்";
    const productDescription = document.getElementById("barter-description")?.value.trim() || "";
    const qualityEl = document.getElementById("barter-quality");
    const quality = qualityEl.options[qualityEl.selectedIndex].textContent;
    const qty = document.getElementById("barter-qty").value.trim();
    const unitEl = document.getElementById("barter-unit");
    const unit = unitEl.options[unitEl.selectedIndex].textContent;
    const rate = document.getElementById("barter-rate").value.trim();
    const exchangeItem = document.getElementById("barter-exchange").value.trim();
    const tradeRadio = document.querySelector('input[name="tradeMode"]:checked');
    const tradeMode = tradeRadio ? tradeRadio.value : "பண்டமாற்று";
    const tradeModeLabel = tradeRadio
      ? tradeRadio.parentElement.querySelector("span").textContent
      : tradeMode;

    const phoneDigits = memberPhone.replace(/\D/g, "");
    const valid =
      memberName.length > 0 &&
      phoneDigits.length >= 8 &&
      phoneDigits.length <= 15 &&
      village.length > 0 &&
      district.length > 0 &&
      productName.length > 0 &&
      Number(qty) > 0;

    const hasAnyValue = Boolean(
      memberName ||
      memberPhone ||
      village ||
      district ||
      productName ||
      productDescription ||
      qty ||
      rate ||
      exchangeItem
    );

    const summary = [
      "பண்டமாற்று வணிகம் — உறுப்பினர் பதிவு",
      "கிராமத்து களம்",
      "",
      "1. உறுப்பினர் விவரம்:",
      `• பெயர்: ${memberName || "-"}`,
      `• தொடர்பு எண்: ${memberPhone || "-"}`,
      `• ஊர்: ${village || "-"}`,
      `• மாவட்டம்: ${district || "-"}`,
      `• சந்தையில் எண் காட்ட சம்மதம்: ${sharePhoneConsent ? "ஆம்" : "இல்லை"}`,
      "",
      "2. பொருள் விவரம்:",
      `• பொருளின் பெயர்: ${productName || "-"}`,
      `• வகை: ${category}`,
      productDescription ? `• விளக்கம்: ${productDescription}` : "",
      `• தரம்: ${quality}`,
      `• அளவு: ${qty ? `${qty} ${unit}` : "-"}`,
      `• விலை: ${rate ? `₹${rate} / ${unit}` : "பண்டமாற்று பரிமாற்றம்"}`,
      `• மாற்றாகத் தேவைப்படும் பொருள்: ${exchangeItem || "-"}`,
      `• வணிக முறை: ${tradeModeLabel}`
    ]
      .filter(Boolean)
      .join("\n");

    const record = {
      memberName,
      memberPhone,
      memberLocation,
      village,
      district,
      sharePhoneConsent,
      productName,
      productDescription: productDescription || null,
      category,
      quality,
      quantity: qty,
      unit,
      rate: rate || null,
      exchangeItem: exchangeItem || null,
      tradeMode
    };

    return { valid, hasAnyValue, summary, record };
  }

  async function copyTextWithFallback(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {
        // Fallback below for non-HTTPS or restricted clipboard contexts
      }
    }

    const helper = document.createElement("textarea");
    helper.value = text;
    helper.setAttribute("readonly", "");
    helper.style.position = "fixed";
    helper.style.top = "-9999px";
    helper.style.left = "-9999px";
    helper.style.opacity = "0";
    document.body.appendChild(helper);

    try {
      helper.focus();
      helper.select();
      helper.setSelectionRange(0, text.length);
      return document.execCommand("copy");
    } catch {
      return false;
    } finally {
      document.body.removeChild(helper);
    }
  }

  function renderWhatsAppFallback(statusEl, prefixText, waUrl, linkText) {
    statusEl.replaceChildren();
    statusEl.appendChild(document.createTextNode(`${prefixText} `));
    const link = document.createElement("a");
    link.href = waUrl;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = linkText;
    link.style.fontWeight = "700";
    link.style.textDecoration = "underline";
    statusEl.appendChild(link);
  }

  document.querySelectorAll("[data-focus-barter]").forEach((link) => {
    link.addEventListener("click", () => {
      setTimeout(() => {
        const input = document.getElementById("barter-name");
        if (input) input.focus({ preventScroll: true });
      }, 450);
    });
  });

  if (marketplaceSearch) {
    marketplaceSearch.addEventListener("input", applyMarketplaceFilters);
  }
  if (marketplaceCategory) {
    marketplaceCategory.addEventListener("change", applyMarketplaceFilters);
  }
  if (marketplaceDistrict) {
    marketplaceDistrict.addEventListener("change", applyMarketplaceFilters);
  }
  if (marketplaceResetBtn) {
    marketplaceResetBtn.addEventListener("click", resetMarketplaceFilters);
  }
  if (marketplaceClearEmptyBtn) {
    marketplaceClearEmptyBtn.addEventListener("click", resetMarketplaceFilters);
  }
  if (marketplaceRefreshBtn) {
    marketplaceRefreshBtn.addEventListener("click", loadMarketplaceListings);
  }
  if (marketplaceRetryBtn) {
    marketplaceRetryBtn.addEventListener("click", loadMarketplaceListings);
  }

  if (copyBarterBtn && barterForm) {
    copyBarterBtn.addEventListener("click", async () => {
      const { hasAnyValue, summary } = getBarterPayload();
      if (!hasAnyValue) {
        barterStatus.className = "form-status error";
        barterStatus.textContent = i18n[currentLang].bErrEmptyCopy;
        const firstInput = document.getElementById("barter-name");
        if (firstInput) firstInput.focus();
        return;
      }

      barterPreview.textContent = summary;
      barterPreview.hidden = false;

      const copied = await copyTextWithFallback(summary);
      if (copied) {
        barterStatus.className = "form-status success";
        barterStatus.textContent = i18n[currentLang].bCopiedMsg;
      } else {
        barterStatus.className = "form-status error";
        barterStatus.textContent = i18n[currentLang].bCopyFailMsg;
      }
    });
  }

  if (barterForm) {
    barterForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      const { valid, summary, record } = getBarterPayload();
      if (!valid) {
        barterStatus.className = "form-status error";
        barterStatus.textContent = i18n[currentLang].bErrRequired;
        barterForm.reportValidity();
        return;
      }

      barterPreview.textContent = summary;
      barterPreview.hidden = false;

      const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(summary)}`;
      // Start DB save immediately without awaiting so window.open remains synchronous in the click/submit turn
      const savePromise = fetch("/api/barter-listings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(record),
        keepalive: true
      });

      const waWin = window.open(waUrl, "_blank");
      if (waWin) waWin.opener = null;

      let savedToDb = false;
      let dbErrorMessage = "";
      try {
        const res = await savePromise;
        if (res.ok) {
          savedToDb = true;
          await loadMarketplaceListings();
        } else {
          const errBody = await res.json().catch(() => null);
          dbErrorMessage = errBody?.error || `HTTP ${res.status}`;
        }
      } catch (err) {
        dbErrorMessage = err instanceof Error ? err.message : "Network error";
      }

      if (!waWin) {
        barterStatus.className = savedToDb ? "form-status success" : "form-status error";
        const prefix = savedToDb
          ? `${i18n[currentLang].bDbSavedMsg} ${i18n[currentLang].bWaBlockedPrefix}`
          : i18n[currentLang].bWaBlockedPrefix;
        renderWhatsAppFallback(
          barterStatus,
          prefix,
          waUrl,
          i18n[currentLang].bWaOpenLink
        );
        return;
      }

      if (savedToDb) {
        barterStatus.className = "form-status success";
        barterStatus.textContent = i18n[currentLang].bDbSavedMsg;
      } else {
        barterStatus.className = "form-status error";
        barterStatus.textContent = dbErrorMessage
          ? `${i18n[currentLang].bDbFailWaOkMsg} (${dbErrorMessage})`
          : i18n[currentLang].bDbFailWaOkMsg;
      }
    });
  }

  // Admin Login, Edit & Delete Handlers
  if (footerAdminBtn) {
    footerAdminBtn.addEventListener("click", () => {
      if (isAdminLoggedIn()) {
        logoutAdmin();
        return;
      }
      if (adminLoginStatus) {
        adminLoginStatus.textContent = "";
        adminLoginStatus.className = "form-status";
      }
      if (adminPasswordInput) adminPasswordInput.value = "";
      adminLoginDialog?.showModal();
      setTimeout(() => adminPasswordInput?.focus(), 50);
    });
  }

  if (adminLogoutBarBtn) {
    adminLogoutBarBtn.addEventListener("click", logoutAdmin);
  }

  document.getElementById("close-admin-login-dialog")?.addEventListener("click", () => {
    adminLoginDialog?.close();
  });
  document.getElementById("admin-login-cancel")?.addEventListener("click", () => {
    adminLoginDialog?.close();
  });

  if (adminLoginForm) {
    adminLoginForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      const pw = (adminPasswordInput?.value || "").trim();
      if (!pw) {
        adminLoginStatus.className = "form-status error";
        adminLoginStatus.textContent = i18n[currentLang].adminErrEmpty;
        adminPasswordInput?.focus();
        return;
      }

      try {
        const res = await fetch("/api/admin-verify", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ password: pw })
        });
        if (!res.ok) {
          adminLoginStatus.className = "form-status error";
          adminLoginStatus.textContent = i18n[currentLang].adminWrongPw;
          adminPasswordInput?.select();
          return;
        }
        adminPassword = pw;
        try {
          sessionStorage.setItem(ADMIN_STORAGE_KEY, pw);
        } catch {}
        syncAdminUI();
        adminLoginDialog?.close();
        await loadMarketplaceListings();
      } catch {
        adminLoginStatus.className = "form-status error";
        adminLoginStatus.textContent = i18n[currentLang].adminNetworkErr;
      }
    });
  }

  document.getElementById("close-edit-listing-dialog")?.addEventListener("click", () => {
    editListingDialog?.close();
  });
  document.getElementById("cancel-edit-listing-btn")?.addEventListener("click", () => {
    editListingDialog?.close();
  });

  if (editListingForm) {
    editListingForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      const id = Number(document.getElementById("edit-listing-id").value);
      const memberName = document.getElementById("edit-member-name").value.trim();
      const memberPhone = document.getElementById("edit-member-phone").value.trim();
      const village = document.getElementById("edit-village").value.trim();
      const district = document.getElementById("edit-district").value.trim();
      const sharePhoneConsent = Boolean(document.getElementById("edit-phone-consent").checked);
      const productName = document.getElementById("edit-product-name").value.trim();
      const category = document.getElementById("edit-category").value;
      const productDescription = document.getElementById("edit-description").value.trim();
      const quality = document.getElementById("edit-quality").value;
      const rate = document.getElementById("edit-rate").value.trim();
      const quantity = document.getElementById("edit-qty").value.trim();
      const unit = document.getElementById("edit-unit").value;
      const exchangeItem = document.getElementById("edit-exchange").value.trim();
      const tradeRadio = document.querySelector('input[name="editTradeMode"]:checked');
      const tradeMode = tradeRadio ? tradeRadio.value : "பண்டமாற்று";

      const phoneDigits = memberPhone.replace(/\D/g, "");
      if (
        !id ||
        !memberName ||
        phoneDigits.length < 8 ||
        phoneDigits.length > 15 ||
        !village ||
        !district ||
        !productName ||
        Number(quantity) <= 0
      ) {
        editListingStatus.className = "form-status error";
        editListingStatus.textContent = i18n[currentLang].editErrRequired;
        editListingForm.reportValidity();
        return;
      }

      try {
        const res = await fetch("/api/barter-listings", {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            "x-admin-password": adminPassword
          },
          body: JSON.stringify({
            id,
            memberName,
            memberPhone,
            memberLocation: `${village}, ${district}`,
            village,
            district,
            sharePhoneConsent,
            productName,
            productDescription: productDescription || null,
            category,
            quality,
            quantity,
            unit,
            rate: rate || null,
            exchangeItem: exchangeItem || null,
            tradeMode
          })
        });

        if (res.status === 401) {
          logoutAdmin();
          editListingDialog?.close();
          return;
        }
        if (!res.ok) {
          const errBody = await res.json().catch(() => null);
          editListingStatus.className = "form-status error";
          editListingStatus.textContent = errBody?.error || `HTTP ${res.status}`;
          return;
        }

        editListingDialog?.close();
        await loadMarketplaceListings();
      } catch {
        editListingStatus.className = "form-status error";
        editListingStatus.textContent = i18n[currentLang].adminNetworkErr;
      }
    });
  }

  document.getElementById("close-delete-dialog")?.addEventListener("click", () => {
    deleteConfirmDialog?.close();
  });
  document.getElementById("cancel-delete-btn")?.addEventListener("click", () => {
    deleteConfirmDialog?.close();
  });

  if (confirmDeleteBtn) {
    confirmDeleteBtn.addEventListener("click", async () => {
      if (!pendingDeleteId) return;
      try {
        const res = await fetch(`/api/barter-listings?id=${encodeURIComponent(pendingDeleteId)}`, {
          method: "DELETE",
          headers: { "x-admin-password": adminPassword }
        });
        if (res.status === 401) {
          logoutAdmin();
          deleteConfirmDialog?.close();
          return;
        }
        if (!res.ok) {
          const errBody = await res.json().catch(() => null);
          deleteListingStatus.className = "form-status error";
          deleteListingStatus.textContent = errBody?.error || `HTTP ${res.status}`;
          return;
        }
        pendingDeleteId = null;
        deleteConfirmDialog?.close();
        await loadMarketplaceListings();
      } catch {
        deleteListingStatus.className = "form-status error";
        deleteListingStatus.textContent = i18n[currentLang].adminNetworkErr;
      }
    });
  }

  // Restore saved admin session if still valid
  (async function restoreAdminSession() {
    let saved = "";
    try {
      saved = sessionStorage.getItem(ADMIN_STORAGE_KEY) || "";
    } catch {}

    if (saved) {
      try {
        const res = await fetch("/api/admin-verify", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ password: saved })
        });
        if (res.ok) {
          adminPassword = saved;
        } else {
          sessionStorage.removeItem(ADMIN_STORAGE_KEY);
        }
      } catch {}
    }
    syncAdminUI();
    await loadMarketplaceListings();
  })();

  // Scroll reveal animation respecting prefers-reduced-motion
  const revealItems = document.querySelectorAll(".reveal");
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReduced || !("IntersectionObserver" in window)) {
    revealItems.forEach((el) => el.classList.add("is-visible"));
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealItems.forEach((el) => observer.observe(el));
  }
})();
