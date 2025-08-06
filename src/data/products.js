const products = [
  {
    id: 1,
    name: "Sectional Sofa",
    price: 25000,
    color: "Black",
    type: "Sofa",
    image: "/images/sofa1.jpg",
    description: "A stylish modern sofa for your living room."
  },
  {
    id: 2,
    name: "Lawson Sofa",
    price: 28500,
    color: "Grey",
    type: "Sofa",
    image: "/images/sofa2.jpg",
    description: "A stylish modern sofa for your living room."
  },
  {
    id: 3,
    name: "Loveseat Sofa",
    price: 35600,
    color: "Brown",
    type: "Sofa",
    image: "/images/sofa3.jpg",
    description: "A stylish modern sofa for your living room."
  },
  {
    id: 4,
    name: "Chesterfield Sofa",
    price: 18900,
    color: "Brown",
    type: "Sofa",
    image: "/images/sofa4.jpg",
    description: "A stylish modern sofa for your living room."
  },
  {
    id: 5,
    name: "Cabriole Sofa ",
    price: 25500,
    color: "Grey",
    type: "Sofa",
    image: "/images/sofa5.jpg",
    description: "A stylish modern sofa for your living room."
  },
  {
    id: 6,
    name: "Modern Sofas",
    price: 20000,
    color: "Royal Blue",
    type: "Sofa",
    image: "/images/sofa6.jpg",
    description: "A stylish modern sofa for your living room."
  },
  {
    id: 7,
    name: "Sleeper Sofa (Sofa Bed)",
    price: 12500,
    color: "White",
    type: "Sofa",
    image: "/images/sofa7.jpg",
    description: "A stylish modern sofa for your living room."
  },
  {
    id: 8,
    name: "Corner Sofa",
    price: 50000,
    color: "Pink",
    type: "Sofa",
    image: "/images/sofa8.jpg",
    description: "A stylish modern sofa for your living room."
  },
  {
    id: 9,
    name: "Platform Bed",
    price: 23000,
    color: "Brown",
    type: "Bed",
    image: "/images/bed1.jpg",
    description: "Elegant wooden Bed for Comfort Sleep."
  },
  {
    id: 10,
    name: "Canopy Bed ",
    price: 27000,
    color: "BLue",
    type: "Bed",
    image: "/images/bed2.jpg",
    description: "Elegant wooden Bed for Comfort Sleep."
  },
  {
    id: 11,
    name: "Four-Poster Bed",
    price: 218000,
    color: "Grey",
    type: "Bed",
    image: "/images/bed3.jpg",
    description: "Elegant wooden Bed for Comfort Sleep."
  },
  {
    id: 12,
    name: "Sleigh Bed",
    price: 180000,
    color: "Sandal",
    type: "Bed",
    image: "/images/bed4.jpg",
    description: "Elegant wooden Bed for Comfort Sleep."
  },
  {
    id: 13,
    name: "Murphy Bed",
    price: 53478,
    color: "Brown",
    type: "Bed",
    image: "/images/bed5.jpg",
    description: "Elegant wooden Bed for Comfort Sleep."
  },
  {
    id: 14,
    name: "Bunk Bed",
    price: 45000,
    color: "Brown",
    type: "Bed",
    image: "/images/bed6.jpg",
    description: "Elegant wooden Bed for Comfort Sleep."
  },
  {
    id: 15,
    name: "Daybed",
    price: 18000,
    color: "Black",
    type: "Bed",
    image: "/images/bed7.jpg",
    description: "Elegant wooden Bed for Comfort Sleep."
  },
  {
    id: 16,
    name: "Trundle Bed ",
    price: 45300,
    color: "White",
    type: "Bed",
    image: "/images/bed8.jpg",
    description: "Elegant wooden Bed for Comfort Sleep."
  },

  {
    id: 17,
    name: "Accent Chair",
    price: 8000,
    color: "Pink",
    type: "Chair",
    image: "/images/chair1.jpg",
    description: "Ergonomic office chair for comfortable work."
  },
  {
    id: 18,
    name: "Dining Chair",
    price: 27000,
    color: "Brown",
    type: "Chair",
    image: "/images/chair2.jpg",
    description: "Ergonomic office chair for comfortable food."
  },
  {
    id: 19,
    name: "Wingback Chair ",
    price: 4500,
    color: "Grey",
    type: "Chair",
    image: "/images/chair3.jpg",
    description: "Ergonomic office chair for comfortable work."
  },
  {
    id: 20,
    name: "Rocking Chair",
    price: 12000,
    color: "Brown",
    type: "Chair",
    image: "/images/chair4.jpg",
    description: "Ergonomic office chair for comfortable work."
  },
  {
    id: 21,
    name: "Recliner",
    price: 8000,
    color: "Black",
    type: "Chair",
    image: "/images/chair5.jpg",
    description: "Ergonomic office chair for comfortable work."
  },
  {
    id: 22,
    name: "Office Chair",
    price: 12000,
    color: "Green",
    type: "Chair",
    image: "/images/chair6.jpg",
    description: "Ergonomic office chair for comfortable work."
  },
  {
    id: 23,
    name: "Table Lamp",
    price: 12000,
    color: "Black",
    type: "Lamp",
    image: "/images/lamp1.jpg",
    description: "Ergonomic office Lamp for comfortable work."
  },
  {
    id: 24,
    name: "Floor Lamp",
    price: 12000,
    color: "Black",
    type: "Lamp",
    image: "/images/lamp2.jpg",
    description: "Ergonomic office Lamp for comfortable work."
  },
  {
    id: 25,
    name: "Desk Lamp",
    price: 12000,
    color: "Green",
    type: "Lamp",
    image: "/images/lamp3.jpg",
    description: "Ergonomic office Lamp for comfortable work."
  },
  {
    id: 26,
    name: "Wall Lamp",
    price: 12000,
    color: "White",
    type: "Lamp",
    image: "/images/lamp4.jpg",
    description: "Ergonomic office Lamp for comfortable work."
  },
  {
    id: 27,
    name: "Pendant Lamp",
    price: 12000,
    color: "Sandal",
    type: "Lamp",
    image: "/images/lamp5.jpg",
    description: "Ergonomic office Lamp for comfortable work."
  },
  {
    id: 28,
    name: "Chandelier",
    price: 12000,
    color: "Grey",
    type: "Lamp",
    image: "/images/lamp6.jpg",
    description: "Ergonomic office Lamp for comfortable work."
  },
  {
    id: 29,
    name: "Table Lamp",
    price: 12000,
    color: "Green",
    type: "Lamp",
    image: "/images/lamp7.jpg",
    description: "Ergonomic office Lamp for comfortable work."
  }
];

export default products;
