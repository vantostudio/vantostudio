import type { Project } from "./types";

export const streetmart: Project = {
  slug: "streetmart",
  index: "01",
  category: "LAUNDRY & RETAIL",
  goal: "booked",
  status: "CLIENT PROJECT",
  kind: "client",
  name: "Street Mart",
  domain: "streetmart.africa",
  href: "https://streetmart.africa",
  linkLabel: "Visit live site",
  image: "/projects/streetmart/home.webp",
  video: "/projects/streetmart/preview.webm",
  imageAlt: "Street Mart Kenya homepage with the headline Laundry day, handled",
  description:
    "A laundry pickup service and clothes shop in Chuka, built for Victor Ngaruia. Customers book a pickup or fill a bag in two minutes and send the order on WhatsApp.",
  homeDescription:
    "A laundry pickup service and clothes shop in Chuka: booking, prices, a shop with a bag, and an admin the staff run themselves.",
  tags: ["Strategy", "UX/UI", "Development", "Admin"],
  facts: [["Client", "VICTOR NGARUIA"], ["Live", "STREETMART.AFRICA"]],
  tagline: "Laundry collected, clothes delivered, one order on WhatsApp.",
  intro:
    "Street Mart Kenya collects laundry from the gate and sells mtumba and new clothes from a counter in Chuka. Vanto designed and built the site for Victor Ngaruia: laundry booking with clear prices, a shop with a bag, WhatsApp ordering, and an admin where staff add products and set prices.",
  meta: [
    ["CLIENT", "Victor Ngaruia, Street Mart Kenya"],
    ["ROLE", "Strategy, UX/UI & development"],
    ["TYPE", "Service booking and shop"],
    ["STATUS", "Live"],
  ],
  highlights: [
    ["Two minutes", "TO BOOK A PICKUP"],
    ["WhatsApp", "ORDERING"],
    ["Staff-run", "PRODUCTS AND PRICES"],
    ["Pay on delivery", "CASH OR M-PESA"],
  ],
  blocks: [
    {
      label: "THE PROMISE",
      image: "/projects/streetmart/home.webp",
      imageAlt: "Street Mart homepage showing the laundry promise and live order updates",
      title: "Say what happens to the laundry.",
      body:
        "The homepage opens on the whole service in one sentence: collected from your gate, washed, dried and ironed, and back before your deadline. Free pickup, free ironing and pay on delivery sit directly under the button, because those are the three things a first-time customer asks.",
    },
    {
      label: "THE BOOKING",
      image: "/projects/streetmart/laundry.webp",
      imageAlt: "Street Mart laundry page with baskets and duvets priced per item",
      title: "Tap what needs washing. No form.",
      body:
        "Every basket, duvet, mat and pair of shoes has a photo, a size and a flat price, so nobody has to ask what it costs. The customer taps what needs washing, picks the days, and the order goes to the shop as one WhatsApp message. There is no account to create and nothing to pay until the clothes come back.",
      summary:
        "Every basket, duvet, mat and pair of shoes has a photo and a flat price. The customer taps what needs washing, picks the days, and sends the order as one WhatsApp message. No account, no form.",
    },
    {
      label: "THE SHOP",
      image: "/projects/streetmart/shop.webp",
      imageAlt: "Street Mart shop page with search, categories and filters for mtumba and new clothes",
      title: "A shop the staff fill themselves.",
      body:
        "Clothes and shoes are listed by the people at the counter, not by a developer. Staff sign in, add a product with its photos, price and whether it is mtumba or brand new, and it appears in the shop. Laundry prices are changed the same way. Shoppers search, filter, add to a bag and send it on WhatsApp.",
      summary:
        "Staff sign in to add products with photos and prices, and to change laundry prices, without a developer. Shoppers search, filter, add to a bag and send it on WhatsApp.",
    },
    {
      label: "THE COUNTER",
      image: "/projects/streetmart/about.webp",
      imageAlt: "Street Mart about page describing laundry, the shop and rider delivery",
      title: "A real place behind the site.",
      body:
        "The site keeps pointing back to the counter at Chuka General: where it is, when it is open, and that the riders are the shop’s own. For a service that takes your clothes away, knowing where they go matters as much as the price.",
      summary:
        "The site keeps pointing back to the counter at Chuka General: where it is, when it is open, and that the riders are the shop’s own. For a service that takes your clothes away, that matters as much as the price.",
    },
  ],
  result:
    "A live service where a pickup is booked or a bag is sent in a couple of minutes on WhatsApp, and the staff run the products and prices themselves.",
  outcome:
    "A live service where a pickup is booked or a bag is sent in a couple of minutes on WhatsApp, and the staff run the products and prices themselves.",
};
