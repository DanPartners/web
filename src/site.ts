/**
 * The only place to set links. Nothing else in the site holds a URL.
 *
 * - siteUrl: this website's own address, for the share image, robots.txt
 *   and the sitemap. dan.partners redirects here.
 * - loginUrl: where "Sign in" in the header goes. The dashboard is
 *   online.dan.partners | 網上單拍檔.
 * - demoUrl: where "Demo dashboard" goes (the orders board
 *   demo at online.dan.partners). Opens without a sign-in when ?demo=1.
 * - floorDemoUrl: the floor plan of Elm & Co, the restaurant in the home
 *   page's demo. It opens without a sign-in too.
 * - cafeDemoUrl, takeawayDemoUrl: the orders boards of Mill Lane Café and
 *   Pearl Party, where "Open the demo dashboard" goes on the pages for cafés and
 *   takeaways (DAN-230). A restaurant's page opens floorDemoUrl.
 *
 * Every link to the dashboard is a DashboardLink, which adds the language
 * being read to the address: ?lang=zh or ?lang=en (DAN-231).
 * - orderDemoUrl: the Takoyaki Party demo, the stall in the home page's
 *   demo. It is a collection order, and nothing is charged.
 * - orderOrigin: the ordering site. Demonstration shops and their paths are
 *   listed in src/lib/demos.ts and use this origin.
 * - cloudOrigin: the Dan cloud, which takes the form to join Dan. No page
 *   loads anything from it: its address sets a cookie (DAN-285).
 * - slashieUrl: Slashie Ltd's site, linked from the footer.
 * - whatsapp: a full link, for example "https://wa.me/44XXXXXXXXXX". Empty hides the button.
 * - email: an address, for example "hello@example.com". Empty hides the button.
 */
export const site = {
  siteUrl: "https://www.dan.partners",
  loginUrl: "https://online.dan.partners",
  demoUrl: "https://online.dan.partners/shop/orders?demo=1",
  floorDemoUrl: "https://online.dan.partners/shop/floor?demo=elm-and-co",
  cafeDemoUrl: "https://online.dan.partners/shop/orders?demo=mill-lane",
  takeawayDemoUrl: "https://online.dan.partners/shop/orders?demo=pearl-party",
  orderDemoUrl: "https://order.dan.partners/demo",
  orderOrigin: "https://order.dan.partners",
  cloudOrigin: "https://cloud.dan.partners",
  slashieUrl: "https://slashie.ltd",
  whatsapp: "",
  email: "",
  /** Where the contact page sends a shop's message. */
  contactEmail: "hello@dan.partners",
};
