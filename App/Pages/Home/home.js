import { Auth } from '../../auth.js';
import { initChatbot } from '../../bot.js';

const API_BASE_URL = "http://localhost:5000/api"; 

const user = localStorage.getItem('lavender_session') ? JSON.parse(localStorage.getItem('lavender_session')) : null;
const cartData = localStorage.getItem('active_cart');

// Cart count setup from local storage
let cart = cartData ? JSON.parse(cartData) : [];
document.getElementById('cartCount').innerText = cart.length;

initChatbot();

// Global variable backend se aaye hue products ko store karne ke liye
let allProducts = []; 

if (user) {
    document.getElementById('dashUser').innerText = user.name.split(' ')[0]; // First name only
    fetchProducts();
}

// 1. Fetching Data from Backend API
async function fetchProducts() {
    const statusText = document.getElementById('productStatus');
    try {
        // Aapki backend API se data fetch ho raha hai
        const response = await fetch(`${API_BASE_URL}/products/`);
        if (!response.ok) throw new Error("Network response was not ok");
        
        allProducts = await response.json();
        
        statusText.innerText = `Showing all ${allProducts.length} premium products`;
        
        // Dynamically categories banana aur products render karna
        renderCategoryChips();
        renderProducts(allProducts);

    } catch (err) {
        console.error(err);
        statusText.innerText = "Failed to load products from server. ❌";
    }
}

// 2. Dynamic Category Chips Generator
function renderCategoryChips() {
    const container = document.getElementById('categoriesContainer');
    
    // Sabhi products se unique categories extract karna
    const categories = ['all', ...new Set(allProducts.map(p => p.category))];
    
    container.innerHTML = ''; // Purani static buttons saaf karo
    
    categories.forEach((cat, index) => {
        const btn = document.createElement('button');
        btn.className = `category-chip ${index === 0 ? 'active' : ''}`;
        btn.setAttribute('data-category', cat);
        // Pehla button 'All Products' dikhaye, baaki dynamic names
        btn.innerText = cat === 'all' ? 'All Products' : cat;
        
        // Click Listener for filtering
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.category-chip').forEach(c => c.classList.remove('active'));
            btn.classList.add('active');
            
            const searchBar = document.getElementById('searchBar');
            filterItems(searchBar.value.toLowerCase().trim(), cat);
        });
        
        container.appendChild(btn);
    });
}

// 3. DOM Rendering Engine
function renderProducts(productsList) {
    const grid = document.getElementById('productsGrid');
    grid.innerHTML = ''; // Purana maal saaf karo

    if(productsList.length === 0) {
        grid.innerHTML = `<p style="grid-column: 1/-1; text-align:center; padding: 40px; color:#666;">No products match your criteria. 🔍</p>`;
        return;
    }

    productsList.forEach(prod => {
        // Backend MongoDB mein '_id' hoti hai, isliye prod._id use kiya hai
        const cardHTML = `
            <div class="product-card" data-id="${prod._id}">
                <img src="${prod.img}" alt="${prod.name}" class="product-img-box">
                <div class="product-info">
                    <span class="product-category">${prod.category}</span>
                    <h4 class="product-title">${prod.name}</h4>
                    <p style="font-size:12px; color:#777; margin: 4px 0;">Unit: ${prod.unit}</p>
                    <div class="product-footer">
                        <span class="product-price">₹${prod.price}</span>
                        <button class="btn btn-green addToCartBtn" data-id="${prod._id}" style="padding:6px 12px; font-size:12px;">Add +</button>
                    </div>
                </div>
            </div>
        `;
        grid.innerHTML += cardHTML;
    });

    setupCartListeners();
}

// 4. Filtering & Searching Engine
const searchBar = document.getElementById('searchBar');
searchBar.addEventListener('input', () => {
    const query = searchBar.value.toLowerCase().trim();
    const activeChip = document.querySelector('.category-chip.active');
    const activeCat = activeChip ? activeChip.getAttribute('data-category') : 'all';
    
    filterItems(query, activeCat);
});

function filterItems(searchQuery, category) {
    let filtered = allProducts;

    // Filter by Category
    if (category !== 'all') {
        filtered = filtered.filter(p => p.category === category);
    }

    // Search by Name (Yahan pehle p.title tha, use correct karke p.name kiya)
    if (searchQuery !== '') {
        filtered = filtered.filter(p => p.name && p.name.toLowerCase().includes(searchQuery));
    }

    renderProducts(filtered);
    document.getElementById('productStatus').innerText = `Found ${filtered.length} matching entries`;
}

// 5. Cart Simulation Mechanism
function setupCartListeners() {
    document.querySelectorAll('.addToCartBtn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const pId = e.target.getAttribute('data-id');
            const selectedItem = allProducts.find(p => p._id === pId);
            
            if (selectedItem) {
                cart.push(selectedItem);
                document.getElementById('cartCount').innerText = cart.length;
                localStorage.setItem('active_cart', JSON.stringify(cart));
                
                // Feedback Effect
                e.target.innerText = "Added ✓";
                e.target.style.background = "#1b5e20";
                setTimeout(() => {
                    e.target.innerText = "Add +";
                    e.target.style.background = ""; // Reset to CSS default
                }, 800);
            }
        });
    });
}

document.getElementById('logout').addEventListener('click', () => Auth.logout());