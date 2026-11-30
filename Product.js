/*
  JUNAR JEWELS product data.
  All specifications are copied from the design sheets you supplied.
  Price is left as null on purpose: add real prices (in rupees) when ready.
  "published: false" hides a product from the shop.
  The first three are 925 silver. The last three sheets are gold designs
  (18KT / 10KT / 14KT), so they are hidden until you decide how to use them.
*/
window.PRODUCTS = [
  {
    id: "FF-LR1862",
    name: "Pear Twist Ring",
    cut: "Pear",
    metal: "925 sterling silver",
    image: "images/100382.jpg",
    price: null,
    published: true,
    blurb: "A pear-cut stone above a twisted band set with fine stones.",
    specs: [
      ["Metal", "925 sterling silver"],
      ["Silver weight", "2.15 g"],
      ["Centre stone", "CZ pear, 9.00 x 7.00 mm"],
      ["Side stones", "22 round CZ, 1.00 mm"],
      ["Ring size", "US 8"],
      ["Inner diameter", "18.16 mm"]
    ]
  },
  {
    id: "FF-LR1860",
    name: "Emerald Cut Marquise Ring",
    cut: "Emerald",
    metal: "925 sterling silver",
    image: "images/100380.jpg",
    price: null,
    published: true,
    blurb: "An emerald-cut stone framed by marquise and round side stones.",
    specs: [
      ["Metal", "925 sterling silver"],
      ["Silver weight", "2.25 g"],
      ["Centre stone", "CZ emerald cut, 8.50 x 6.50 mm"],
      ["Side stones", "4 marquise CZ, 4.00 x 2.00 mm; 2 round CZ, 2.50 mm"],
      ["Ring size", "US 8"],
      ["Inner diameter", "18.16 mm"]
    ]
  },
  {
    id: "CDL-LR1778",
    name: "Pear Solitaire Ring",
    cut: "Pear",
    metal: "925 sterling silver",
    image: "images/100370.jpg",
    price: null,
    published: true,
    blurb: "A single pear-cut stone on a slim, plain band.",
    specs: [
      ["Metal", "925 sterling silver"],
      ["Silver weight", "1.27 g"],
      ["Centre stone", "CZ pear, 9.00 x 7.00 mm"],
      ["Ring size", "US 8"],
      ["Inner diameter", "18.16 mm"]
    ]
  },

  /* Gold designs: hidden. Not 925 silver, so they do not belong in a 925 silver shop. */
  { id: "BOZ-LR114", name: "Emerald Cut Ring and Band Set", cut: "Emerald", metal: "18KT white gold", image: "images/100390.jpg", price: null, published: false, blurb: "", specs: [["Metal", "18KT white gold"], ["Ring weight", "1.24 g"], ["Band weight", "0.99 g"], ["Ring size", "US 6"]] },
  { id: "LR-7936", name: "Crossover Ring", cut: "Round", metal: "10KT white gold", image: "images/100388.jpg", price: null, published: false, blurb: "", specs: [["Metal", "10KT white gold"], ["Weight", "2.64 g"], ["Ring size", "IND 10"]] },
  { id: "LR-87", name: "Two-Tone Band", cut: "Round", metal: "14KT gold", image: "images/100384.jpg", price: null, published: false, blurb: "", specs: [["Metal", "14KT gold"], ["Weight", "2.49 g"], ["Ring size", "12"]] }
];
