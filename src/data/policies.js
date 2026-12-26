// Policy pages. These are working drafts, not legal advice.
//
// BEFORE LAUNCH
// 1. Replace everything in [square brackets].
// 2. Have the business owner and a legal adviser review and approve the text.
// 3. Set POLICIES_APPROVED to true. That removes the draft notice from each page.
//
// The privacy policy describes how this website works today. Update it if you add
// analytics, payments, a database or another email provider.

export const POLICIES_APPROVED = false;

export const policies = {
  privacy: {
    title: "Privacy Policy",
    description: "What information this website collects, why, and where it goes.",
    updated: "[Date]",
    sections: [
      {
        heading: "Who we are",
        body: [
          "This website is run by [registered business name], [registered address]. For anything about your data, write to [privacy contact email].",
        ],
      },
      {
        heading: "What you give us",
        body: ["We only receive what you type into a form and send:"],
        list: [
          "Trade enquiries: your name, business name and type, city and state, mobile number, and, if you add them, your email address, GSTIN, message and the products and quantities you ask about",
          "Contact form: your name, email address, message and, if you add it, your mobile number",
          "Newsletter: your email address",
        ],
      },
      {
        heading: "Where it goes",
        body: [
          "When you send an enquiry, the website passes it to our business inbox through Google’s Gmail service, and to our business WhatsApp through Meta’s WhatsApp Business Platform. Contact form messages go to the same inbox.",
          "This website has no accounts and no enquiry database. We keep the emails and chats we receive for as long as we need them to reply, prepare quotations, supply orders we agree with you and meet legal and tax rules.",
          "We don’t sell your information.",
        ],
      },
      {
        heading: "What stays in your browser",
        body: [
          "Your enquiry list is saved in your browser’s local storage, on your device. The details of your last enquiry are kept for the confirmation page until you close the tab. You can remove all of this by clearing your browser data.",
          "We don’t set advertising or analytics cookies.",
        ],
      },
      {
        heading: "Technical information",
        body: [
          "Our hosting provider, [hosting provider], may log standard details such as IP addresses to keep the website secure. We also use your IP address for a short time to limit repeated form submissions.",
        ],
      },
      {
        heading: "Your choices",
        body: [
          "You can ask for a copy of your information, or ask us to correct or delete it. You can leave the newsletter at any time. If you have a complaint, contact our grievance officer: [name and contact details].",
        ],
      },
    ],
  },

  terms: {
    title: "Terms & Conditions",
    description: "The terms for using this website and sending trade enquiries to RANTHAM.",
    updated: "[Date]",
    sections: [
      {
        heading: "About these terms",
        body: [
          "These terms apply when you use this website or send an enquiry through it. The website is run by [registered business name].",
        ],
      },
      {
        heading: "Enquiries and quotations",
        body: [
          "This website is a catalogue for trade buyers. It doesn’t sell online, show prices or take payments.",
          "Sending an enquiry asks us for a quotation. It isn’t an order, and it doesn’t commit you or us to anything.",
          "Prices, minimum order quantities, delivery, payment and credit terms are set out in the quotation or agreement we send you, and those terms apply to any order you place with us.",
        ],
      },
      {
        heading: "Product information",
        body: [
          "We try to show products accurately, but colours can look different on screen and packaging may change. Ingredient descriptions on this website are a general guide: always read the pack label for ingredients, allergens and storage, and ask us for specifications before you buy.",
          "Recipes and tips are for general guidance. Adjust them to your own health needs.",
        ],
      },
      {
        heading: "Using this website",
        body: [
          "Please don’t misuse the website, send spam through its forms or try to disrupt it. The RANTHAM name, logo, text and design belong to [registered business name] or its licensors.",
        ],
      },
      {
        heading: "Responsibility and governing law",
        body: [
          "Nothing in these terms limits any rights you have by law. Indian law applies, and disputes go to the courts in [city, state].",
        ],
      },
    ],
  },
};
