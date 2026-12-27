import type { CategoryId, Lang } from "@/types";
import type { EnquiryTopic } from "./enquiry";

/**
 * All UI copy in one place. Hindi strings are a first draft,
 * so have Pratibha read them over before launch.
 */
const en = {
  brand: "Story with Pratibha",
  menu: { open: "Open menu", close: "Close menu", language: "Language" },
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
