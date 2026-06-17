const PRODUCTS = [
    { id: 1, name: "Basmati Rice (5kg)", category: "Staples", price: 299 },
    { id: 2, name: "Toor Dal (1kg)", category: "Staples", price: 149 },
    { id: 3, name: "Wheat Flour (5kg)", category: "Staples", price: 189 },
    { id: 16, name: "Milk (1L)", category: "Dairy", price: 65 },
    { id: 18, name: "Paneer (200g)", category: "Dairy", price: 80 },
    { id: 7, name: "Tomatoes (1kg)", category: "Vegetables", price: 30 }
    // ... add others from your original list as needed
];

let cart = [];
let chatHistory = [];
const API_KEY = "AIzaSyDmQFLZGGoWyK8d0RrJJCEjckcLJrV8eQI"; 
// const API_KEY = "AIzaSyCH3Shsc8sHqAOREngJ6ToirJT_tUzqmWA";
// const API_KEY = "AIzaSyBARgt0p6C9pQEkA3DPJaHiBuPe-CGaxD0"

// --- CART LOGIC ---
function addToCart(id) {
    const item = PRODUCTS.find(p => p.id == id);
    if (item) {
        cart.push(item);
        updateCartUI();
    }
}

function updateCartUI() {
    document.getElementById('cartCount').innerText = cart.length;
    const total = cart.reduce((s, i) => s + i.price, 0);
    document.getElementById('cartTotal').innerText = total;

    const cartItemsEl = document.getElementById('cartItems');
    cartItemsEl.innerHTML = cart.map(i => `
        <div style="display:flex; justify-content:space-between; margin-bottom:5px;">
            <span>${i.name}</span>
            <span>₹${i.price}</span>
        </div>
    `).join('');
}

function clearCart() { cart = []; updateCartUI(); }
function toggleCart() { document.getElementById('cartSidebar').classList.toggle('open'); }
function toggleBot() { document.getElementById('botContainer').classList.toggle('hidden'); }

// --- BOT LOGIC ---
function addMessage(text, sender) {
    const chatContainer = document.getElementById('botMessages');
    const msgDiv = document.createElement('div');
    msgDiv.classList.add('msg', sender);
    msgDiv.innerHTML = text;
    chatContainer.appendChild(msgDiv);
    chatContainer.scrollTop = chatContainer.scrollHeight;
    return msgDiv;
}

async function handleBotMessage() {
    const input = document.getElementById('botInput');
    const userText = input.value.trim();
    
    if (!userText) return;
    
    // 1. User message dikhao
    addMessage(userText, 'user');
    input.value = '';

    // 2. Thinking bubble create karo aur uska ID save karo
    const botMsgId = "msg-" + Date.now();
    const chatContainer = document.getElementById('botMessages');
    const thinkingDiv = document.createElement('div');
    thinkingDiv.classList.add('msg', 'bot');
    thinkingDiv.id = botMsgId;
    thinkingDiv.innerText = "Soch raha hoon...";
    chatContainer.appendChild(thinkingDiv);
    chatContainer.scrollTop = chatContainer.scrollHeight;

    try {
        // Inventory ko chota karo
        const miniInv = PRODUCTS.map(p => ({ id: p.id, n: p.name, p: p.price }));

        // Payload structure (Strictly for Gemma-3)
        const payload = {
            contents: [
                {
                    role: "user",
                    parts: [{ text: `System: You are SmartBudget AI. Use Hinglish. 
                    Rules: If user asks for budget/items, be brief. 
                    Use ADD_TO_CART:[id] only if adding. 
                    Inventory: ${JSON.stringify(miniInv)} \n\n User: ${userText}` }]
                }
            ]
        };

        console.log("Sending Request to API...");

        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemma-3-12b-it:generateContent?key=${API_KEY}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
        });

        const data = await response.json();
        console.log("API Response Data:", data);

        // 3. Check if response is valid
        if (data.candidates && data.candidates[0]) {
            const aiReply = data.candidates[0].content.parts[0].text;
            
            // Clean display
            let cleanDisplay = aiReply.replace(/ADD_TO_CART:\[.*?\]/g, '').trim();
            if (!cleanDisplay && aiReply.includes("ADD_TO_CART")) {
                cleanDisplay = "Theek hai! Cart mein add ho gaya. ✅";
            }

            // UI Update
            const botBubble = document.getElementById(botMsgId);
            botBubble.innerHTML = cleanDisplay.replace(/\n/g, '<br>');

            // Logic for adding to cart
            if (aiReply.includes("ADD_TO_CART:")) {
                const match = aiReply.match(/ADD_TO_CART:\[(.*?)\]/);
                if (match) {
                    const ids = match[1].split(',').map(id => id.trim());
                    ids.forEach(id => addToCart(id));
                }
            }
        } else {
            document.getElementById(botMsgId).innerText = "Response format sahi nahi aaya. 😕";
        }

    } catch (e) {
        console.error("Fetch Error:", e);
        document.getElementById(botMsgId).innerText = "Connection error! Check API key or Internet. ⚠️";
    }
}

function clearFullChat() {
    document.getElementById('botMessages').innerHTML = '';
    chatHistory = [];
    setInitialMessage();
}

function setInitialMessage() {
    addMessage("👋 <b>Namaste!</b><br>Main SmartBudget AI hoon. Apna budget batayein ya item add karne ko kahein!", 'bot');
}

window.onload = setInitialMessage;
document.getElementById('botToggle').onclick = toggleBot;
document.getElementById('botInput').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleBotMessage();
});