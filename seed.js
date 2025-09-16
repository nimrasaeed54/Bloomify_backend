
const mongoose = require('mongoose');
const Product = require('./models/Product');
const FunFact = require('./models/FunFact');
const Category = require('./models/Category');
require('dotenv').config();

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(() => console.log('✅ MongoDB Connected'))
  .catch(err => console.log(err));
const funFacts = [
  { 
    flower: "Rose", 
    fact: "Roses are edible and used in teas and desserts.", 
    meaning: "Symbol of love",
    image: "images/singlerose.png"
  },
  { 
    flower: "Tulip", 
    fact: "Tulips can survive freezing temperatures and bloom in spring.", 
    meaning: "Perfect love",
    image: "images/tulip.png"
  },
  { 
    flower: "Sunflower", 
    fact: "Sunflowers turn to face the sun throughout the day.", 
    meaning: "Happiness and positivity",
    image: "images/sunflower.png"
  },
  { 
    flower: "Lily", 
    fact: "Lilies are toxic to cats but beautiful to humans.", 
    meaning: "Purity and renewal",
    image: "images/lily.png"
  },
  { 
    flower: "Orchid", 
    fact: "Orchids are one of the largest plant families with over 25,000 species.", 
    meaning: "Luxury and strength",
    image: "images/orchid.png"
  },
  { 
    flower: "Daisy", 
    fact: "Daisies close their petals at night and open during the day.", 
    meaning: "Innocence and cheerfulness",
    image: "https://images.unsplash.com/photo-1650399144633-27aaea235577?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8ZGFpc3l8ZW58MHwyfDB8fHww"
  },
  { 
    flower: "Lavender", 
    fact: "Lavender is used in aromatherapy to reduce stress.", 
    meaning: "Calm and serenity",
    image: "https://images.unsplash.com/photo-1636396279461-f875646332d9?q=80&w=580&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  { 
    flower: "Marigold", 
    fact: "Marigolds repel mosquitoes naturally.", 
    meaning: "Passion and creativity",
    image: "images/marigold.png"
  },
  { 
    flower: "Peony", 
    fact: "Peonies can live for over 100 years.", 
    meaning: "Honor and romance",
    image: "images/peony.png"
  },
  { 
    flower: "Carnation", 
    fact: "Carnations are often used in boutonnieres and corsages.", 
    meaning: "Love and fascination",
    image: "images/singlecarnation.png"
  },
  { 
    flower: "Chrysanthemum", 
    fact: "Chrysanthemums symbolize life and rebirth in Asia.", 
    meaning: "Longevity and joy",
    image: "images/chrysanthemum.png"
  },
  { 
    flower: "Jasmine", 
    fact: "Jasmine flowers are used in teas and perfumes.", 
    meaning: "Grace and elegance",
    image: "images/jasmine.png"
  },
  { 
    flower: "Gardenia", 
    fact: "Gardenias are prized for their fragrance and waxy petals.", 
    meaning: "Secret love and purity",
    image: "images/gardenia.png"
  },
  { 
    flower: "Hydrangea", 
    fact: "Hydrangeas change color based on soil pH.", 
    meaning: "Gratitude and abundance",
    image: "images/hydrangea.png"
  },
  { 
    flower: "Peach Blossom", 
    fact: "Peach blossoms are considered lucky in Asian cultures.", 
    meaning: "Prosperity and growth",
    image: "images/peach_blossom.png"
  }
];


const products = [
   {
    name: "Sunflower & Yellow Rose Basket",
    description: "A vibrant basket of sunflowers, yellow roses, and small fillers.",
    price: 1650,
    category: "Mixed Flowers",
    image: "images/basket.png",
    rating: 4,
    countInStock: 12,
    categories: [],
    mainCategory: "Luxury Flowers"
  },
  {
    name: "Tulip Bouquet",
    description: "Fresh white lilies symbolizing peace and purity.",
    price: 1100,
    category: "tulips",
    image: "images/tulip_bouquet.png",
    rating: 5,
    countInStock: 12,
    categories: ["bestseller", "featured"],
    mainCategory: "Bouquets"
  },

 {
    name: "Special Occasion Mix",
    description: "A cheerful mixed flower bunch for special occasions.",
    price: 700,
    category: "Mixed Flowers",
    image: "images/mix.png",
    rating: 3,
    countInStock: 25,
    categories: [],
    mainCategory: "Combos & Specials"
  },

  {
    name: "Pastel Rose Basket",
    description: "Soft pastel-colored roses arranged in a chic basket.",
    price: 1700,
    category: "Roses",
    image: "images/flower-mix.png",
    rating: 5,
    countInStock: 8,
    categories: ["featured"],
    mainCategory: "Luxury Flowers"
  },
 
  {
    name: "Sunflower Bunch",
    description: "Bright and cheerful sunflowers to bring joy and positivity.",
    price: 800,
    category: "Sunflowers",
    image: "images/sunflower_bunch.png",
    rating: 4,
    countInStock: 18,
    categories: [],
    mainCategory: "Flower Bunches"
  },

    {
    name: "Roses Bouquet",
    description: "A romantic bouquet of fresh red roses wrapped elegantly.",
    price: 1200,
    category: "Roses",
    image: "images/hero1.png",
    rating: 5,
    countInStock: 20,
    categories: ["bestseller", "featured"],
    mainCategory: "Bouquets"
  },
    {
    name: "Tulip Mix",
    description: "A colorful mix of fresh tulips wrapped beautifully.",
    price: 950,
    category: "Tulips",
    image: "images/hero6.png",
    rating: 4,
    countInStock: 15,
    categories: ["featured"],
    mainCategory: "Bouquets"
  },
  {
    name: "Special Occasion Mix",
    description: "A cheerful mixed flower bunch for special occasions.",
    price: 700,
    category: "Mixed Flowers",
    image: "images/mix.png",
    rating: 3,
    countInStock: 25,
    categories: [],
    mainCategory: "Combos & Specials"
  },
  {
    name: "Pink Roses",
    description: "A gorgeous bunch of pink roses for someone special.",
    price: 1350,
    category: "Roses",
    image: "images/pink_rose.png",
    rating: 5,
    countInStock: 8,
    categories: ["featured"],
    mainCategory: "Bouquets"
  },
  {
    name: "Classic Red Roses",
    description: "Special red roses wrapped with love and care.",
    price: 1000,
    category: "Roses",
    image: "images/roses.png",
    rating: 4,
    countInStock: 14,
    categories: ["bestseller"],
    mainCategory: "Bouquets"
  },
  {
    name: "Lilies Elegance",
    description: "Premium lilies arranged beautifully for a grand gift.",
    price: 1600,
    category: "Lilies",
    image: "images/lily-bouquet.png",
    rating: 5,
    countInStock: 6,
    categories: [],
    mainCategory: "Luxury Flowers"
  },
    {
    name: "Flowers Basket",
    description: "Elegant fresh flowers arranged in a decorative basket.",
    price: 1500,
    category: "Mixed Flowers",
    image: "images/flower-basket.png",
    rating: 5,
    countInStock: 10,
    categories: ["bestseller"],
    mainCategory: "Luxury Flowers"
  },
  {
    name: "Sunflower Glow",
    description: "Golden sunflowers to brighten any day.",
    price: 850,
    category: "Sunflowers",
    image: "images/hero4.png",
    rating: 4,
    countInStock: 20,
    categories: ["bestseller", "featured"],
    mainCategory: "Flower Bunches"
  }
];


const categories = [
  { 
    name: "Bouquets", 
    description: "Beautiful hand-tied bouquets", 
    image: "images/bouquetsun.png"
  },
  { 
    name: "Flower Bunches", 
    description: "Fresh bunches of flowers", 
    image: "images/flower-bunches.png"
  },
  { 
    name: "Luxury Flowers", 
    description: "Elegant and premium flowers", 
    image: "images/flower-basket.png"
  },
  { 
    name: "Combos & Specials", 
    description: "Unique combos and seasonal specials", 
    image: "images/flower-mix.png"
  }
];

const importData = async () => {
  try {
  
    await Category.deleteMany();
    await Product.deleteMany();
    await FunFact.deleteMany();
    const createdCategories = await Category.insertMany(categories);
    const categoryMap = {};
    createdCategories.forEach(cat => {
      categoryMap[cat.name] = cat._id;
    });

  
    const updatedProducts = products.map(p => ({
      ...p,
      mainCategory: categoryMap[p.mainCategory],
    }));
    await Product.insertMany(updatedProducts);
    await FunFact.insertMany(funFacts);

    console.log('All sample data added successfully!');
    mongoose.connection.close(); 
  } catch (err) {
    console.error(err);
    mongoose.connection.close();
    process.exit(1);
  }
};

importData();
