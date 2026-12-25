import type { AudienceId, CategoryId, Lang } from "@/types";
import type { EnquiryTopic } from "./enquiry";

/**
 * All UI copy in one place. Hindi strings are a first draft,
 * so have Pratibha read them over before launch.
 */
const en = {
  brand: "Story with Pratibha",
  menu: { open: "Open menu", close: "Close menu", language: "Language" },
  nav: { home: "Home", stories: "Stories", rhymes: "Rhymes", sessions: "Sessions", enquire: "Enquire" },
  hero: {
    eyebrow: "Stories & rhymes for kids up to 8 · English + हिंदी",
    title: "Once upon a time, every single night.",
    body: "Dramatic stories full of expressions and voices that help your child imagine, listen and speak with confidence. Told by Pratibha, a storyteller, trained actor and certified child educator.",
    play: "Play tonight's story",
    enquire: "Send an enquiry",
    photoAlt: "Pratibha smiling with her microphone",
  },
  categories: {
    all: "All",
    bedtime: "Bedtime",
    rhymes: "Rhymes",
    moral: "Moral stories",
    moms: "For moms-to-be",
    tips: "Tips & tricks",
  } satisfies Record<CategoryId | "all", string>,
  stories: {
    title: "New stories",
    seeAll: "See all on YouTube",
    play: "Play",
    empty: "New stories in this shelf soon.",
    min: "min",
    prev: "Previous page",
    next: "Next page",
    page: "Page",
    pageOf: "Page {page} of {total} · swipe for more",
  },
  audiences: {
    title: "Stories for every circle",
    body: "Whether it's one child at bedtime or a hall full of families, every session is built around the listeners.",
    cta: "Plan a session",
    items: {
      parents: {
        title: "For parents",
        body: "Bedtime stories, rhymes and birthday story parties that build imagination and vocabulary.",
      },
      schools: {
        title: "For schools",
        body: "Classroom and library sessions that tie stories to values, language and listening skills.",
      },
      societies: {
        title: "For societies",
        body: "Festival evenings and weekend story circles that bring kids and families together.",
      },
    } satisfies Record<AudienceId, { title: string; body: string }>,
  },
  benefits: {
    title: "Why parents press play",
    items: [
      { title: "Sparks imagination", body: "Voices and sounds that paint pictures." },
      { title: "Confident communicators", body: "New words, and the courage to use them, in English and Hindi." },
      { title: "Calm bedtimes", body: "Soft pacing to wind down." },
      { title: "Good values", body: "Fables with a gentle moral." },
    ],
  },
  about: {
    title: "Hi, I'm Pratibha",
    subtitle: "Mom · Storyteller · Raising confident communicators",
    body: "I tell dramatic stories, with expressions and voices, to children up to 8 years old. Books, stories and imagination are my world. I used to perform on stage, and now my favourite audience is a little one at bedtime. I write and voice every story myself, and I run storytelling workshops and collaborations too.",
    badges: ["Storyteller", "Trained actor", "Certified child educator", "Workshops & collabs", "Bhubaneswar"],
  },
  enquiry: {
    title: "Send an enquiry",
    body: "Planning a storytelling session, a workshop for your school or society, or a collaboration? Tell Pratibha a little about it and she'll reply by email.",
    topicLabel: "What's it about? (optional)",
    topicPlaceholder: "Choose a topic",
    topics: {
      session: "Storytelling session or event",
      workshop: "Workshop",
      collab: "Collaboration",
      books: "Books",
      other: "Something else",
    } satisfies Record<EnquiryTopic, string>,
    name: "Your name",
    email: "Email",
    phone: "Phone or WhatsApp (optional)",
    organisation: "School, society or organisation (optional)",
    message: "Your message",
    messageHint: "Date, place, number of children, age group… anything that helps.",
    consent: "I agree that my details are used only to reply to this enquiry, as explained in the",
    privacy: "privacy policy",
    send: "Send enquiry",
    sending: "Sending…",
    checking: "Checking you're human…",
    humanCheck: "A quick, private check by Cloudflare that you're a person, not a bot.",
    humanCheckFailed: "We couldn't confirm you're human. Please tick the check again, or email us at",
    error: "Sorry, your message couldn't be sent. Please try again, or email us at",
    notConfigured: "The enquiry form isn't switched on yet. Please email us at",
    whatsapp: "Prefer WhatsApp? Chat with us",
    whatsappText: "Hello Pratibha, I have an enquiry about a storytelling session.",
  },
  player: { pause: "Pause", play: "Play", close: "Close player", nowPlaying: "Now playing" },
  footer: { rights: "pratibhakanoo.com" },
};

export type Dictionary = typeof en;

const hi: Dictionary = {
  brand: "कहानी प्रतिभा के साथ",
  menu: { open: "मेन्यू खोलें", close: "मेन्यू बंद करें", language: "भाषा" },
  nav: { home: "होम", stories: "कहानियाँ", rhymes: "कविताएँ", sessions: "सत्र", enquire: "संपर्क" },
  hero: {
    eyebrow: "8 साल तक के बच्चों के लिए कहानियाँ और कविताएँ · English + हिंदी",
    title: "एक था ज़माना… हर रात एक नई कहानी।",
    body: "हाव-भाव और अलग-अलग आवाज़ों से भरी नाटकीय कहानियाँ, जो बच्चों की कल्पना जगाएँ और उन्हें सुनना और आत्मविश्वास से बोलना सिखाएँ। कहानीकार, प्रशिक्षित अभिनेत्री और प्रमाणित बाल शिक्षिका प्रतिभा की आवाज़ में।",
    play: "आज की कहानी सुनें",
    enquire: "पूछताछ भेजें",
    photoAlt: "माइक के साथ मुस्कुराती प्रतिभा",
  },
  categories: {
    all: "सभी",
    bedtime: "सोने से पहले",
    rhymes: "कविताएँ",
    moral: "नैतिक कहानियाँ",
    moms: "होने वाली माँओं के लिए",
    tips: "टिप्स और ट्रिक्स",
  },
  stories: {
    title: "नई कहानियाँ",
    seeAll: "YouTube पर सभी देखें",
    play: "सुनें",
    empty: "इस शेल्फ़ में जल्द नई कहानियाँ।",
    min: "मिनट",
    prev: "पिछला पेज",
    next: "अगला पेज",
    page: "पेज",
    pageOf: "पेज {page} / {total} · और देखने के लिए स्वाइप करें",
  },
  audiences: {
    title: "हर समूह के लिए कहानियाँ",
    body: "सोने से पहले एक बच्चा हो या परिवारों से भरा हॉल, हर सत्र श्रोताओं के हिसाब से बनाया जाता है।",
    cta: "सत्र की योजना बनाएँ",
    items: {
      parents: {
        title: "माता-पिता के लिए",
        body: "सोने से पहले की कहानियाँ, कविताएँ और जन्मदिन पर कहानी पार्टी, जो कल्पना और शब्दावली बढ़ाएँ।",
      },
      schools: {
        title: "स्कूलों के लिए",
        body: "कक्षा और लाइब्रेरी सत्र जो कहानियों को संस्कार, भाषा और सुनने की कला से जोड़ें।",
      },
      societies: {
        title: "सोसाइटी के लिए",
        body: "त्योहार की शामें और वीकेंड कहानी मंडली, जो बच्चों और परिवारों को साथ लाएँ।",
      },
    },
  },
  benefits: {
    title: "माता-पिता क्यों पसंद करते हैं",
    items: [
      { title: "कल्पना को पंख", body: "आवाज़ें जो तस्वीरें बना दें।" },
      { title: "आत्मविश्वास से बोलना", body: "नए शब्द, और उन्हें बोलने का हौसला, अंग्रेज़ी और हिंदी में।" },
      { title: "सुकून भरी रात", body: "धीमी, शांत कहानियाँ।" },
      { title: "अच्छे संस्कार", body: "सीख देने वाली कथाएँ।" },
    ],
  },
  about: {
    title: "नमस्ते, मैं प्रतिभा हूँ",
    subtitle: "माँ · कहानीकार · आत्मविश्वासी वक्ता तैयार करती हूँ",
    body: "मैं 8 साल तक के बच्चों को हाव-भाव और अलग-अलग आवाज़ों के साथ नाटकीय कहानियाँ सुनाती हूँ। किताबें, कहानियाँ और कल्पना ही मेरी दुनिया हैं। पहले मैं मंच पर अभिनय करती थी, अब मेरे सबसे प्यारे श्रोता सोने से पहले के नन्हे बच्चे हैं। हर कहानी मैं खुद लिखती और सुनाती हूँ, और कहानी वर्कशॉप व कोलैब भी करती हूँ।",
    badges: ["कहानीकार", "प्रशिक्षित अभिनेत्री", "प्रमाणित बाल शिक्षिका", "वर्कशॉप और कोलैब", "भुवनेश्वर"],
  },
  enquiry: {
    title: "पूछताछ भेजें",
    body: "कहानी सत्र, स्कूल या सोसाइटी के लिए वर्कशॉप, या कोई कोलैब करना चाहते हैं? प्रतिभा को थोड़ा बताइए, वे ईमेल से जवाब देंगी।",
    topicLabel: "किस बारे में? (वैकल्पिक)",
    topicPlaceholder: "विषय चुनें",
    topics: {
      session: "कहानी सत्र या कार्यक्रम",
      workshop: "वर्कशॉप",
      collab: "कोलैब",
      books: "किताबें",
      other: "कुछ और",
    },
    name: "आपका नाम",
    email: "ईमेल",
    phone: "फ़ोन या WhatsApp (वैकल्पिक)",
    organisation: "स्कूल, सोसाइटी या संस्था (वैकल्पिक)",
    message: "आपका संदेश",
    messageHint: "तारीख़, जगह, बच्चों की संख्या, उम्र… जो भी मदद करे।",
    consent: "मैं सहमत हूँ कि मेरी जानकारी सिर्फ़ इस पूछताछ का जवाब देने के लिए इस्तेमाल होगी, जैसा कि यहाँ बताया गया है:",
    privacy: "गोपनीयता नीति",
    send: "पूछताछ भेजें",
    sending: "भेजा जा रहा है…",
    checking: "इंसान होने की जाँच हो रही है…",
    humanCheck: "Cloudflare की एक छोटी, निजी जाँच कि आप इंसान हैं, बॉट नहीं।",
    humanCheckFailed: "हम पुष्टि नहीं कर सके कि आप इंसान हैं। कृपया जाँच दोबारा करें, या हमें ईमेल करें:",
    error: "माफ़ कीजिए, संदेश नहीं जा सका। फिर से कोशिश करें, या हमें ईमेल करें:",
    notConfigured: "पूछताछ फ़ॉर्म अभी चालू नहीं है। कृपया हमें ईमेल करें:",
    whatsapp: "WhatsApp पसंद है? हमसे चैट करें",
    whatsappText: "नमस्ते प्रतिभा जी, मुझे कहानी सत्र के बारे में जानकारी चाहिए।",
  },
  player: { pause: "रोकें", play: "चलाएँ", close: "प्लेयर बंद करें", nowPlaying: "अभी चल रहा है" },
  footer: { rights: "pratibhakanoo.com" },
};

export const dictionaries: Record<Lang, Dictionary> = { en, hi };

/** Locale string for Intl date formatting. */
export const localeFor = (lang: Lang) => (lang === "hi" ? "hi-IN" : "en-IN");
