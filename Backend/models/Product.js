const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
    name: { 
        type: String, 
        required: true 
    },
    category: { 
        type: String, 
        required: true 
    },
    price: { 
        type: Number, 
        required: true 
    },
    unit: { 
        type: String, 
        required: true  // Jaise: "5kg", "1L", "6pcs"
    },
    img: { 
        type: String, 
        required: true  // Product ki image ka URL save karne ke liye
    },
    tags: { 
        type: [String], // Strings ka array (Jaise: ["staple", "grain"])
        default: [] 
    }
}, { 
    timestamps: true // Yeh automatically 'createdAt' aur 'updatedAt' fields add kar dega
});

module.exports = mongoose.model('Product', ProductSchema);