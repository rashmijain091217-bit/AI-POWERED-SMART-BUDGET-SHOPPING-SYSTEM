const express = require('express');
const cors = require('cors');
const path = require('path');
const bcrypt = require('bcryptjs');
const dbconnect = require('./config/connection');

const User = require('./models/User');
const Product = require('./models/Product');

const { router: authRoutes } = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');
const orderRoutes = require('./routes/orderRoutes');

require('dotenv').config();

dbconnect();
const app = express();
const PORT = process.env.PORT || 5000;
app.use(express.json());
app.use(cors())     

// 📦 Saare 34 Products ka Data Array (id bina, MongoDB khud handle karega)
const PRODUCTS = [
    { name: "Basmati Rice (5kg)", category: "Staples", price: 299, unit: "5kg", img: "https://aapkabazar.co/_next/image?url=https%3A%2F%2Fimage.aapkabazar.co%2Fproduct%2F6335%2F1737374916107.png%3Ftype%3Dpng&w=1080&q=75", tags: ["staple","grain"] },
    { name: "Toor Dal (1kg)", category: "Staples", price: 149, unit: "1kg", img: "https://tiimg.tistatic.com/fp/1/006/962/healthy-natural-toor-dal-118.jpg", tags: ["dal","protein"] },
    { name: "Wheat Flour (5kg)", category: "Staples", price: 189, unit: "5kg", img: "https://www.dhatuorganics.com/cdn/shop/files/Stock-2-10.jpg?v=1775487445&width=900", tags: ["flour","staple"] },
    { name: "Sugar (1kg)", category: "Staples", price: 45, unit: "1kg", img: "https://www.gorevizon.com/wp-content/uploads/2021/06/sugar4.jpg", tags: ["sweet","staple"] },
    { name: "Salt (1kg)", category: "Staples", price: 20, unit: "1kg", img: "https://cdn11.bigcommerce.com/s-ilgxsy4t82/images/stencil/1280x1280/products/308294/975216/81yAzNjJEkL._SL1500___52503.1732015738.jpg?c=1&imbypass=on", tags: ["seasoning","staple"] },
    { name: "Cooking Oil (1L)", category: "Staples", price: 130, unit: "1L", img: "https://purvina.in/cdn/shop/files/6.jpg?v=1707300406&width=3000", tags: ["oil","staple"] },
    { name: "Tomatoes (1kg)", category: "Vegetables", price: 30, unit: "1kg", img: "https://www.lovefoodhatewaste.com/sites/default/files/styles/twitter_card_image/public/2022-08/Tomatoes-sh769524253.jpg.webp?itok=QYFYzSFr", tags: ["vegetable","fresh"] },
    { name: "Onions (2kg)", category: "Vegetables", price: 40, unit: "2kg", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSY-7VH_3eMmXysLFT6GpfwRPc2QKOZyIJnLw&s", tags: ["vegetable","fresh"] },
    { name: "Potatoes (2kg)", category: "Vegetables", price: 35, unit: "2kg", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSW0qUaji3mZOapg2c7_hd3hD_fT1AxK4n_Mg&s", tags: ["vegetable","fresh"] },
    { name: "Spinach (500g)", category: "Vegetables", price: 25, unit: "500g", img: "https://goodfoodtoall.com/wp-content/uploads/2025/09/spinach.jpg", tags: ["vegetable","healthy","green"] },
    { name: "Carrots (500g)", category: "Vegetables", price: 30, unit: "500g", img: "https://www.lovefoodhatewaste.com/sites/default/files/styles/twitter_card_image/public/2022-06/Carrots.jpg.webp?itok=g2XX1gk8", tags: ["vegetable","healthy"] },
    { name: "Cauliflower (1pc)", category: "Vegetables", price: 35, unit: "1pc", img: "https://m.media-amazon.com/images/I/91EdPVzD99L.jpg", tags: ["vegetable","fresh"] },
    { name: "Bananas (6pcs)", category: "Fruits", price: 40, unit: "6pcs", img: "https://www.lovefoodhatewaste.com/sites/default/files/styles/open_graph_image/public/2022-07/Bananas.jpg.webp?itok=-9atP-ZB", tags: ["fruit","healthy"] },
    { name: "Apples (6pcs)", category: "Fruits", price: 120, unit: "6pcs", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTS_Db0jJvWe6vYScLksI8qoM2WCeHfJnSBVw&s", tags: ["fruit","healthy"] },
    { name: "Oranges (6pcs)", category: "Fruits", price: 80, unit: "6pcs", img: "https://5.imimg.com/data5/SELLER/Default/2023/4/303374829/FQ/KI/LA/64531282/gettyimages-1205638014-2000-d0fbf9170f2d43eeb046f56eec65319c.jpg", tags: ["fruit","healthy","vitamin c"] },
    { name: "Milk (1L)", category: "Dairy", price: 65, unit: "1L", img: "https://m.media-amazon.com/images/I/71TSXjY7SZL._AC_UF894,1000_QL80_.jpg", tags: ["dairy","protein"] },
    { name: "Curd (500g)", category: "Dairy", price: 40, unit: "500g", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRYOlcmPLAhHjUxTztegCWRO923bzoaKzeXnA&s", tags: ["dairy","probiotic"] },
    { name: "Paneer (200g)", category: "Dairy", price: 80, unit: "200g", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjo0qyWFgGWbq0ZE_kCkX-lu5d3sAK1VgTMw&s", tags: ["dairy","protein","vegetarian"] },
    { name: "Butter (100g)", category: "Dairy", price: 55, unit: "100g", img: "https://t4.ftcdn.net/jpg/00/43/19/75/360_F_43197563_jq0B7gBIWkVS67tf2QY2KDUFoTj5vZsV.jpg", tags: ["dairy","fat"] },
    { name: "Eggs (12pcs)", category: "Dairy", price: 90, unit: "12pcs", img: "https://media.istockphoto.com/id/1961296638/photo/egg-carton-with-white-eggs-and-brown-eggs.jpg?s=612x612&w=0&k=20&c=JYhOlHImoqPoAScT3H8JsSdoXxesf4qqfsIoNADOZyo=", tags: ["protein","breakfast"] },
    { name: "Digestive Biscuits (400g)", category: "Snacks", price: 60, unit: "400g", img: "https://m.media-amazon.com/images/I/61YTgflWKHL._AC_UF894,1000_QL80_.jpg", tags: ["snack","biscuit"] },
    { name: "Poha (500g)", category: "Snacks", price: 35, unit: "500g", img: "https://www.patanjaliayurved.net/assets/product_images/400x500/1690278893poha1kg1.png", tags: ["snack","breakfast"] },
    { name: "Oats (500g)", category: "Snacks", price: 99, unit: "500g", img: "https://m.media-amazon.com/images/I/71d0wtpbxJL.jpg", tags: ["healthy","breakfast","snack"] },
    { name: "Roasted Peanuts (200g)", category: "Snacks", price: 30, unit: "200g", img: "https://domf5oio6qrcr.cloudfront.net/medialibrary/5625/conversions/h0619g16207259183983-thumb.jpg", tags: ["snack","protein","healthy"] },
    { name: "Murmura (200g)", category: "Snacks", price: 25, unit: "200g", img: "https://www.patanjaliayurved.net/assets/product_images/400x500/16902630361.png", tags: ["snack","light"] },
    { name: "Green Tea (25 bags)", category: "Beverages", price: 99, unit: "25bags", img: "https://images.ctfassets.net/e8bhhtr91vp3/DJia3AeL6uZFtTE0KiPMs/1c8ba182e2d9be59391305459b30c9ef/Lipton-website_Mobile-Green-Teas.webp?w=800&q=50", tags: ["healthy","beverage","tea"] },
    { name: "Coffee Powder (100g)", category: "Beverages", price: 89, unit: "100g", img: "https://daromas.in/cdn/shop/files/Slide9_0a7fbb71-c6c7-4158-9300-0733e0dfd13f.jpg?v=1754387821", tags: ["beverage","coffee"] },
    { name: "Turmeric Powder (100g)", category: "Spices", price: 25, unit: "100g", img: "https://cycle.in/cdn/shop/products/Turmeric-ls.jpg?v=1707401983", tags: ["spice","healthy"] },
    { name: "Chilli Powder (100g)", category: "Spices", price: 35, unit: "100g", img: "https://healthyroots.com/cdn/shop/files/Redchilipowderatbestprice.jpg?v=1710930995&width=480", tags: ["spice","seasoning"] },
    { name: "Garam Masala (100g)", category: "Spices", price: 45, unit: "100g", img: "https://silkroadrecipes.com/wp-content/uploads/2024/06/Garam-Masala-Recipe-square.jpg", tags: ["spice","seasoning"] },
    { name: "Toothpaste (150g)", category: "Personal Care", price: 89, unit: "150g", img: "https://www.quickpantry.in/cdn/shop/files/Colgate_Strong_Teeth_Toothpaste_300_g_Quick_Pantry.jpg?v=1731146068&width=1214", tags: ["hygiene","personal care"] },
    { name: "Soap (3 bars)", category: "Personal Care", price: 60, unit: "3bars", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSAQOJkvQTrvFexr6JcmOannvijiQXakczYHw&s", tags: ["hygiene","personal care"] },
    { name: "Shampoo (200ml)", category: "Personal Care", price: 120, unit: "200ml", img: "https://lovebeautyandplanet.in/cdn/shop/files/LoveBeauty_PlanetNaturalArganOilAndLavenderAnti-frizzSmootheningShampoo_Conditioner.jpg?v=1757130578", tags: ["hygiene","personal care"] }
];

// 🚀 Database Initialization Logic (Auto Admin & Products seeding)
const seedSystemData = async () => {
    try {
        // 1. Auto-Create Admin Account
        const adminEmail = 'admin@gmail.com';
        const adminExists = await User.findOne({ email: adminEmail });
        if (!adminExists) {
            const hashedAdminPassword = await bcrypt.hash('admin123', 10);
            await User.create({
                name: 'System Admin',
                email: adminEmail,
                password: hashedAdminPassword,
                isAdmin: true
            });
            console.log('⚡ Default Admin account created (admin@gmail.com)');
        }

        // 2. Auto-Populate Products Catalog
        const productCount = await Product.countDocuments();
        if (productCount === 0) {
            await Product.insertMany(PRODUCTS);
            console.log('📦 Catalog Seeded: 34 Products imported successfully!');
        }
    } catch (err) {
        console.error('❌ Data seeding error:', err.message);
    }
};

// Seeding function ko safely setTimeout me chalaya taaki dbconnect complete ho jaye
setTimeout(seedSystemData, 5000);

app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);

app.listen(PORT, () => console.log(`Backend server running over port: ${PORT}`));