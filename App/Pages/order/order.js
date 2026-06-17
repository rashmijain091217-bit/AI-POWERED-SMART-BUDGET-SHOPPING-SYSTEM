import { Auth } from '../../auth.js';
import { initChatbot } from '../../bot.js';



const API_BASE_URL = "http://localhost:5000/api"; 

Auth.checkAuth();
initChatbot();

let cartItems = [];

document.addEventListener('DOMContentLoaded', () => {
    loadCartFromStorage();
    setupCheckoutListeners();
});

function loadCartFromStorage() {
    const storedCart = localStorage.getItem('active_cart');
    if (storedCart) {
        cartItems = JSON.parse(storedCart);
    }
    renderCart();
}

function renderCart() {
    const listContainer = document.getElementById('cartItemsList');
    const totalCountSpan = document.getElementById('cartTotalCount');
    
    totalCountSpan.innerText = cartItems.length;

    if (cartItems.length === 0) {
        listContainer.innerHTML = `
            <div class="empty-cart-state">
                <span style="font-size: 50px;">🛒</span>
                <h4 style="margin: 15px 0 5px; color:#333;">Aapka cart khaali hai!</h4>
                <p style="color:#777; font-size:14px; margin-bottom:20px;">Dashboard par jaakar kuch shaandar products add karein.</p>
                <a href="../Home/home.html" class="btn btn-lavender" style="text-decoration:none; display:inline-block;">Go to Shop</a>
            </div>
        `;
        updateSummary(0);
        return;
    }

    listContainer.innerHTML = '';
    cartItems.forEach((item, index) => {
        listContainer.innerHTML += `
            <div class="cart-item-row">
                <img src="${item.img}" alt="${item.name}" class="cart-item-icon">
                <div class="cart-item-details">
                    <h4>${item.name}</h4>
                    <p>${item.category}</p>
                </div>
                <div class="cart-item-price">${item.price}</div>
                <button class="btn-remove" data-index="${index}">🗑️</button>
            </div>
        `;
    });

    setupRemoveListeners();
    
    calculateTotals();
}

// 3. Remove Item Implementation
function setupRemoveListeners() {
    const removeButtons = document.querySelectorAll('.btn-remove');
    removeButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const indexToRemove = parseInt(e.target.getAttribute('data-index'));
            
            // State list se item uda diya
            cartItems.splice(indexToRemove, 1);
            
            // Updated list ko local storage mein sync kiya
            localStorage.setItem('active_cart', JSON.stringify(cartItems));
            
            // UI re-render kiya
            renderCart();
        });
    });
}

function calculateTotals() {
    let grandTotal = 0;
    
    cartItems.forEach(item => {
        // Agar price string hai "₹4,999", toh use pure number (4999) mein convert karna padega
        let priceNum = item.price;
        if (typeof priceNum === 'string') {
            priceNum = parseInt(priceNum.replace(/[^0-9]/g, ''), 10);
        }
        grandTotal += (priceNum || 0);
    });

    updateSummary(grandTotal);
    return grandTotal; // Return total taaki checkout ke waqt use kiya ja sake
}

function updateSummary(totalAmount) {
    // Format number into Indian Currency Text
    const formattedPrice = `₹${totalAmount.toLocaleString('en-IN')}`;
    
    document.getElementById('subtotalPrice').innerText = formattedPrice;
    document.getElementById('finalTotalPrice').innerText = formattedPrice;
}

function setupCheckoutListeners() {
    document.getElementById('btnPaySuccess').addEventListener('click', async () => {
        if (cartItems.length === 0) return alert('Cart khali hai! 😅');
        
        const totalAmount = calculateTotals();

        // Items format karein
        const formattedItems = cartItems.map(item => ({
            productId: item._id || item.id,
            title: item.name,
            price: typeof item.price === 'string' ? parseInt(item.price.replace(/[^0-9]/g, ''), 10) : item.price,
            quantity: item.quantity || 1
        }));

        // Kiuki abhi token nahi hai, toh ek temporary/mock User ID yahan rakh rahe hain.
        // Aapke MongoDB database mein jo user create hua ho, uski '_id' yahan copy-paste kar dena.
        const mockUserId = "65f1a2b3c4d5e6f7a8b9c0d1"; 

        try {
            const response = await fetch(`${API_BASE_URL}/orders`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
               },
                body: JSON.stringify({
                    userId: mockUserId, // Yeh bhej rahe hain backend ko
                    items: formattedItems,
                    totalAmount: totalAmount
                })
            });

            const data = await response.json();

            if (response.ok) {
                localStorage.removeItem('active_cart');
                window.location.href = '../success/success.html';
            } else {
                alert(`Order failed: ${data.error}`);
            }
        } catch (error) {
            console.error('Error:', error);
            alert('Server error!');
        }
    });
}