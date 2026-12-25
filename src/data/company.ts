/**
 * Legal details shown on the policy pages and in the footer.
 * Edit only this file to update the business details everywhere.
 *
 * TODO before going live: replace every value marked TODO.
 */
export const COMPANY = {
  legalName: "Jal Jaivik Bazaar Private Limited",
  brand: "Story with Pratibha",
  website: "https://www.pratibhakanoo.com",
  companyWebsite: "https://www.jaljaivikbazaar.com",
  cin: "U72900WB2020PTC238736",
  gstin: "19AAECJ8873B1ZB",
  // TODO: full registered office address exactly as on the Certificate of Incorporation
  registeredOffice: "Champashree Anchal, Siliguri, West Bengal 734003, India",
  email: "jaljaivikbazaar@gmail.com", // TODO: confirm (or use the company email)
  phone: "+91 96414 43962", // TODO: confirm this number may be shown publicly
  supportHours: "Monday to Friday, 10:00 am to 5:00 pm IST",
  grievanceOfficer: {
    name: "Papan Das", // TODO: name of the director acting as Grievance Officer
    designation: "Director",
    email: "papan.das@jaljaivikbazaar.com",
  },
  jurisdiction: "Siliguri, West Bengal", // TODO: confirm courts for disputes
  /** Date shown as "Last updated" on every policy page. */
  lastUpdated: "1 December 2026",
} as const;

/**
 * Shop settings for ebooks and printed books. Shown on the Shipping, Refund and Terms pages.
 * TODO: confirm each value with how you actually fulfil orders.
 */
export const STORE = {
  shipsTo: "addresses within India",
  dispatchDays: "2 working days", // order placed → handed to courier
  deliveryDays: "3 to 7 working days after dispatch", // metro cities sooner, remote areas later
  shippingFee: "₹60 per order", // TODO: your courier rate
  freeShippingAbove: "₹499", // TODO: or "" to remove the free-shipping line
  courierPartners: "India Post or a trusted private courier", // TODO: e.g. Shiprocket, Delhivery
  returnWindowDays: 7, // days after delivery to report a damaged / wrong book
  cashOnDelivery: false,
  /** Printed books are also sold on Amazon; those orders follow Amazon's policies. */
  amazonStoreUrl: "", // TODO: Amazon listing or author page URL, once live
  amazonAffiliate: false, // set true if Amazon links are Amazon Associates (affiliate) links
} as const;

export const LEGAL_LINKS = [
  { href: "/contact/", label: "Contact us" },
  { href: "/terms/", label: "Terms & conditions" },
  { href: "/privacy-policy/", label: "Privacy policy" },
  { href: "/refund-policy/", label: "Refund & cancellation" },
  { href: "/shipping-delivery/", label: "Shipping & delivery" },
] as const;
