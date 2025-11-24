// //src/data/Categories.js

// const Categories = { 

//   BagsFootwear: [
//     { heading: "Women Bags", data: ["All Women Bags", "Handbags", "Clutches", "Slingbags"] },
//     { heading: "Men Bags", data: ["All Men Bags", "Men Wallets", "Feminine Hygiene"] },
//     { heading: "Men Footwear", data: ["Sports Shoes", "Casual Shoes", "Formal Shoes", "Sandals"] },
//     { heading: "Women Footwear", data: ["Flats", "Bellies", "Juttis"] },
//   ],

//   BeautyHealth: [
//     { heading: "Make up", data: ["Face", "Eyes", "Lips", "Nails"] },
//     { heading: "Wellness", data: ["Sanitizers", "Oral Care", "Feminine Hygiene"] },
//     { heading: "Skincare", data: ["Deodorants"] },
//   ],

//   Electronics: [
//     {
//       heading: "Mobile & Accessories",
//       data: ["All Mobile & Accessories", "Smartwatches", "Mobile Holders", "Mobile cases and covers"],
//     },
//     { heading: "Appliances", data: ["All Appliances", "Grooming", "Home Appliances"] },
//   ],

//   HomeAndKitchen: [
//     {
//       heading: "Home Furnishing",
//       data: ["Bedsheets", "Doormats", "Curtains & Sheers", "Cushions & Cushion Covers", "Mattress Protectors"],
//     },
//     { heading: "Home Decor", data: ["All Home Decor", "Stickers", "Clocks", "Showpieces"] },
//     { heading: "Kitchen & Dining", data: ["Kitchen Storage", "Cookware & Bakeware"] },
//   ],

//   JewelleryAccessories: [
//     {
//       heading: "Jewellery",
//       data: ["Jewellery Set", "Earrings", "Mangalsutras", "Studs", "Bangles", "Necklaces", "Rings", "Anklets"],
//     },
//     { heading: "Women Accessory", data: ["Bags", "Watches", "Hair Accessories", "Sunglasses", "Socks"] },
//   ],

//   Kids: [
//     { heading: "Boys & Girls 2+ Years", data: ["Dresses"] },
//     { heading: "Infant 0-2 Years", data: ["Rompers"] },
//     { heading: "Toys & Accessories", data: ["Soft Toys", "Footwear", "Stationery", "Watches", "Bags & Backpacks"] },
//     { heading: "Baby Care", data: ["All Baby Care"] },
//   ],

//   Men: [
//     { heading: "Top Wear", data: ["All Top Wear", "Tshirts", "Shirts"] },
//     { heading: "Bottom Wear", data: ["Track Pants", "Jeans", "Trousers"] },
//     {
//       heading: "Men Accessories",
//       data: ["All Men Accessories", "Watches", "Belts", "Wallets", "Jewellery", "Sunglasses", "Bags"],
//     },
//     { heading: "Men Footwear", data: ["Casual Shoes", "Sports Shoes", "Sandals", "Formal Shoes"] },
//     { heading: "Ethnic Wear", data: ["Men Kurtas", "Ethnic Jackets"] },
//     { heading: "Inner & Sleep Wear", data: ["All Inner & Sleep Wear", "Vests"] },
//   ],

//   WomenEthnic: [
//     { heading: "All Women Ethnic", data: ["View All"] },
//     {
//       heading: "Sarees",
//       data: [
//         "All Sarees",
//         "Silk Sarees",
//         "Cotton Silk Sarees",
//         "Cotton Sarees",
//         "Georgette Sarees",
//         "Chiffon Sarees",
//         "Satin Sarees",
//         "Embroidered Sarees",
//       ],
//     },
//     {
//       heading: "Kurtis",
//       data: ["All Kurtis", "Anarkali Kurtis", "Rayon Kurtis", "Cotton Kurtis", "Embroidered Kurtis"],
//     },
//     { heading: "Kurta Sets", data: ["All Kurta Sets"] },
//     {
//       heading: "Suits & Dress Material",
//       data: ["All Suits & Dress Material", "Cotton Suits", "Embroidered Suits", "Chanderi Suits"],
//     },
//     { heading: "Other Ethnic", data: ["Blouses", "Dupattas", "Lehanga", "Gown", "Ethnic Bottomwear"] },
//   ],

//   WomenWestern: [
//     { heading: "Topwear", data: ["Tops", "Dresses", "Sweaters", "Jumpsuits"] },
//     { heading: "Bottomwear", data: ["Jeans", "Jeggings", "Palazzos", "Shorts", "Skirts"] },
//     { heading: "Innerwear", data: ["Bra", "Briefs"] },
//     { heading: "Sleepwear", data: ["Nightsuits", "Babydolls"] },
//   ],
//  };

// export default Categories;


const Categories = {
  WomenEthnic: [
    {
      id: "WomenEthnic",
      heading: "All Women Ethnic",
      data: [
        "Sarees",
        "Kurtis",
        "Kurta Sets",
        "Suits & Dress Material",
        "Other Ethnic",
        "Blouses",
        "Dupattas",
        "Ethnic Dresses"
      ]
    },
    {
      heading: "Shop By Collection",
      data: [
        "Cotton Sarees",
        "Silk Sarees",
        "Chiffon Sarees",
        "Georgette Sarees",
        "Crepe Sarees",
        "Banarasi Sarees",
        "South Indian Sarees",
        "Wedding Sarees"
      ]
    }
  ],
  WomenWestern: [
    {
      heading: "Topwear",
      data: [
        "Tops",
        "Dresses",
        "Sweaters",
        "Jumpsuits",
        "T-Shirts",
        "Shirts",
        "Blazers",
        "Shrugs"
      ]
    },
    {
      heading: "Bottomwear",
      data: [
        "Jeans",
        "Jeggings",
        "Palazzos",
        "Shorts",
        "Skirts",
        "Trousers & Capris",
        "Leggings",
        "Plus Size"
      ]
    }
  ],
  Men: [
    {
      heading: "Top Wear",
      data: [
        "T-Shirts",
        "Shirts",
        "Kurtas",
        "Suits",
        "Blazers",
        "Sweaters",
        "Jackets",
        "Hoodies"
      ]
    },
    {
      heading: "Bottom Wear",
      data: [
        "Jeans",
        "Trousers",
        "Shorts",
        "Track Pants",
        "Formal Pants",
        "Joggers",
        "Chinos",
        "Three-Fourths"
      ]
    }
  ],
  Kids: [
    {
      heading: "Boys & Girls 2+ Years",
      data: [
        "Dresses",
        "T-Shirts",
        "Clothing Sets",
        "Shorts",
        "Jeans",
        "Track Pants",
        "Party Wear",
        "Innerwear"
      ]
    },
    {
      heading: "Infant 0-2 Years",
      data: [
        "Rompers",
        "Clothing Sets",
        "T-Shirts",
        "Dresses",
        "Bottom Wear",
        "Winter Wear",
        "Innerwear",
        "Footwear"
      ]
    }
  ],
  HomeAndKitchen: [
    {
      heading: "Home Furnishing",
      data: [
        "Bedsheets",
        "Curtains",
        "Cushions & Covers",
        "Blankets",
        "Towels",
        "Carpets",
        "Kitchen Linen",
        "Floor Mats"
      ]
    },
    {
      heading: "Kitchen & Dining",
      data: [
        "Cookware",
        "Storage",
        "Kitchen Tools",
        "Dining & Serving",
        "Kitchen Storage",
        "Cleaning Supplies",
        "Containers",
        "Appliances"
      ]
    }
  ],
  BeautyHealth: [
    {
      heading: "Make up",
      data: [
        "Face",
        "Eyes",
        "Lips",
        "Nails",
        "Brushes",
        "Makeup Kits",
        "Makeup Remover",
        "Primer"
      ]
    },
    {
      heading: "Wellness",
      data: [
        "Sanitizers",
        "Oral Care",
        "Feminine Hygiene",
        "Health Supplements",
        "Body Care",
        "Men Grooming",
        "Fragrances",
        "Ayurveda"
      ]
    }
  ],
  JewelleryAccessories: [
    {
      heading: "Jewellery",
      data: [
        "Necklaces",
        "Earrings",
        "Rings",
        "Bangles",
        "Pendants",
        "Bracelets",
        "Anklets",
        "Jewellery Sets"
      ]
    },
    {
      heading: "Accessories",
      data: [
        "Watches",
        "Sunglasses",
        "Belts",
        "Wallets",
        "Bags",
        "Hair Accessories",
        "Phone Cases",
        "Travel Accessories"
      ]
    }
  ],
  BagsFootwear: [
    {
      heading: "Women Bags",
      data: [
        "Handbags",
        "Clutches",
        "Slingbags",
        "Tote Bags",
        "Wallets",
        "Backpacks",
        "Shopping Bags",
        "Shoulder Bags"
      ]
    },
    {
      heading: "Men Bags",
      data: [
        "Wallets",
        "Backpacks",
        "Messenger Bags",
        "Laptop Bags",
        "Briefcases",
        "Travel Bags",
        "Sports Bags",
        "Duffle Bags"
      ]
    }
  ],
  Electronics: [
    {
      heading: "Mobile & Accessories",
      data: [
        "Mobile Cases",
        "Headphones",
        "Power Banks",
        "Screenguards",
        "Memory Cards",
        "Smartwatches",
        "Mobile Holders",
        "Mobile Chargers"
      ]
    },
    {
      heading: "Appliances",
      data: [
        "Headphones",
        "Speakers",
        "Cameras",
        "Gaming",
        "Storage",
        "Computer Peripherals",
        "Smart Home",
        "Powerbanks"
      ]
    }
  ]
};

export default Categories;
