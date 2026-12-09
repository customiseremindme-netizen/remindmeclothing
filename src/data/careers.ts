/**
 * ============================================================
 *  REMIND ME — CAREERS
 *  Add, edit or remove openings here. Set `open: false` to hide
 *  a role without deleting it. Applications go to the email in
 *  src/config/site.ts.
 * ============================================================
 */

export const careers = {
  overline: "CAREERS",
  heading: "Build Global Partnerships With Us.",
  intro:
    "We're growing our reach beyond India. If you know how to open doors with clothing brands, retailers and buyers overseas, we'd like to hear from you.",
  why: [
    { title: "Work from your country", copy: "Represent a Tiruppur manufacturer in your own market, remotely." },
    { title: "Real product to sell", copy: "Knitted garments from babywear to streetwear, made in-house with full sampling support." },
    { title: "Grow with the brand", copy: "Early team members shape how we enter each new market." },
  ],
  roles: [
    {
      open: true,
      slug: "overseas-sales-associate",
      /** Date the role was published (YYYY-MM-DD) — shown to job search engines. */
      datePosted: "2026-12-09",
      /** Countries the role is open to (ISO names) — used by job search engines. */
      countries: ["United Kingdom", "Germany", "France", "Netherlands", "United Arab Emirates", "Saudi Arabia", "United States", "Canada", "Australia"],
      title: "Overseas Sales Associate",
      type: "Full-time or part-time · Commission-based options",
      location: "Remote — UK, Europe, Middle East, USA, Australia and other markets",
      summary:
        "Find and win garment manufacturing orders from clothing brands, retailers, uniform buyers and promotional companies in your country, and be their local point of contact with our factory in Tiruppur.",
      responsibilities: [
        "Identify and approach clothing brands, private-label buyers, retailers and corporate / school uniform buyers in your market",
        "Present our garment range, fabrics, printing options and MOQs, and qualify enquiries",
        "Coordinate samples, quotations and approvals between buyers and our production team",
        "Follow up on orders through production and dispatch, and keep buyers updated",
        "Share market feedback on trends, pricing and buyer expectations",
      ],
      requirements: [
        "Experience in B2B sales, apparel sourcing, buying or the garment / textile trade",
        "An existing network of brands, retailers or buyers is a strong advantage",
        "Clear written and spoken English; local language skills are a plus",
        "Self-motivated and comfortable working remotely across time zones",
        "Basic understanding of knitwear, fabrics or garment production (training provided)",
      ],
      offer: [
        "Commission on every confirmed order, with a fixed component for the right candidate",
        "Product training, sample kits and sales material",
        "Direct line to the owner and production team for fast answers",
        "Flexible hours that suit your market",
      ],
    },
  ],
  apply: {
    heading: "Apply Online",
    steps: [
      "Fill in the form with your CV and a short note about your market and buyer network.",
      "We review every application and reply within a week.",
      "Shortlisted candidates are invited to a video call.",
    ],
    note: "Don't see your role? Choose “General application” — we're always glad to hear from people who know the garment trade.",
    /** Shown above the email / WhatsApp buttons under the form. */
    altPrompt: "Prefer email or WhatsApp? Send your CV directly:",
    /** Used instead while online applications are switched off (no database connected). */
    offline: {
      heading: "How to Apply",
      steps: [
        "Email your CV and a short note about your market and buyer network.",
        "Use the subject line with the role name so we can find it quickly.",
        "Shortlisted candidates are invited to a video call.",
      ],
      note: "Don't see your role? Send a general application — we're always glad to hear from people who know the garment trade.",
    },
  },
  /** The online application form */
  form: {
    generalRole: "General application",
    experience: ["Less than 2 years", "2–5 years", "5–10 years", "More than 10 years"],
    messagePlaceholder: "Your market, the buyers or brands you know, and the products you have sold…",
    consent: "I agree that Remind Me may store my application and contact me about this and future roles.",
    submitLabel: "Send Application",
    success: {
      heading: "Application received — thank you.",
      copy: "We review every application and reply within a week. Shortlisted candidates are invited to a video call.",
    },
    demoSuccess: {
      heading: "Thanks — your details look good.",
      copy: "Online applications aren't switched on yet, so this one wasn't saved. Please email your CV using the button below so it reaches us.",
    },
  },
};
