const navLinks = [
  { id: "hero", title: "Home" },
  { id: "about", title: "About Us" },
  { id: "menu", title: "Our Cakes" },
  { id: "contact", title: "Contact" },
];

const bakeryItemLists = [
  {
    name: "Belgian Chocolate Cake",
    country: "Freshly Baked",
    detail: "Per slice",
    price: "₹220",
  },
  {
    name: "Classic Red Velvet",
    country: "Freshly Baked",
    detail: "Per slice",
    price: "₹240",
  },
  {
    name: "Strawberry Cream Cake",
    country: "Seasonal Special",
    detail: "Per slice",
    price: "₹210",
  },
  {
    name: "Black Forest Cake",
    country: "Customer Favorite",
    detail: "Per slice",
    price: "₹230",
  },
];

const bakerySpecialLists = [
  {
    name: "Nutella Brownie",
    country: "Chef’s Special",
    detail: "Single piece",
    price: "₹130",
  },
  {
    name: "Lotus Biscoff Cheesecake",
    country: "Signature",
    detail: "Per slice",
    price: "₹260",
  },
  {
    name: "Blueberry Cheesecake",
    country: "Best Seller",
    detail: "Per slice",
    price: "₹250",
  },
  {
    name: "Cinnamon Swirl Roll",
    country: "Baked Today",
    detail: "Single piece",
    price: "₹120",
  },
];

const profileLists = [
  { imgPath: "/images/baker1.png" },
  { imgPath: "/images/baker2.png" },
  { imgPath: "/images/baker3.png" },
  { imgPath: "/images/baker4.png" },
];

const featureLists = [
  "Premium imported cocoa & cream",
  "Baked fresh every single day",
  "Custom cakes for every occasion",
  "Elegant handcrafted designs",
];

const goodLists = [
  "100% pure ingredients",
  "No artificial preservatives",
  "Handcrafted with love",
  "Soft, moist & perfectly layered",
];

const storeInfo = {
  heading: "Visit Our Bakery",
  address: "Kangeyam, Tamil Nadu, India",
  contact: {
    phone: "+91 99999 99999",
    email: "hello@sweetcrumbs.in",
  },
};

const openingHours = [
  { day: "Mon–Fri", time: "9:00am – 9:00pm" },
  { day: "Saturday", time: "9:00am – 10:00pm" },
  { day: "Sunday", time: "10:00am – 8:00pm" },
];

const socials = [
  { name: "Instagram", icon: "/images/insta.png", url: "#" },
  { name: "Facebook", icon: "/images/fb.png", url: "#" },
  { name: "YouTube", icon: "/images/yt.png", url: "#" },
];

const allCocktails = [
  {
    id: 1,
    name: "Belgian Chocolate Delight",
    image: "/images/Belgian-Chocolate-Delight.png",
    title: "Rich Layers of Pure Indulgence",
    description:
      "Made with premium Belgian cocoa and layered with silky chocolate ganache, this cake melts in your mouth with every bite.",
  },
  {
    id: 2,
    name: "Strawberry Dream Cake",
    image: "/images/Strawberry-Dream-Cake.png",
    title: "Fresh, Light & Beautifully Balanced",
    description:
      "Fluffy vanilla sponge layered with fresh strawberry compote and whipped cream, finished with delicate frosting swirls.",
  },
  {
    id: 3,
    name: "Classic Red Velvet",
    image: "/images/Classic-Red-Velvet.png",
    title: "Soft, Creamy & Irresistible",
    description:
      "A timeless favorite featuring moist red velvet sponge paired with smooth cream cheese frosting.",
  },
  {
    id: 4,
    name: "Lotus Biscoff Cheesecake",
    image: "/images/Lotus-Biscoff-Cheesecake.png",
    title: "Creamy with a Caramel Crunch",
    description:
      "A rich baked cheesecake topped with Lotus Biscoff spread and biscuit crumble for the ultimate dessert experience.",
  },
];

export {
  navLinks,
  bakeryItemLists,
  bakerySpecialLists,
  profileLists,
  featureLists,
  goodLists,
  openingHours,
  storeInfo,
  socials,
  allCocktails,
};
