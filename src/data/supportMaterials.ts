export interface QuestionItem {
  id: string;
  type: 'vsa' | 'sa' | 'la' | 'case';
  question: string;
  answer: string;
  marks: number;
}

export interface FlashcardItem {
  id: string;
  front: string;
  back: string;
}

export interface Chapter {
  id: string;
  number: number;
  titleEn: string;
  titleHi: string;
  summaryEn: string;
  summaryHi: string;
  keyPoints: string[];
  questions: QuestionItem[];
  flashcards: FlashcardItem[];
}

export interface SubjectModule {
  id: string;
  nameEn: string;
  nameHi: string;
  code: string;
  iconName: string;
  descriptionEn: string;
  descriptionHi: string;
  colorScheme: {
    bg: string;
    text: string;
    border: string;
    badge: string;
    accent: string;
  };
  chapters: Chapter[];
}

export const SUBJECTS: SubjectModule[] = [
  {
    id: 'history',
    nameEn: 'History',
    nameHi: 'इतिहास',
    code: 'HIST-11',
    iconName: 'BookOpen',
    descriptionEn: 'Themes in World History: From the Beginning of Time to Paths to Modernization.',
    descriptionHi: 'विश्व इतिहास के कुछ विषय: समय की शुरुआत से लेकर आधुनिकीकरण के रास्ते तक।',
    colorScheme: {
      bg: 'bg-amber-50 dark:bg-amber-950/30',
      text: 'text-amber-900 dark:text-amber-200',
      border: 'border-amber-200 dark:border-amber-800/60',
      badge: 'bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300',
      accent: 'bg-amber-600 hover:bg-amber-700 text-white'
    },
    chapters: [
      {
        id: 'hist-1',
        number: 1,
        titleEn: 'Writing and City Life',
        titleHi: 'लेखन कला और शहरी जीवन',
        summaryEn: 'Focuses on Mesopotamia (Tigris and Euphrates rivers), the development of writing cuneiform, urban economy, trade, and social structure of early Sumerian cities like Uruk and Ur.',
        summaryHi: 'मेसोपोटामिया (दजला और फ़रात नदियों की घाटी), कीलाक्षर (Cuneiform) लिपि के विकास, शहरी अर्थव्यवस्था, व्यापार और उरुक तथा उर जैसी प्राचीन सुमेरियन बस्तियों की सामाजिक संरचना पर केंद्रित।',
        keyPoints: [
          'Mesopotamia is derived from Greek words mesos (middle) and potamos (river).',
          'Cuneiform script: Wedge-shaped stylus impressed on damp clay tablets around 3200 BCE.',
          'Cities emerged around 3000 BCE in southern Mesopotamia (Sumer).',
          'Temple architecture (Ziggurats) formed the religious and economic heart of the city.',
          'The Epic of Gilgamesh reflects the cultural ethos of Uruk.'
        ],
        questions: [
          {
            id: 'h1-1',
            type: 'vsa',
            question: 'What does the word "Mesopotamia" mean?',
            answer: 'Mesopotamia is derived from two Greek words: mesos (middle) and potamos (river). It refers to the land between the Euphrates and Tigris rivers.',
            marks: 1
          },
          {
            id: 'h1-2',
            type: 'sa',
            question: 'Describe the main features of Cuneiform script.',
            answer: 'Cuneiform was a wedge-shaped script written on wet clay tablets using a reed stylus. It was deciphered in the 19th century and used for accounting, epics, royal decrees, and dictionaries.',
            marks: 3
          },
          {
            id: 'h1-3',
            type: 'la',
            question: 'Explain the social and economic significance of temples (Ziggurats) in early Mesopotamian cities.',
            answer: 'Temples were the residences of local deities. They acted as economic centers where agricultural produce, oil, and grain were stored and redistributed. Priests managed trade and organized labor for canal building.',
            marks: 5
          }
        ],
        flashcards: [
          { id: 'fc-h1-1', front: 'Rivers of Mesopotamia', back: 'Tigris and Euphrates' },
          { id: 'fc-h1-2', front: 'Cuneiform Script material', back: 'Wet clay tablets with wedge-shaped reed stylus' },
          { id: 'fc-h1-3', front: 'Famous Mesopotamian Epic', back: 'Epic of Gilgamesh (King of Uruk)' }
        ]
      },
      {
        id: 'hist-2',
        number: 2,
        titleEn: 'An Empire Across Three Continents',
        titleHi: 'तीन महाद्वीपों में फैला हुआ साम्राज्य',
        summaryEn: 'Examines the Roman Empire spreading across Europe, North Africa, and the Middle East, its political evolution from Republic to Principate, administrative machinery, and socio-economic conditions.',
        summaryHi: 'यूरोप, उत्तरी अफ्रीका और मध्य पूर्व में फैले रोमन साम्राज्य, गणतंत्र से प्रिंसिपेट तक इसकी राजनीतिक विकास यात्रा, प्रशासनिक मशीनरी और सामाजिक-आर्थिक स्थितियों का अध्ययन।',
        keyPoints: [
          'The Roman Empire spanned three continents: Europe, Asia, and Africa.',
          'Augustus established the Principate in 27 BCE, ending the Republic.',
          'Slave labor was central to the early Roman economy.',
          'Constantine founded Constantinople and established Christianity as the state religion in the 4th century CE.',
          'Third-century crisis brought economic instability and barbarian raids.'
        ],
        questions: [
          {
            id: 'h2-1',
            type: 'vsa',
            question: 'Who founded the Principate and in which year?',
            answer: 'Emperor Augustus (originally Octavian) founded the Principate in 27 BCE.',
            marks: 1
          },
          {
            id: 'h2-2',
            type: 'sa',
            question: 'What were the distinct features of family life in the Roman Empire?',
            answer: 'The nuclear family was widely prevalent. Adult sons lived separately from fathers, and women enjoyed considerable legal rights in property ownership and divorce compared to Greek society.',
            marks: 3
          }
        ],
        flashcards: [
          { id: 'fc-h2-1', front: 'Three continents of Roman Empire', back: 'Europe, Asia, Africa' },
          { id: 'fc-h2-2', front: 'Founder of Principate', back: 'Augustus (27 BCE)' }
        ]
      }
    ]
  },
  {
    id: 'pol-sci',
    nameEn: 'Political Science',
    nameHi: 'राजनीति विज्ञान',
    code: 'POL-11',
    iconName: 'Scale',
    descriptionEn: 'Indian Constitution at Work & Political Theory: Rights, Democracy, Legislature, and Executive.',
    descriptionHi: 'भारत का संविधान: सिद्धांत और व्यवहार तथा राजनीतिक सिद्धांत।',
    colorScheme: {
      bg: 'bg-blue-50 dark:bg-blue-950/30',
      text: 'text-blue-900 dark:text-blue-200',
      border: 'border-blue-200 dark:border-blue-800/60',
      badge: 'bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300',
      accent: 'bg-blue-600 hover:bg-blue-700 text-white'
    },
    chapters: [
      {
        id: 'pol-1',
        number: 1,
        titleEn: 'Constitution: Why and How?',
        titleHi: 'संविधान: क्यों और कैसे?',
        summaryEn: 'Explores the purpose of a constitution in a democratic society, how the Indian Constitution was made, its core institutional designs, and the philosophy behind it.',
        summaryHi: 'लोकतांत्रिक समाज में संविधान की आवश्यकता, भारतीय संविधान के निर्माण की प्रक्रिया, इसके संस्थागत डिजाइन और इसके पीछे के दर्शन का अन्वेषण।',
        keyPoints: [
          'A Constitution provides a set of basic rules that allow for coordination and trust among members of a society.',
          'It specifies who has the power to make decisions and limits government power.',
          'The Constituent Assembly drafted the Indian Constitution, adopting it on 26 November 1949 and enforcing it on 26 January 1950.',
          'Key borrowed features: Parliamentary system from Britain, Fundamental Rights from US, DPSPs from Ireland.'
        ],
        questions: [
          {
            id: 'p1-1',
            type: 'vsa',
            question: 'When did the Constitution of India come into force?',
            answer: '26 January 1950.',
            marks: 1
          },
          {
            id: 'p1-2',
            type: 'sa',
            question: 'Why does a society need a Constitution?',
            answer: 'A constitution provides a framework for citizens, sets limits on government power, expresses aspirations for a just society, and ensures fundamental rights and minority protections.',
            marks: 3
          }
        ],
        flashcards: [
          { id: 'fc-p1-1', front: 'Adoption Date of Constitution', back: '26 November 1949' },
          { id: 'fc-p1-2', front: 'Enforcement Date of Constitution', back: '26 January 1950' }
        ]
      },
      {
        id: 'pol-2',
        number: 2,
        titleEn: 'Rights in the Indian Constitution',
        titleHi: 'भारतीय संविधान में अधिकार',
        summaryEn: 'Examines Fundamental Rights guaranteed under Part III of the Constitution, Right to Equality, Freedom, Exploitation, Religion, Cultural & Educational Rights, and Constitutional Remedies.',
        summaryHi: 'संविधान के भाग III में प्रदत्त मौलिक अधिकारों, समानता, स्वतंत्रता, शोषण के विरुद्ध, धार्मिक स्वतंत्रता, संस्कृति और शिक्षा संबंधी अधिकारों तथा संवैधानिक उपचारों का अध्ययन।',
        keyPoints: [
          'Fundamental Rights are enshrined in Part III (Articles 12-35) of the Indian Constitution.',
          'Dr. B.R. Ambedkar called Article 32 (Right to Constitutional Remedies) the "heart and soul of the constitution".',
          'Fundamental Rights are justiciable and protected by the Supreme Court and High Courts through writs (Habeas Corpus, Mandamus, Quo-Warranto, Certiorari, Prohibition).'
        ],
        questions: [
          {
            id: 'p2-1',
            type: 'vsa',
            question: 'Which Article is known as the heart and soul of the Indian Constitution?',
            answer: 'Article 32 (Right to Constitutional Remedies).',
            marks: 1
          },
          {
            id: 'p2-2',
            type: 'la',
            question: 'Explain any four Fundamental Rights guaranteed by the Indian Constitution.',
            answer: '1. Right to Equality (Articles 14-18). 2. Right to Freedom (Articles 19-22). 3. Right against Exploitation (Articles 23-24). 4. Right to Freedom of Religion (Articles 25-28).',
            marks: 5
          }
        ],
        flashcards: [
          { id: 'fc-p2-1', front: 'Part of Constitution for Fundamental Rights', back: 'Part III (Articles 12-35)' },
          { id: 'fc-p2-2', front: 'Heart and Soul of Constitution', back: 'Article 32' }
        ]
      }
    ]
  },
  {
    id: 'physical-ed',
    nameEn: 'Physical Education',
    nameHi: 'शारीरिक शिक्षा',
    code: 'PE-11',
    iconName: 'Activity',
    descriptionEn: 'Changing Trends & Career in PE, Olympic Value Education, Physical Fitness, and Kinesiology.',
    descriptionHi: 'शारीरिक शिक्षा में बदलते रुझान और करियर, ओलंपिक मूल्य शिक्षा, शारीरिक पुष्टि और स्वास्थ्य।',
    colorScheme: {
      bg: 'bg-emerald-50 dark:bg-emerald-950/30',
      text: 'text-emerald-900 dark:text-emerald-200',
      border: 'border-emerald-200 dark:border-emerald-800/60',
      badge: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300',
      accent: 'bg-emerald-600 hover:bg-emerald-700 text-white'
    },
    chapters: [
      {
        id: 'pe-1',
        number: 1,
        titleEn: 'Changing Trends & Career in Physical Education',
        titleHi: 'शारीरिक शिक्षा में बदलते रुझान और करियर',
        summaryEn: 'Covers the definition, aims, and objectives of Physical Education, modern career options (teaching, coaching, sports journalism, sports management), and Khelo India program.',
        summaryHi: 'शारीरिक शिक्षा की परिभाषा, लक्ष्य और उद्देश्य, आधुनिक करियर विकल्प (शिक्षण, कोचिंग, खेल पत्रकारिता, खेल प्रबंधन) और खेल इंडिया कार्यक्रम का अध्ययन।',
        keyPoints: [
          'Aim of Physical Education: Holistic development of the individual (physical, mental, emotional, social).',
          'Career avenues: Physical education teacher, sports coach, sports psychologist, sports nutritionist, gym instructor.',
          'Khelo India Programme launched by Govt of India to revive sports culture at the grass-root level.'
        ],
        questions: [
          {
            id: 'pe1-1',
            type: 'vsa',
            question: 'What is the primary aim of Physical Education?',
            answer: 'The holistic development of an individual — physical, mental, emotional, and social well-being.',
            marks: 1
          },
          {
            id: 'pe1-2',
            type: 'sa',
            question: 'List any four career options in Physical Education today.',
            answer: '1. Teaching and Lecturing in schools/universities. 2. Sports Coaching and Training. 3. Sports Journalism and Broadcasting. 4. Sports Medicine and Physiotherapy.',
            marks: 3
          }
        ],
        flashcards: [
          { id: 'fc-pe1-1', front: 'Full form of IOA', back: 'Indian Olympic Association' },
          { id: 'fc-pe1-2', front: 'Grassroot sports initiative in India', back: 'Khelo India Programme' }
        ]
      },
      {
        id: 'pe-2',
        number: 2,
        titleEn: 'Olympic Value Education',
        titleHi: 'ओलंपिक मूल्य शिक्षा',
        summaryEn: 'Examines Ancient and Modern Olympic Games, Olympic symbols, motto (Citius, Altius, Fortius - Communiter), International Olympic Committee (IOC), and Indian Olympic Association (IOA).',
        summaryHi: 'प्राचीन और आधुनिक ओलंपिक खेल, ओलंपिक प्रतीक, आदर्श वाक्य (सिटियस, अल्टियस, फोर्टीस - कम्युनिटर), अंतर्राष्ट्रीय ओलंपिक समिति (IOC) और भारतीय ओलंपिक संघ (IOA)।',
        keyPoints: [
          'Modern Olympics started in 1896 in Athens, initiated by Pierre de Coubertin.',
          'Olympic Motto: Citius, Altius, Fortius - Communiter (Faster, Higher, Stronger - Together).',
          'Olympic Rings: 5 interlaced rings representing the 5 continents (Blue, Yellow, Black, Green, Red).'
        ],
        questions: [
          {
            id: 'pe2-1',
            type: 'vsa',
            question: 'Who is known as the father of Modern Olympics?',
            answer: 'Pierre de Coubertin.',
            marks: 1
          },
          {
            id: 'pe2-2',
            type: 'sa',
            question: 'What do the five rings on the Olympic flag represent?',
            answer: 'The five interconnected rings represent the union of the five habitable continents of the world (Europe, Asia, Africa, Americas, Oceania).',
            marks: 3
          }
        ],
        flashcards: [
          { id: 'fc-pe2-1', front: 'Father of Modern Olympics', back: 'Pierre de Coubertin' },
          { id: 'fc-pe2-2', front: 'First Modern Olympics Year', back: '1896 (Athens)' }
        ]
      }
    ]
  },
  {
    id: 'hindi',
    nameEn: 'Hindi (Core/Elective)',
    nameHi: 'हिंदी (आरोह / वितान)',
    code: 'HIN-11',
    iconName: 'BookMarked',
    descriptionEn: 'Official CBSE Support Material for Aroh (आरोह) and Vitan (वितान) textbooks, grammar, and creative writing.',
    descriptionHi: 'आरोह भाग-1, वितान भाग-1, व्याकरण और रचनात्मक लेखन के लिए आधिकारिक समर्थन सामग्री।',
    colorScheme: {
      bg: 'bg-purple-50 dark:bg-purple-950/30',
      text: 'text-purple-900 dark:text-purple-200',
      border: 'border-purple-200 dark:border-purple-800/60',
      badge: 'bg-purple-100 text-purple-800 dark:bg-purple-900/50 dark:text-purple-300',
      accent: 'bg-purple-600 hover:bg-purple-700 text-white'
    },
    chapters: [
      {
        id: 'hin-1',
        number: 1,
        titleEn: 'Kabir - Humqaar / Pad (कबीर के पद)',
        titleHi: 'कबीर - पद (संत कबीरदास)',
        summaryEn: 'Analysis of Kabir’s poetry emphasizing monotheism, critique of ritualism, hypocrisy, and social evils with deep spiritual wisdom.',
        summaryHi: 'संत कबीरदास के पदों का विश्लेषण, जिसमें एकेश्वरवाद, बाह्य आडंबरों, पाखंड और सामाजिक कुरुतियों पर करारा व्यंग्य तथा आत्म-ज्ञान का संदेश है।',
        keyPoints: [
          'कबीर दास जी ज्ञानी शाखा के प्रमुख संत कवि हैं।',
          'उन्होंने ईश्वर के अद्वैत रूप को माना है और जाति-पाँति, छुआछूत का विरोध किया है।',
          'पहला पद: "हम तो दीवानी कस करि जानै..." (ईश्वर की सर्वव्यापकता)।',
          'दूसरा पद: "संतों देखत जग बौराना..." (समाज की पाखंडी प्रवृत्तियों पर व्यंग्य)।'
        ],
        questions: [
          {
            id: 'hi1-1',
            type: 'vsa',
            question: 'कबीरदास किस काव्य धारा के कवि हैं?',
            answer: 'भक्ति काल की निर्गुण ज्ञानमार्गी शाखा के प्रमुख कवि।',
            marks: 1
          },
          {
            id: 'hi1-2',
            type: 'sa',
            question: 'कबीर ने संसार को "बौराना" क्यों कहा है?',
            answer: 'क्योंकि संसार के लोग सत्य बात बताने वाले पर विश्वास नहीं करते, झूठ और पाखंड में उलझे रहते हैं, तथा पत्थर पूजने और आडंबर करने वाले को सच मान लेते हैं।',
            marks: 3
          }
        ],
        flashcards: [
          { id: 'fc-hi1-1', front: 'कबीर के पद की भाषा', back: 'सधुक्खड़ी / पंचमेल खिचड़ी' },
          { id: 'fc-hi1-2', front: 'कबीर के गुरु', back: 'स्वामी रामानंद' }
        ]
      },
      {
        id: 'hin-2',
        number: 2,
        titleEn: 'Premchand - Namak ka Daroga (नमक का दारोग़ा)',
        titleHi: 'मुंशी प्रेमचंद - नमक का दारोग़ा',
        summaryEn: 'A poignant short story by Munshi Premchand depicting honesty versus corruption through upright protagonist Pandit Alopadeen and honest inspector Munshi Wanshidhar.',
        summaryHi: 'मुंशी प्रेमचंद की प्रसिद्ध कहानी, जो ईमानदार दरोगा मुंशी बंशीधर और धनवान पंडित अलोपीदीन के माध्यम से ईमानदारी और भ्रष्टाचार के द्वंद्व को दर्शाती है।',
        keyPoints: [
          'लेखक: मुंशी प्रेमचंद (उपन्यास सम्राट)।',
          'मुख्य पात्र: मुंशी बंशीधर (ईमानदार युवा) और पंडित अलोपीदीन (धन-बल के धनी)।',
          'संदेश: सत्य और ईमानदारी की अंततः जीत होती है और धन पर नैतिक बल भारी पड़ता है।'
        ],
        questions: [
          {
            id: 'hi2-1',
            type: 'vsa',
            question: '“नमक का दारोग़ा” कहानी के लेखक कौन हैं?',
            answer: 'मुंशी प्रेमचंद।',
            marks: 1
          },
          {
            id: 'hi2-2',
            type: 'la',
            question: 'पंडित अलोपीदीन ने मुंशी बंशीधर को अपनी सारी जायदाद का मैनेजर क्यों नियुक्त किया?',
            answer: 'पंडित अलोपीदीन बंशीधर की ईमानदारी, कर्तव्यनिष्ठा और सत्य के प्रति निष्ठा से अत्यंत प्रभावित हुए। उन्हें समझ आ गया कि धन से भी ऊँचा कोई नैतिक बल होता है।',
            marks: 5
          }
        ],
        flashcards: [
          { id: 'fc-hi2-1', front: 'कहानी के लेखक', back: 'मुंशी प्रेमचंद' },
          { id: 'fc-hi2-2', front: 'ईमानदार दरोगा का नाम', back: 'मुंशी बंशीधर' }
        ]
      }
    ]
  },
  {
    id: 'sanskrit',
    nameEn: 'Sanskrit',
    nameHi: 'संस्कृत',
    code: 'SAN-11',
    iconName: 'Book',
    descriptionEn: 'Official CBSE Support Material for Bhaswati (भास्वती प्रथम भाग) and Shashwati (शाश्वती प्रथम भाग) textbooks.',
    descriptionHi: 'भास्वती प्रथम भाग, शाश्वती प्रथम भाग, व्याकरण और अनुवाद के लिए आधिकारिक समर्थन सामग्री।',
    colorScheme: {
      bg: 'bg-rose-50 dark:bg-rose-950/30',
      text: 'text-rose-900 dark:text-rose-200',
      border: 'border-rose-200 dark:border-rose-800/60',
      badge: 'bg-rose-100 text-rose-800 dark:bg-rose-900/50 dark:text-rose-300',
      accent: 'bg-rose-600 hover:bg-rose-700 text-white'
    },
    chapters: [
      {
        id: 'san-1',
        number: 1,
        titleEn: 'Bhaswati Chapter 1 - अनुशासनम् (Discipline)',
        titleHi: 'भास्वती प्रथमो भागः - प्रथमः पाठः (अनुशासनम्)',
        summaryEn: 'Vedic and classical verses emphasizing the importance of discipline, truthfulness, study, and respect for teachers and parents.',
        summaryHi: 'वैदिक और शास्त्रीय श्लोकों के माध्यम से अनुशासन, सत्यवादिता, स्वाध्याय और माता-पिता तथा गुरुओं के प्रति सम्मान का महत्व।',
        keyPoints: [
          'विद्यार्थी जीवन में अनुशासन सर्वोपरि है (सत्यं वद, धर्मं चर)।',
          'गुरुजनों की सेवा और वेदों का स्वाध्याय जीवन को उन्नत बनाता है।',
          'संधि, प्रत्यय और कारक प्रकरण का अभ्यास।'
        ],
        questions: [
          {
            id: 's1-1',
            type: 'vsa',
            question: 'सत्यं वद, धर्मं चर - कस्य ग्रन्थस्य उपदेशः?',
            answer: 'तैत्तिरीयोपनिषद् (शिक्षवल्ली)।',
            marks: 1
          },
          {
            id: 's1-2',
            type: 'sa',
            question: 'विद्यार्थिनः जीवने अनुशासनस्य किं महत्त्वम् अस्ति?',
            answer: 'अनुशासनं विना जीवनं निरर्थकं भवति। अनुशासनं छात्रेषु संयमः, समयपालनम्, लक्ष्यप्राप्तिः च सुनिश्चितं करोति।',
            marks: 3
          }
        ],
        flashcards: [
          { id: 'fc-s1-1', front: 'सत्यं वद, धर्मं चर', back: 'तैत्तिरीयोपनिषद्' },
          { id: 'fc-s1-2', front: 'विद्यार्थी का प्रमुख कर्तव्य', back: 'स्वाध्याय और अनुशासन' }
        ]
      },
      {
        id: 'san-2',
        number: 2,
        titleEn: 'Bhaswati Chapter 2 - विधिविलासः (Play of Fate / Wisdom)',
        titleHi: 'भास्वती - द्वितीयः पाठः (विधिविलासः)',
        summaryEn: 'Subhashitas (wise sayings) from classical Sanskrit literature on fate, human effort, virtue, and friendship.',
        summaryHi: 'संस्कृत साहित्य के सुभाषितों के माध्यम से भाग्य, पुरुषार्थ, सदाचार और सच्ची मित्रता पर प्रकाश।',
        keyPoints: [
          'सुभाषितानि हमें जीवन जीने की कला सिखाते हैं।',
          'उद्योगिनं पुरुषसिंहं उपैति लक्ष्मीः (परिश्रमी व्यक्ति को ही सफलता मिलती है)।',
          'शब्दरूप, धातुरूप और अनुवाद का अभ्यास।'
        ],
        questions: [
          {
            id: 's2-1',
            type: 'vsa',
            question: 'कः लक्ष्मीं प्राप्नोति?',
            answer: 'उद्योगिनं (परिश्रमी पुरुषम्)।',
            marks: 1
          }
        ],
        flashcards: [
          { id: 'fc-s2-1', front: 'उद्योगिनं पुरुषसिंहं...', back: 'उपैति लक्ष्मीः (परिश्रम से ही लक्ष्मी मिलती है)' }
        ]
      }
    ]
  }
];
