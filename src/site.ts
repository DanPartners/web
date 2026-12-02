/**
 * The only place to set links. Nothing else in the site holds a URL.
 *
 * - loginUrl: where "Log in" in the header goes. The dashboard is
 *   online.dan.partners | 網上單拍檔.
 * - demoUrl: where "View the demo" goes (the orders board).
 * - orderDemoUrl: the Takoyaki Party demo. The QR code in the
 *   demo section points here. It is a collection order, and nothing
 *   is charged.
 * - orderOrigin: the ordering site. Demonstration shops, their paths and
 *   their photos are listed in src/lib/demos.ts and use this origin.
 * - slashieUrl: Slashie Ltd's site, linked from the footer.
 * - whatsapp: a full link, for example "https://wa.me/44XXXXXXXXXX". Empty hides the button.
 * - email: an address, for example "hello@example.com". Empty hides the button.
 */
export const site = {
  loginUrl: "https://online.dan.partners",
  demoUrl: "https://online.dan.partners/shop/orders?demo=1",
  orderDemoUrl: "https://order.dan.partners/demo",
  orderOrigin: "https://order.dan.partners",
  slashieUrl: "https://slashie.ltd",
  whatsapp: "",
  email: "",
  /** Where the contact page sends a shop's message. */
  contactEmail: "join@dan.partners",
};
