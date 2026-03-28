export type Language = "en" | "am" | "om";

export const languages: {
  code: Language;
  name: string;
  nativeName: string;
  flag: string;
}[] = [
  { code: "en", name: "English", nativeName: "English", flag: "🇬🇧" },
  { code: "am", name: "Amharic", nativeName: "አማርኛ", flag: "🇪🇹" },
  { code: "om", name: "Afaan Oromo", nativeName: "Afaan Oromoo", flag: "🇪🇹" },
];

export const translations = {
  // App
  "app.name": {
    en: "CropCare",
    am: "ክሮፕኬር",
    om: "CropCare",
  },
  "app.tagline": {
    en: "AI-Powered Crop Disease Detection for Ethiopian Farmers",
    am: "ለኢትዮጵያ አርሶ አደሮች በሰው ሰራሽ አስተውሎት የሚሰራ የሰብል በሽታ መለያ ሥርዓት",
    om: "Sirna Adda Baasuu Dhukkuba Midhaanii Sammuu Nam-tolcheen Hojjetu Qonnaan Bultootaa Itoophiyaatiif",
  },
  "app.offlineReady": {
    en: "Offline Ready",
    am: "ያለ ኢንተርኔት ዝግጁ",
    om: "Toora Malee Qophii",
  },
  "app.title": {
    en: "CropCare AI",
    am: "ክሮፕኬር AI",
    om: "CropCare AI",
  },
  "app.subtitle": {
    en: "Instant Crop Disease Diagnosis",
    am: "ፈጣን የሰብል በሽታ ምርመራ",
    om: "Qorannoo Dhukkuba Midhaanii Battalaa",
  },

  // Navigation
  "nav.home": { en: "Home", am: "መነሻ ገጽ", om: "Fuula Jalqabaa" },
  "nav.dashboard": { en: "Advisory", am: "ምክር", om: "Gorsa" },
  "nav.diagnose": { en: "Diagnose", am: "ምርመራ", om: "Qorannoo" },
  "nav.history": { en: "History", am: "ታሪክ", om: "Seenaa" },
  "nav.profile": { en: "Profile", am: "መገለጫ", om: "Eenyummaa" },
  "nav.settings": { en: "Settings", am: "ቅንብሮች", om: "Sajoo" },
  "nav.crops": {
    en: "My Crops",
    am: "ሰብሎቼ",
    om: "Midhaan Koo",
  },
  "nav.tips": {
    en: "Tips",
    am: "ምክሮች",
    om: "Gorsa",
  },
  "nav.scan": { en: "Scan", am: "ስካን", om: "Skaanii" },
  "nav.library": {
    en: "Library",
    am: "መጽሐፍ ቤት",
    om: "Kitaabaa",
  },

  "settings.language": {
    en: "Language",
    am: "ቋንቋ",
    om: "Afaan",
  },

  // Home Page
  "home.welcomeBack": {
    en: "Welcome back",
    am: "እንኳን ደህና መጡ",
    om: "Baga nagaan dhufte",
  },
  "home.hero.scanHeadline": {
    en: "Scan Crop Disease Instantly",
    am: "የሰብል በሽታ ወዲያውኑ ይቃኙ",
    om: "Dhukkuba Midhaanii Battalumatti Adda Baasi",
  },
  "home.startNewScan": {
    en: "Start New Scan",
    am: "አዲስ ምርመራ ጀምር",
    om: "Skaanii Haaraa Jalqabi",
  },
  "home.fieldSyncs": {
    en: "Recent Field Syncs",
    am: "የቅርብ ጊዜ ምርመራዎች",
    om: "Walitti Qabsiisaa Dhiyoo",
  },
  "home.status.aiActive": {
    en: "AI ready",
    am: "AI ዝግጁ",
    om: "AI Qophaa'ee",
  },
  "home.status.pro": {
    en: "Pro",
    am: "ፕሮ",
    om: "Pro",
  },
  "home.status.active": {
    en: "Active",
    am: "ንቁ",
    om: "Aktivii",
  },
  "home.cropLibrary": {
    en: "Crop Library",
    am: "የሰብል ቤተ መጽሐፍት",
    om: "Kitaabaa Midhaanii",
  },
  "home.cropLibraryDesc": {
    en: "Your crops and farm profile",
    am: "ሰብሎችዎ እና የእርሻ መገለጫ",
    om: "Midhaan fi ibsa qonnaa keessan",
  },
  "home.cachedBadge": {
    en: "Cached",
    am: "በካሽ",
    om: "Kaashii",
  },

  "home.hero.title": {
    en: "Protect Your Crops with AI",
    am: "ሰብልዎን በሰው ሰራሽ አስተውሎት ይጠብቁ",
    om: "Midhaan Keessan Sammuu Nam-tolcheen Eegaa",
  },
  "home.hero.subtitle": {
    en: "Take a photo of your crop and get instant disease detection with treatment recommendations - works completely offline",
    am: "የሰብልዎን ፎቶ ያንሱ፣ የበሽታ ምርመራ እና የህክምና ምክር ወዲያውኑ ያግኙ - ያለ ኢንተርኔት ሙሉ በሙሉ ይሰራል",
    om: "Suuraa midhaan keessanii kaasaa adda baasuu dhukkubaa fi gorsa wal'aansaa battalumatti argadhaa - guutummaatti toora malee hojjeta",
  },
  "home.cta.start": { en: "Get Started", am: "ጀምር", om: "Jalqabi" },
  "home.cta.diagnose": {
    en: "Diagnose Crop",
    am: "ሰብል ይመርምሩ",
    om: "Midhaan Qoradhu",
  },
  "home.greeting.morning": {
    en: "Good Morning",
    am: "እንደምን አደሩ",
    om: "Akkam Bultan",
  },
  "home.greeting.afternoon": {
    en: "Good Afternoon",
    am: "እንደምን ከረሙ",
    om: "Akkam Ooltan",
  },
  "home.greeting.evening": {
    en: "Good Evening",
    am: "እንደምን አመሹ",
    om: "Akkam Galgaleeffattan",
  },
  "home.user.farmer": { en: "Farmer", am: "አርሶ አደር", om: "Qonnaan Bulaa" },
  "home.weather": { en: "Weather", am: "የአየር ሁኔታ", om: "Haala Qilleensaa" },
  "home.system": { en: "System", am: "ስርዓት", om: "Sirna" },
  "home.tapToStart": {
    en: "Tap to start diagnosis",
    am: "ምርመራ ለመጀመር ይጫኑ",
    om: "Qorannoo jalqabuuf tuqi",
  },
  "home.explore": { en: "Explore", am: "ያስሱ", om: "Qoradhu" },
  "home.recent": {
    en: "Recent Diagnoses",
    am: "የቅርብ ጊዜ ምርመራዎች",
    om: "Qorannoo Dhiyoo",
  },
  "home.viewHistory": {
    en: "View History",
    am: "ታሪክ ይመልከቱ",
    om: "Seenaa Ilaali",
  },
  "home.checkPast": {
    en: "Check your past diagnoses",
    am: "ያለፉ ምርመራዎችዎን ይመልከቱ",
    om: "Qorannoo keessan darbe ilaalaa",
  },
  "home.cta.install": { en: "Install App", am: "አፕ ይጫኑ", om: "Appii Buusi" },
  "home.installed": {
    en: "App Installed",
    am: "አፕ ተጭኗል",
    om: "Appiin Bu'eera",
  },
  "home.poweredBy": { en: "Powered by AI", am: "በAI ይሰራል", om: "AI'n Hojjeta" },
  "home.worksOffline": {
    en: "Works Offline",
    am: "ያለ ኢንተርኔት ይሰራል",
    om: "Toora Malee Hojjeta",
  },
  "home.feature.offline": {
    en: "Works Offline",
    am: "ያለ ኢንተርኔት ይሰራል",
    om: "Toora Malee Hojjeta",
  },
  "home.feature.free": {
    en: "Free to Use",
    am: "በነፃ ይጠቀሙ",
    om: "Bilisaan Fayyadamaa",
  },
  "home.feature.fast": {
    en: "Instant Results",
    am: "ፈጣን ውጤት",
    om: "Bu'aa Battalaa",
  },
  "home.howItWorks": {
    en: "How It Works",
    am: "እንዴት እንደሚሰራ",
    om: "Akkamiin Akka Hojjetu",
  },
  "home.step.photo": { en: "Take Photo", am: "ፎቶ ያንሱ", om: "Suuraa Kaasi" },
  "home.step.ai": { en: "AI Analysis", am: "የAI ትንተና", om: "Xiinxala AI" },
  "home.step.advice": { en: "Get Advice", am: "ምክር ያግኙ", om: "Gorsa Argadhu" },

  // Farmer Profile
  "profile.title": {
    en: "Farmer Profile",
    am: "የአርሶ አደር መገለጫ",
    om: "Eenyummaa Qonnaan Bulaa",
  },
  "profile.step.info": {
    en: "Your Information",
    am: "የእርስዎ መረጃ",
    om: "Odeeffannoo Keessan",
  },
  "profile.step.farm": {
    en: "Farm Details",
    am: "የእርሻ ዝርዝር",
    om: "Ibsa Qonnaa",
  },
  "profile.step.climate": {
    en: "Climate Context",
    am: "የአየር ንብረት ሁኔታ",
    om: "Haala Qilleensaa",
  },
  "profile.name": { en: "Full Name", am: "ሙሉ ስም", om: "Maqaa Guutuu" },
  "profile.phone": {
    en: "Phone Number (Optional)",
    am: "ስልክ ቁጥር (አማራጭ)",
    om: "Lakk. Bilbilaa (Dirqama miti)",
  },
  "profile.region": { en: "Region", am: "ክልል", om: "Naannoo" },
  "profile.zone": { en: "Zone/Woreda", am: "ዞን/ወረዳ", om: "Godina/Aanaa" },
  "profile.village": {
    en: "Village (Optional)",
    am: "መንደር (አማራጭ)",
    om: "Ganda (Dirqama miti)",
  },
  "profile.crop": { en: "Crop Type", am: "የሰብል ዓይነት", om: "Gosa Midhaanii" },
  "profile.stage": {
    en: "Growth Stage",
    am: "የዕድገት ደረጃ",
    om: "Sadarkaa Guddina",
  },
  "profile.farmSize": { en: "Farm Size", am: "የእርሻ ስፋት", om: "Bal'ina Qonnaa" },
  "profile.irrigation": { en: "Irrigation", am: "መስኖ", om: "Jallisii" },
  "profile.rainfall": {
    en: "Recent Rainfall",
    am: "የቅርብ ጊዜ ዝናብ",
    om: "Rooba Dhiyoo",
  },
  "profile.temperature": {
    en: "Temperature Trend",
    am: "የሙቀት አዝማሚያ",
    om: "Adeemsa Ho'a",
  },
  "profile.season": {
    en: "Current Season",
    am: "አሁን ያለው ወቅት",
    om: "Yeroo Ammaa",
  },
  "profile.save": {
    en: "Save Profile",
    am: "መገለጫ ያስቀምጡ",
    om: "Eenyummaa Kuusi",
  },
  "profile.next": { en: "Next", am: "ቀጣይ", om: "Itti Aanee" },
  "profile.back": { en: "Back", am: "ተመለስ", om: "Duuba" },

  // Diagnosis
  "diagnose.title": {
    en: "Crop Diagnosis",
    am: "የሰብል ምርመራ",
    om: "Qorannoo Midhaanii",
  },
  "diagnose.subtitle": {
    en: "Take a photo of your crop to detect diseases instantly.",
    am: "የሰብልዎን ፎቶ በማንሳት በሽታውን ወዲያውኑ ይለዩ።",
    om: "Suuraa midhaan keessanii kaasuun dhukkuba battalumatti adda baasaa.",
  },
  "diagnose.upload": {
    en: "Upload or Take Photo",
    am: "ፎቶ ያስገቡ ወይም ያንሱ",
    om: "Suuraa Olkaa'i ykn Kaasi",
  },
  "diagnose.uploadLabel": {
    en: "Upload crop leaf image",
    am: "የሰብል ቅጠል ምስል ያስገቡ",
    om: "Suuraa baala midhaanii olkaa'i",
  },
  "diagnose.uploadNote": {
    en: "For prototype reliability, image upload is used instead of live camera.",
    am: "ለፕሮቶታይፕ አስተማማኝነት፣ ከቀጥታ ካሜራ ይልቅ ምስል ማስገባት ጥቅም ላይ ይውላል።",
    om: "Amanamummaa pirotootaayipiidhaaf, kaameeraa kallattii irra suuraa olkaa'uutti fayyadamama.",
  },
  "diagnose.dropzone": {
    en: "Drag and drop or click to select (.jpg, .png)",
    am: "ጎትተው ጣል ያድርጉ ወይም ለመምረጥ ይጫኑ (.jpg, .png)",
    om: "Harkisii gadi dhiisi ykn filuudhaaf tuqi (.jpg, .png)",
  },
  "diagnose.camera": {
    en: "Use Camera",
    am: "ካሜራ ተጠቀም",
    om: "Kaameeraa Fayyadami",
  },
  "diagnose.analyze": {
    en: "Analyze Crop",
    am: "ሰብል ይተንትኑ",
    om: "Midhaan Xiinxali",
  },
  "diagnose.analyzing": {
    en: "Analyzing...",
    am: "በመተንተን ላይ...",
    om: "Xiinxalaa jira...",
  },
  "diagnose.loading": {
    en: "Loading AI Model...",
    am: "የAI ሞዴል በመጫን ላይ...",
    om: "Moodeela AI fe'aa jira...",
  },
  "diagnose.modelReady": {
    en: "AI Model Ready",
    am: "የAI ሞዴል ዝግጁ ነው",
    om: "Moodeelni AI Qophii dha",
  },
  "diagnose.modelError": {
    en: "Model failed to load",
    am: "ሞዴል መጫን አልተሳካም",
    om: "Moodeela fe'uun hin dandeenye",
  },
  "diagnose.invalidFile": {
    en: "Please upload an image file (.jpg, .png)",
    am: "እባክዎን የምስል ፋይል ያስገቡ (.jpg, .png)",
    om: "Maaloo faayilii suuraa olkaa'i (.jpg, .png)",
  },
  "diagnose.changeImage": {
    en: "Change Image",
    am: "ምስል ይቀይሩ",
    om: "Suuraa Jijjiiri",
  },
  "diagnose.ready": { en: "Ready", am: "ዝግጁ", om: "Qophii" },
  "diagnose.tip": {
    en: "For best results, take a clear photo of the affected leaf in good lighting. Include both healthy and affected areas if possible.",
    am: "ለተሻለ ውጤት፣ የተጎዳውን ቅጠል በጥሩ ብርሃን ግልጽ ፎቶ ያንሱ። ከተቻለ ጤናማ እና የተጎዱ ቦታዎችን ያካትቱ።",
    om: "Bu'aa gaariidhaaf, suuraa ifa ta'e baala miidhame ibsaa gaarii keessatti kaasi. Yoo danda'ame naannoo fayyaa fi miidhame dabalata.",
  },
  "diagnose.tapToStart": {
    en: "Tap to start diagnosis",
    am: "ምርመራ ለመጀመር ይጫኑ",
    om: "Qorannoo jalqabuuf tuqi",
  },
  "diagnose.notPlantError": {
    en: "Please upload a clear plant/leaf image",
    am: "እባክዎን ግልጽ የተክል/ቅጠል ምስል ያስገቡ",
    om: "Maaloo suuraa biqiltuu/baala ifa ta'e olkaa'i",
  },
  "diagnose.notImageError": {
    en: "Please upload an image file",
    am: "እባክዎን የምስል ፋይል ያስገቡ",
    om: "Maaloo faayilii suuraa olkaa'i",
  },

  // Results
  "results.title": {
    en: "Diagnosis Results",
    am: "የምርመራ ውጤቶች",
    om: "Bu'aa Qorannoo",
  },
  "results.cropIntro": {
    en: "We checked your crop image",
    am: "የሰብል ምስልዎን አረጋግጠናል",
    om: "Suuraa midhaan keessanii ilaalleerra",
  },
  "results.foundProblem": {
    en: "We found a problem",
    am: "ችግር አግኝተናል",
    om: "Rakkoo arganne",
  },
  "results.noProblems": {
    en: "Good news! Your plant looks healthy",
    am: "ጥሩ ዜና! ተክልዎ ጤናማ ይመስላል",
    om: "Oduu gaarii! Biqiltuun keessan fayyaa fakkaata",
  },
  "results.disease": {
    en: "Problem Found",
    am: "የተገኘው ችግር",
    om: "Rakkoo Argame",
  },
  "results.confidence": {
    en: "How sure we are",
    am: "የእርግጠኝነት መጠን",
    om: "Hangam mirkaneeffanne",
  },
  "results.severity": {
    en: "How serious",
    am: "የከባድነት ደረጃ",
    om: "Hangam cimaa",
  },
  "results.recommendation": {
    en: "What to do",
    am: "ምን ማድረግ እንዳለብዎ",
    om: "Maal gochuu akka qabdu",
  },
  "results.treatment": {
    en: "How to treat it",
    am: "እንዴት እንደሚታከም",
    om: "Akkamiin wal'aanuun akka danda'amu",
  },
  "results.localRemedy": {
    en: "Home remedies you can try",
    am: "ቤት ውስጥ ሊሞክሩዋቸው የሚችሉ መድኃኒቶች",
    om: "Qoricha mana keessaa yaaluu dandeessan",
  },
  "results.prevention": {
    en: "How to stop it from coming back",
    am: "እንዳይመለስ እንዴት እንደሚከላከሉ",
    om: "Akka hin deebineef akkamiin ittisan",
  },
  "results.context": {
    en: "Your farm info",
    am: "የእርሻዎ መረጃ",
    om: "Odeeffannoo qonnaa keessanii",
  },
  "results.save": { en: "Save", am: "አስቀምጥ", om: "Kuusi" },
  "results.new": {
    en: "Check Another Plant",
    am: "ሌላ ተክል ይመርምሩ",
    om: "Biqiltuu Biraa Ilaali",
  },
  "results.aiAnalysis": {
    en: "AI checked",
    am: "AI አረጋግጧል",
    om: "AI ilaalee jira",
  },
  "results.detectedAs": {
    en: "Detected as",
    am: "ተገኝቷል",
    om: "Akka...tti argame",
  },
  "results.plantType": { en: "Plant", am: "ተክል", om: "Biqiltuu" },
  "results.affectedBy": {
    en: "The plant is affected by",
    am: "ተክሉ በሚከተለው ተጎድቷል",
    om: "Biqiltuun kanaan miidhameera",
  },
  "results.noDataTitle": {
    en: "No diagnosis data",
    am: "የምርመራ መረጃ የለም",
    om: "Odeeffannoo qorannoo hin jiru",
  },
  "results.noDataBody": {
    en: "Please start a new analysis to see results.",
    am: "ውጤት ለማየት እባክዎን አዲስ ምርመራ ይጀምሩ።",
    om: "Bu’aa arguuf qorannoo haaraa jalqabaa.",
  },
  "results.statusLabel": { en: "Status", am: "ሁኔታ", om: "Haala" },
  "results.statusSafe": { en: "Safe", am: "ደህና", om: "Nagaa" },
  "results.statusActionNeeded": {
    en: "Action Needed",
    am: "እርምጃ ያስፈልጋል",
    om: "Tarkaanfiin barbaachisa",
  },
  "results.severityLabel": {
    en: "Severity",
    am: "የከባድነት ደረጃ",
    om: "Sadarkaa cimina",
  },
  "results.severity.low": {
    en: "Low",
    am: "ዝቅተኛ",
    om: "Gadi aanaa",
  },
  "results.severity.medium": {
    en: "Medium",
    am: "መካከለኛ",
    om: "Giddugaleessa",
  },
  "results.severity.high": {
    en: "High",
    am: "ከፍተኛ",
    om: "Ol aanaa",
  },
  "results.severity.critical": {
    en: "Critical",
    am: "አስከፊ",
    om: "Baayyee cimaa",
  },
  "results.findingsTitle": {
    en: "Detailed Findings",
    am: "ዝርዝር ግኝቶች",
    om: "Argannoo bal’inaa",
  },
  "results.symptomsIdentified": {
    en: "Symptoms Identified",
    am: "የታዩ ምልክቶች",
    om: "Mallattoolee argaman",
  },
  "results.symptomsUnavailable": {
    en: "Detailed symptoms are available in the recommendation below.",
    am: "ዝርዝር ምልክቶች በታች ባለው ምክር ውስጥ አሉ።",
    om: "Mallattooleen bal’inaan gorsaa armaan gadii keessatti jiru.",
  },
  "results.verificationSteps": {
    en: "Verification Steps",
    am: "የማረጋገጫ ደረጃዎች",
    om: "Tarkaanfii mirkaneeffannaa",
  },
  "results.passed": {
    en: "Passed",
    am: "ተሳክቷል",
    om: "Milkaa’e",
  },
  "results.recommendationsTitle": {
    en: "AI Recommendations",
    am: "የAI ምክሮች",
    om: "Gorsaa AI",
  },
  "results.startNewScan": {
    en: "Start New Scan",
    am: "አዲስ ምርመራ ጀምር",
    om: "Qorannoo haaraa jalqabi",
  },
  "results.accuracy": {
    en: "Accuracy",
    am: "ትክክለኛነት",
    om: "Sirrii ta’uu",
  },
  "results.disclaimer": {
    en: "AI verification guidance only. Always consult your local agric officer.",
    am: "ይህ የAI መመሪያ ብቻ ነው። ሁልጊዜ ከአካባቢዎ ግብርና ባለሙያ ጋር ይመክሩ።",
    om: "Kun qajeelfama AI qofa. Yeroo hunda ogeessa qonnaa naannoo waliin mari’adhaa.",
  },
  "results.stage.Plant Detection": {
    en: "Plant Detection",
    am: "የተክል መለየት",
    om: "Biqiltuu adda baasuu",
  },
  "results.stage.Crop Identification": {
    en: "Crop Identification",
    am: "የሰብል መለየት",
    om: "Midhaan adda baasuu",
  },
  "results.stage.Health Analysis": {
    en: "Health Analysis",
    am: "የጤና ትንተና",
    om: "Xiinxala fayyaa",
  },
  "results.category.fungal": {
    en: "Fungal",
    am: "ፈንገሳዊ",
    om: "Fangaasii",
  },
  "results.category.bacterial": {
    en: "Bacterial",
    am: "ባክቴሪያዊ",
    om: "Baakteeriyaa",
  },
  "results.category.viral": { en: "Viral", am: "ቫይረሳዊ", om: "Vaayirasii" },
  "results.category.nutrient": {
    en: "Nutrient",
    am: "የንጥረ ነገር",
    om: "Soorata",
  },
  "results.category.pest": { en: "Pest", am: "ተባይ", om: "Ilbiisaa" },
  "results.category.environmental": {
    en: "Environmental",
    am: "አካባቢያዊ",
    om: "Naannoo",
  },
  "results.category.healthy": { en: "Healthy", am: "ጤናማ", om: "Fayyaa" },
  "results.category.needs_inspection": {
    en: "Needs Inspection",
    am: "ተጨማሪ ምርመራ ያስፈልጋል",
    om: "Qorannoo dabalataa barbaada",
  },

  // History
  "history.title": {
    en: "Diagnosis History",
    am: "የምርመራ ታሪክ",
    om: "Seenaa Qorannoo",
  },
  "history.empty": {
    en: "No diagnoses yet. Start by analyzing your first crop!",
    am: "እስካሁን ምርመራ የለም። የመጀመሪያውን ሰብል በመተንተን ይጀምሩ!",
    om: "Hanga ammaatti qorannoon hin jiru. Midhaan jalqabaa keessan xiinxaluun jalqabaa!",
  },
  "history.date": { en: "Date", am: "ቀን", om: "Guyyaa" },
  "history.crop": { en: "Crop", am: "ሰብል", om: "Midhaan" },
  "history.result": { en: "Result", am: "ውጤት", om: "Bu'aa" },

  // Common
  "common.loading": { en: "Loading...", am: "በመጫን ላይ...", om: "Fe'aa jira..." },
  "common.error": {
    en: "An error occurred",
    am: "ስህተት ተከስቷል",
    om: "Dogoggorri uumame",
  },
  "common.retry": {
    en: "Try Again",
    am: "እንደገና ይሞክሩ",
    om: "Irra deebi'ii yaali",
  },
  "common.cancel": { en: "Cancel", am: "ሰርዝ", om: "Haqi" },
  "common.confirm": { en: "Confirm", am: "አረጋግጥ", om: "Mirkaneessi" },
  "common.success": { en: "Success!", am: "ተሳክቷል!", om: "Milkaa'eera!" },
  "common.saved": {
    en: "Saved successfully",
    am: "በተሳካ ሁኔታ ተቀምጧል",
    om: "Milkaa'inaan kuufame",
  },
  "common.clear": { en: "Clear", am: "አጽዳ", om: "Haqi" },
  "common.ok": { en: "Got it", am: "ገባኝ", om: "Hubadhe" },
  "common.online": { en: "Online", am: "በመስመር ላይ", om: "Toora Irra" },

  // Install PWA
  "install.description": {
    en: "Add to home screen for offline use",
    am: "ያለ ኢንተርኔት ለመጠቀም ወደ መነሻ ገጽ ያክሉ",
    om: "Toora malee fayyadamuuf fuula jalqabaatti dabalaa",
  },
  "install.ios.title": {
    en: "Install CropCare",
    am: "CropCare ይጫኑ",
    om: "CropCare Buusi",
  },
  "install.ios.description": {
    en: "Follow these steps to install on your iPhone:",
    am: "በ iPhone ላይ ለመጫን እነዚህን ደረጃዎች ይከተሉ:",
    om: "iPhone keessan irratti buusuuf tartiiba kana hordofaa:",
  },
  "install.ios.step1": {
    en: "Tap the Share button",
    am: "ያጋሩ የሚለውን ይጫኑ",
    om: "Qabduu Qoodi tuqi",
  },
  "install.ios.step2": {
    en: "Scroll down and tap",
    am: "ወደ ታች ይሸብልሉ እና ይጫኑ",
    om: "Gadi bu'ii tuqi",
  },
  "install.ios.step3": {
    en: 'Tap "Add" to install',
    am: '"ያክሉ" የሚለውን ይጫኑ',
    om: '"Dabali" jechuun buusi',
  },

  // Crops
  "crop.maize": { en: "Maize (Corn)", am: "በቆሎ", om: "Boqqolloo" },
  "crop.wheat": { en: "Wheat", am: "ስንዴ", om: "Qamadii" },
  "crop.teff": { en: "Teff", am: "ጤፍ", om: "Xaafii" },
  "crop.tomato": { en: "Tomato", am: "ቲማቲም", om: "Timaatima" },
  "crop.potato": { en: "Potato", am: "ድንች", om: "Dinnicha" },
  "crop.sorghum": { en: "Sorghum", am: "ማሽላ", om: "Mishingaa" },
  "crop.barley": { en: "Barley", am: "ገብስ", om: "Garbuu" },
  "crop.coffee": { en: "Coffee", am: "ቡና", om: "Buna" },
  "crop.enset": { en: "Enset (False Banana)", am: "እንሰት", om: "Warqee" },
  "crop.chickpea": { en: "Chickpea", am: "ሽምብራ", om: "Shumbura" },
  "crop.lentil": { en: "Lentil", am: "ምስር", om: "Misira" },
  "crop.pepper": { en: "Pepper", am: "በርበሬ", om: "Barbaree" },

  // Plant Types (for AI detection results)
  "plant.maize": { en: "Maize", am: "በቆሎ", om: "Boqqolloo" },
  "plant.wheat": { en: "Wheat", am: "ስንዴ", om: "Qamadii" },
  "plant.teff": { en: "Teff", am: "ጤፍ", om: "Xaafii" },
  "plant.tomato": { en: "Tomato", am: "ቲማቲም", om: "Timaatima" },
  "plant.potato": { en: "Potato", am: "ድንች", om: "Dinnicha" },
  "plant.sweet_potato": { en: "Sweet Potato", am: "ቆጮ", om: "Qocho" },
  "plant.sorghum": { en: "Sorghum", am: "ማሽላ", om: "Mishingaa" },
  "plant.barley": { en: "Barley", am: "ገብስ", om: "Garbuu" },
  "plant.coffee": { en: "Coffee", am: "ቡና", om: "Buna" },
  "plant.chickpea": { en: "Chickpea", am: "ሽምብራ", om: "Shumbura" },
  "plant.lentil": { en: "Lentil", am: "ምስር", om: "Misira" },
  "plant.pepper": { en: "Pepper", am: "በርበሬ", om: "Barbaree" },
  "plant.bean": { en: "Bean", am: "ባቄላ", om: "Baaqelaa" },
  "plant.pea": { en: "Pea", am: "ሽንብራ", om: "Shinbira" },
  "plant.cabbage": { en: "Cabbage", am: "ጎመን", om: "Gomen" },
  "plant.lettuce": { en: "Lettuce", am: "ሰላጣ", om: "Salaaxaa" },
  "plant.spinach": { en: "Spinach", am: "ስፒናች", om: "Ispinachi" },
  "plant.broccoli": { en: "Broccoli", am: "ብሮኮሊ", om: "Birokolee" },
  "plant.cauliflower": { en: "Cauliflower", am: "ካሊፍላወር", om: "Kalifilawari" },
  "plant.cucumber": { en: "Cucumber", am: "ያሬ", om: "Qare" },
  "plant.squash": { en: "Squash", am: "ዱባ", om: "Dabaaqulaa" },
  "plant.carrot": { en: "Carrot", am: "ካሮት", om: "Karootii" },
  "plant.onion": { en: "Onion", am: "ሽንኩርት", om: "Qullubbii" },
  "plant.garlic": { en: "Garlic", am: "ነጭ ሽንኩርት", om: "Qullubbii Adii" },
  "plant.banana": { en: "Banana", am: "ሙዝ", om: "Muuzii" },
  "plant.tea": { en: "Tea", am: "ሻይ", om: "Shaayii" },
  "plant.cotton": { en: "Cotton", am: "ጥጥ", om: "Suufii" },
  "plant.sugarcane": { en: "Sugarcane", am: "ሸንኮራ አገዳ", om: "Sheenkoraa" },
  "plant.cassava": { en: "Cassava", am: "ካሳቫ", om: "Kaasaavaa" },
  "plant.yam": { en: "Yam", am: "ዩም", om: "Yaamii" },
  "plant.rice": { en: "Rice", am: "ሩዝ", om: "Ruuzii" },
  "plant.oat": { en: "Oat", am: "ኦት", om: "Ootii" },
  "plant.rye": { en: "Rye", am: "ራይ", om: "Raayii" },
  "plant.millet": { en: "Millet", am: "ማሽላ", om: "Mashilaa" },
  "plant.unknown": { en: "Plant", am: "ተክል", om: "Biqiltuu" },

  // Growth Stages
  "stage.seedling": { en: "Seedling", am: "ችግኝ", om: "Biqiltuu" },
  "stage.vegetative": {
    en: "Vegetative",
    am: "የቅጠል ዕድገት",
    om: "Guddina Baalaa",
  },
  "stage.flowering": { en: "Flowering", am: "አበባ", om: "Daraaraa" },
  "stage.fruiting": {
    en: "Fruiting/Grain Fill",
    am: "ፍሬ/እህል ማፍራት",
    om: "Firaa/Midhaan Guutuu",
  },

  // Regions
  "region.oromia": { en: "Oromia", am: "ኦሮሚያ", om: "Oromiyaa" },
  "region.amhara": { en: "Amhara", am: "አማራ", om: "Amaaraa" },
  "region.snnpr": {
    en: "Southern Nations",
    am: "ደቡብ ብሔሮች",
    om: "Saboota Kibbaa",
  },
  "region.tigray": { en: "Tigray", am: "ትግራይ", om: "Tigiraay" },
  "region.sidama": { en: "Sidama", am: "ሲዳማ", om: "Sidaamaa" },
  "region.somali": { en: "Somali", am: "ሶማሌ", om: "Sumaalee" },
  "region.afar": { en: "Afar", am: "አፋር", om: "Affaar" },
  "region.gambela": { en: "Gambela", am: "ጋምቤላ", om: "Gambeelaa" },
  "region.benishangul": {
    en: "Benishangul-Gumuz",
    am: "ቤኒሻንጉል-ጉሙዝ",
    om: "Beenishaangul-Gumuuz",
  },
  "region.harari": { en: "Harari", am: "ሐረሪ", om: "Hararee" },
  "region.addis": { en: "Addis Ababa", am: "አዲስ አበባ", om: "Finfinnee" },
  "region.dire": { en: "Dire Dawa", am: "ድሬ ዳዋ", om: "Dirree Dhawaa" },

  // Climate
  "rainfall.low": {
    en: "Low / Dry",
    am: "ዝቅተኛ / ደረቅ",
    om: "Gadi aanaa / Gogaa",
  },
  "rainfall.normal": { en: "Normal", am: "መደበኛ", om: "Idilee" },
  "rainfall.heavy": {
    en: "Heavy / Wet",
    am: "ከባድ / እርጥብ",
    om: "Cimaa / Jiidhaa",
  },
  "temperature.cool": { en: "Cool", am: "ቀዝቃዛ", om: "Qabbanaa" },
  "temperature.normal": { en: "Normal", am: "መደበኛ", om: "Idilee" },
  "temperature.hot": { en: "Hot", am: "ሞቃት", om: "Ho'aa" },
  "season.dry": {
    en: "Dry Season (Bega)",
    am: "በጋ (ደረቅ ወቅት)",
    om: "Yeroo Bona (Gogiinsa)",
  },
  "season.rainy": {
    en: "Rainy Season (Kiremt)",
    am: "ክረምት (ዝናባማ ወቅት)",
    om: "Yeroo Gannaa (Roobaa)",
  },
  "season.small_rains": {
    en: "Small Rains (Belg)",
    am: "በልግ (አጭር ዝናብ)",
    om: "Rooba Xiqqaa (Arfaasaa)",
  },

  // Farm Size
  "farmSize.small": {
    en: "Small (< 1 hectare)",
    am: "ትንሽ (ከ1 ሄክታር በታች)",
    om: "Xiqqaa (< 1 hektaara)",
  },
  "farmSize.medium": {
    en: "Medium (1-3 hectares)",
    am: "መካከለኛ (1-3 ሄክታር)",
    om: "Giddugaleessa (1-3 hektaara)",
  },
  "farmSize.large": {
    en: "Large (> 3 hectares)",
    am: "ትልቅ (ከ3 ሄክታር በላይ)",
    om: "Guddaa (> 3 hektaara)",
  },

  // Irrigation
  "irrigation.rainfed": {
    en: "Rain-fed",
    am: "በዝናብ የሚለማ",
    om: "Roobaan kan misoomu",
  },
  "irrigation.irrigated": {
    en: "Irrigated",
    am: "በመስኖ የሚለማ",
    om: "Jallisiidhaan kan misoomu",
  },

  // Diseases - Expanded with proper translations
  "disease.healthy": {
    en: "Healthy Plant",
    am: "ጤናማ ተክል",
    om: "Biqiltuu Fayyaa",
  },
  "disease.leaf_blight": {
    en: "Leaf Blight",
    am: "የቅጠል ብላይት (ማድረቅ በሽታ)",
    om: "Dhukkuba Baala Gogsuu",
  },
  "disease.rust": {
    en: "Rust Disease",
    am: "ዝገት በሽታ",
    om: "Dhukkuba Waraantoo",
  },
  "disease.powdery_mildew": {
    en: "Powdery Mildew",
    am: "ነጭ ዱቄት በሽታ (ሻጋታ)",
    om: "Dhukkuba Shittoo Adii",
  },
  "disease.bacterial_spot": {
    en: "Bacterial Spot",
    am: "የባክቴሪያ ነጠብጣብ (Bacterial Spot)",
    om: "Tuqaa Baakteeriyaa",
  },
  "disease.bacterial_wilt": {
    en: "Bacterial Wilt",
    am: "የባክቴሪያ መጥፋት በሽታ",
    om: "Dhukkuba Coollisuu Baakteeriyaa",
  },
  "disease.leaf_spot": {
    en: "Leaf Spot",
    am: "የቅጠል ነጠብጣብ በሽታ",
    om: "Dhukkuba Tuqaa Baalaa",
  },
  "disease.mosaic_virus": {
    en: "Mosaic Virus",
    am: "የሞዛይክ ቫይረስ በሽታ",
    om: "Dhukkuba Vaayirasii Moozaayikii",
  },
  "disease.downy_mildew": {
    en: "Downy Mildew",
    am: "የታችኛው ሻጋታ በሽታ",
    om: "Dhukkuba Shittoo Jala",
  },
  "disease.anthracnose": {
    en: "Anthracnose",
    am: "አንትራክኖዝ (ጥቁር ነጠብጣብ)",
    om: "Dhukkuba Tuqaa Gurraacha",
  },
  "disease.leaf_curl": {
    en: "Leaf Curl",
    am: "የቅጠል መጠምዘዝ በሽታ",
    om: "Dhukkuba Maramartoo Baalaa",
  },
  "disease.nutrient_deficiency": {
    en: "Nutrient Deficiency",
    am: "የንጥረ ነገር እጥረት",
    om: "Hanqina Soorataa",
  },
  "disease.leaf_scorch": {
    en: "Leaf Scorch",
    am: "የቅጠል መቃጠል",
    om: "Gubaa Baalaa",
  },
  "disease.pest_damage": {
    en: "Pest Damage",
    am: "የተባይ ጉዳት",
    om: "Miidhaa Ilbiisaa",
  },
  "disease.unknown": {
    en: "Unknown Problem",
    am: "ያልታወቀ ችግር",
    om: "Rakkoo Hin Beekamne",
  },
  "disease.early_blight": {
    en: "Early Blight",
    am: "የመጀመሪያ ብላይት በሽታ",
    om: "Dhukkuba Baala Gogsuu Jalqabaa",
  },
  "disease.late_blight": {
    en: "Late Blight",
    am: "የኋለኛ ብላይት በሽታ",
    om: "Dhukkuba Baala Gogsuu Boodaa",
  },
  "disease.septoria": {
    en: "Septoria Leaf Spot",
    am: "የሴፕቶሪያ ቅጠል ነጠብጣብ",
    om: "Dhukkuba Tuqaa Seeptooriyaa",
  },
  "disease.bacterial_speck": {
    en: "Bacterial Speck",
    am: "የባክቴሪያ ነጠብጣብ",
    om: "Tuqaa Baakteeriyaa",
  },
  "disease.target_spot": {
    en: "Target Spot",
    am: "የኢላማ ነጠብጣብ",
    om: "Tuqaa Xiyyeeffannaa",
  },
  "disease.spider_mites": {
    en: "Spider Mites Damage",
    am: "የሸረሪት ቅማል ጉዳት",
    om: "Miidhaa Siilmii Saaree",
  },
  "disease.yellow_leaf_curl": {
    en: "Yellow Leaf Curl Virus",
    am: "ቢጫ ቅጠል መጠምዘዝ ቫይረስ",
    om: "Vaayirasii Baala Keelloo Maramartoo",
  },

  // Auth
  "auth.loginTitle": { en: "Sign in", am: "ግባ", om: "Seeni" },
  "auth.signupTitle": { en: "Create account", am: "መለያ ፍጠር", om: "Herrega uumi" },
  "auth.email": { en: "Email", am: "ኢሜይል", om: "Imeelii" },
  "auth.password": { en: "Password", am: "የይለፍ ቃል", om: "Jeecha iccitii" },
  "auth.name": { en: "Full name", am: "ሙሉ ስም", om: "Maqaa guutuu" },
  "auth.login": { en: "Sign in", am: "ግባ", om: "Seeni" },
  "auth.signup": { en: "Sign up", am: "ተመዝግብ", om: "Galmaa'i" },
  "auth.noAccount": {
    en: "No account?",
    am: "መለያ የለዎትም?",
    om: "Herrega hin qabduu?",
  },
  "auth.hasAccount": {
    en: "Already have an account?",
    am: "አስቀድሞ መለያ አለዎት?",
    om: "Duraanis herrega qabdaa?",
  },
  "auth.logout": { en: "Log out", am: "ውጣ", om: "Ba'i" },
  "auth.invalidCredentials": {
    en: "Invalid email or password",
    am: "የማይሰራ ኢሜይል ወይም የይለፍ ቃል",
    om: "Imeelii yookiin jecha iccitii dogoggora",
  },
  "auth.emailTaken": {
    en: "This email is already registered",
    am: "ይህ ኢሜይል ቀድሞ ተመዝግቧል",
    om: "Imeeliin kun duraan galmaa'ame",
  },
  "auth.invalidForm": {
    en: "Please fill all fields correctly (password at least 4 characters)",
    am: "ሁሉንም መስኮች በትክክል ይሙሉ (የይለፍ ቃል ቢያንስ 4 ቁምፊዎች)",
    om: "Bakka hunda sirrii guuti (jecha iccitii yoo xiqqaate arfii 4)",
  },
  "auth.demoIntro": {
    en: "Each role opens the right experience: farmers use the crop app; admins use the dashboard.",
    am: "እያንዳንዱ ሚና ተገቢውን ተሞክሮ ይከፍታል፦ አርሶ አደሮች የሰብል አፕ፣ አስተዳዳሪዎች ዳሽቦርድ።",
    om: "Sadarkaa adda addaa muuxannoo sirrii ni banu: qonnaan buluun appii midhaanii, bulchiinsaan immoo daashboordii.",
  },
  "auth.demoFarmerHelp": {
    en: "Farmer demo — farmer@cropcare.com / demo123",
    am: "የአርሶ አደር ማሳያ — farmer@cropcare.com / demo123",
    om: "Demo qonnaan bulaa — farmer@cropcare.com / demo123",
  },
  "auth.demoAdminHelp": {
    en: "Admin demo — admin@cropcare.com / admin123",
    am: "የአስተዳዳሪ ማሳያ — admin@cropcare.com / admin123",
    om: "Demo bulchiinsaa — admin@cropcare.com / admin123",
  },
  "auth.demoFillFarmer": {
    en: "Fill farmer demo",
    am: "የአርሶ አደር ማሳያ ሙላ",
    om: "Demo qonnaan bulaa guuti",
  },
  "auth.demoFillAdmin": {
    en: "Fill admin demo",
    am: "የአስተዳዳሪ ማሳያ ሙላ",
    om: "Demo bulchiinsaa guuti",
  },
  "auth.demoFooter": {
    en: "Farmer farmer@cropcare.com / demo123 · Admin admin@cropcare.com / admin123",
    am: "አርሶ አደር farmer@cropcare.com / demo123 · አስተዳዳሪ admin@cropcare.com / admin123",
    om: "Qonnaan bulaa farmer@cropcare.com / demo123 · Bulchiinsaa admin@cropcare.com / admin123",
  },

  // Admin
  "admin.title": { en: "Admin dashboard", am: "የአስተዳዳሪ ዳሽቦርድ", om: "Daashboordii Bulchiinsaa" },
  "admin.welcome": {
    en: "Welcome, {name}",
    am: "እንኳን ደህና መጡ፣ {name}",
    om: "Baga nagaan dhufte, {name}",
  },
  "admin.subtitle": {
    en: "Overview of CropCare usage and activity",
    am: "የክሮፕኬር አጠቃቀም አጠቃላይ እይታ",
    om: "Haala fayyadama CropCare waliin",
  },
  "admin.statUsers": { en: "Registered users", am: "የተመዘገቡ ተጠቃሚዎች", om: "Fayyadamtoota galmaa'an" },
  "admin.statDiagnoses": {
    en: "Total diagnoses",
    am: "ጠቅላላ ምርመራዎች",
    om: "Waliigala qorannoowwan",
  },
  "admin.statAdvisory": {
    en: "Farmer advisory",
    am: "የአርሶ አደር ምክር",
    om: "Gorsa qonnaan bulaa",
  },
  "admin.openAdvisory": {
    en: "Open regional advisory (farmer view)",
    am: "ክልላዊ ምክር ክፈት",
    om: "Gorsa naannoo banadhu",
  },

  // Severity
  "severity.none": { en: "None", am: "ምንም", om: "Homaa" },
  "severity.low": { en: "Low", am: "ዝቅተኛ", om: "Gadi aanaa" },
  "severity.medium": { en: "Medium", am: "መካከለኛ", om: "Giddugaleessa" },
  "severity.high": { en: "High", am: "ከፍተኛ", om: "Olaanaa" },
  "severity.critical": { en: "Critical", am: "ወሳኝ", om: "Murteessaa" },
} as const;

export type TranslationKey = keyof typeof translations;
