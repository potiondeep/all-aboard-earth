// Color Crew — shared by every page so the palette has one source of truth.
export const T = {
  pine: "#123A5C",      // cyanotype deep
  pineDeep: "#0B2740",  // cyanotype deepest
  ink: "#0A1F33",       // text on the accent fills; deeper than pineDeep so coral still clears contrast
  cream: "#FFF4DF",
  marigold: "#FFB53C",
  coral: "#FF5C39",
  sky: "#6FD3FF",
  leaf: "#3FA968",
};

// The band's Spotify artist page — the same one embedded on allaboardearth.com/grooves.
export const SPOTIFY_ARTIST_ID = "3PxV0vuP14pMfk7HJi1YFE";

// Where enquiries go. Only the CTA buttons carry it — showing the address beside
// them as well read as clutter. The home CTA's "or say hola" line still spells it out.
export const BOOKING_EMAIL = "allaboardearth@gmail.com";
const mailTo = (subject) => `mailto:${BOOKING_EMAIL}?subject=${encodeURIComponent(subject)}`;

export const LINKS = {
  home: "/",
  // Straight into the portal: `from=site` opens it on the music video. The site's own
  // /cool-careers page is archived (archive/cool-careers/) and redirects here too.
  coolCareers: "https://cool-careers.allaboardearth.com/s?from=site",
  edutainment: "/edutainment",
  contact: "/contact",
  regenArt: "/regenerative-art",
  gamePortal: "https://cool-careers.allaboardearth.com",
  // Every CTA opens the visitor's own mail app, pre-addressed and pre-subjected,
  // rather than sending them through the Wix booking flow. One subject per ask,
  // so the inbox sorts itself.
  bookingMail: mailTo("All Aboard Earth Booking Request"),   // "Book a show"
  demoMail: mailTo("Cool Careers Pilot Demo"),               // "Book a pilot demo"
  commissionMail: mailTo("Regenerative Art Opportunity"),    // "Commission a project"
  inquiryMail: mailTo("All Aboard Earth Inquiry"),           // "Give us a holler"
  // "Hear the music" goes straight to the artist page, not the Wix grooves page.
  spotify: `https://open.spotify.com/artist/${SPOTIFY_ARTIST_ID}`,
  youtube: "https://www.youtube.com/@allaboardearth",
  donate: "/donate",
  // The Tessa Foundation's own PayPal donate button (hosted on their PayPal; the
  // id is copied from tessafoundation.org/donate). item_name tags the gift as ours.
  paypalDonate: "https://www.paypal.com/donate?hosted_button_id=8TBTBCARCBCJG&item_name=All%20Aboard%20Earth",
  tessa: "https://www.tessafoundation.org",
  donationMail: mailTo("All Aboard Earth Donation"),
  instagram: "https://www.instagram.com/allaboardearth",
};
