import { SOCIAL_LINKS } from "./stories";

/**
 * Links used on the /thank-you/ page.
 * Fill the two TODO values before going live. Empty strings hide that card.
 */
export const THANK_YOU_LINKS = {
  // "?sub_confirmation=1" opens YouTube's subscribe pop-up straight away.
  youtubeSubscribe: `${SOCIAL_LINKS.youtube}?sub_confirmation=1`,
  instagram: SOCIAL_LINKS.instagramKids,
  // TODO: Google Business Profile > "Ask for reviews" > copy the link
  // (looks like https://g.page/r/XXXX/review).
  googleReview: "",
  // TODO: Razorpay Payment Page or Payment Button link for contributions.
  support: "",
} as const;

/** What the visitor just did. Comes from ?type= in the URL (never put email or name there). */
export type ThankYouType = "free" | "ebook" | "book" | "support" | "enquiry";

export const THANK_YOU_TYPES: ThankYouType[] = ["free", "ebook", "book", "support", "enquiry"];

type Copy = { title: string; body: string; steps: string[] };

export const THANK_YOU_COPY: Record<"en" | "hi", Record<ThankYouType, Copy>> = {
  en: {
    free: {
      title: "Your free ebook is on its way!",
      body: "We've sent a confirmation email. Tap the button inside it and your book arrives in the same inbox.",
      steps: [
        "Open the email from hello@pratibhakanoo.com",
        "Tap “Confirm my email”",
        "Your ebook lands in your inbox. Not there? Check Promotions or Spam.",
      ],
    },
    ebook: {
      title: "Payment received. Thank you!",
      body: "Your ebook and GST invoice are on their way to your inbox right now.",
      steps: [
        "Look for an email from hello@pratibhakanoo.com",
        "Download the ebook from the link inside",
        "Nothing in 15 minutes? Check Spam, then write to us.",
      ],
    },
    book: {
      title: "Your book order is confirmed!",
      body: "We'll pack it with care and email you the tracking details once it ships.",
      steps: [
        "Order confirmation is in your inbox",
        "We dispatch within 2 working days",
        "Tracking link follows by email",
      ],
    },
    enquiry: {
      title: "Thank you, your message is on its way to Pratibha!",
      body: "She will reply by email, or on WhatsApp if you shared your number.",
      steps: [],
    },
    support: {
      title: "Thank you for supporting the stories!",
      body: "Your contribution helps Pratibha record more stories for children. A receipt is on its way to your inbox.",
      steps: [],
    },
  },
  hi: {
    free: {
      title: "आपकी मुफ़्त ई-बुक रास्ते में है!",
      body: "हमने एक पुष्टि ईमेल भेजा है। उसमें दिए बटन को दबाइए, किताब उसी इनबॉक्स में आ जाएगी।",
      steps: [
        "hello@pratibhakanoo.com से आया ईमेल खोलिए",
        "“Confirm my email” दबाइए",
        "ई-बुक आपके इनबॉक्स में आ जाएगी। न दिखे तो Promotions या Spam देखिए।",
      ],
    },
    ebook: {
      title: "भुगतान मिल गया। धन्यवाद!",
      body: "आपकी ई-बुक और GST बिल अभी आपके इनबॉक्स में भेजे जा रहे हैं।",
      steps: [
        "hello@pratibhakanoo.com से आया ईमेल देखिए",
        "ईमेल में दिए लिंक से ई-बुक डाउनलोड कीजिए",
        "15 मिनट में न आए तो Spam देखिए, फिर हमें लिखिए।",
      ],
    },
    book: {
      title: "आपका किताब ऑर्डर पक्का हो गया!",
      body: "हम इसे प्यार से पैक करेंगे और भेजते ही ट्रैकिंग की जानकारी ईमेल करेंगे।",
      steps: [
        "ऑर्डर की पुष्टि आपके इनबॉक्स में है",
        "2 कार्य दिवसों में भेज दिया जाएगा",
        "ट्रैकिंग लिंक ईमेल से आएगा",
      ],
    },
    enquiry: {
      title: "धन्यवाद, आपका संदेश प्रतिभा तक पहुँच रहा है!",
      body: "वे ईमेल पर, या नंबर दिया हो तो WhatsApp पर, जवाब देंगी।",
      steps: [],
    },
    support: {
      title: "कहानियों का साथ देने के लिए धन्यवाद!",
      body: "आपके सहयोग से प्रतिभा बच्चों के लिए और कहानियाँ रिकॉर्ड कर पाएँगी। रसीद आपके इनबॉक्स में आ रही है।",
      steps: [],
    },
  },
};

export const THANK_YOU_UI = {
  en: {
    whatNext: "What happens next",
    meanwhile: "While you wait, come say hello",
    ytTitle: "Subscribe on YouTube",
    ytBody: "New bedtime stories and poems every week. Tap the bell so your child never misses one.",
    ytCta: "Subscribe free",
    igTitle: "Follow on Instagram",
    igBody: "Short reels, behind-the-scenes and story ideas for parents.",
    igCta: "Follow",
    reviewTitle: "Loved it? Leave a Google review",
    reviewBody: "Thirty seconds from you helps another parent find these stories.",
    reviewCta: "Write a review",
    supportTitle: "Keep the stories coming",
    supportBody: "If the stories help at home or in class, a small contribution of any amount keeps them free.",
    supportCta: "Support the stories",
    home: "Back to stories",
  },
  hi: {
    whatNext: "आगे क्या होगा",
    meanwhile: "तब तक, हमसे जुड़िए",
    ytTitle: "YouTube पर सब्सक्राइब करें",
    ytBody: "हर हफ़्ते नई कहानियाँ और कविताएँ। घंटी दबाइए ताकि बच्चा कोई कहानी न चूके।",
    ytCta: "मुफ़्त सब्सक्राइब करें",
    igTitle: "Instagram पर फ़ॉलो करें",
    igBody: "छोटी रील्स, पर्दे के पीछे की झलक और माता-पिता के लिए आइडिया।",
    igCta: "फ़ॉलो करें",
    reviewTitle: "पसंद आया? Google पर रिव्यू दीजिए",
    reviewBody: "आपके तीस सेकंड किसी और माता-पिता को ये कहानियाँ ढूँढने में मदद करेंगे।",
    reviewCta: "रिव्यू लिखें",
    supportTitle: "कहानियाँ चलती रहें",
    supportBody: "अगर कहानियाँ घर या कक्षा में काम आती हैं, तो कोई भी छोटी राशि इन्हें मुफ़्त रखने में मदद करती है।",
    supportCta: "सहयोग करें",
    home: "कहानियों पर लौटें",
  },
} as const;
