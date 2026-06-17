const PRODUCTS = [
    { id: 1, name: "Basmati Rice (5kg)", category: "Staples", price: 299, unit: "5kg", img: "https://aapkabazar.co/_next/image?url=https%3A%2F%2Fimage.aapkabazar.co%2Fproduct%2F6335%2F1737374916107.png%3Ftype%3Dpng&w=1080&q=75", tags: ["staple","grain"] },
    { id: 2, name: "Toor Dal (1kg)", category: "Staples", price: 149, unit: "1kg", img: "https://tiimg.tistatic.com/fp/1/006/962/healthy-natural-toor-dal-118.jpg", tags: ["dal","protein"] },
    { id: 3, name: "Wheat Flour (5kg)", category: "Staples", price: 189, unit: "5kg", img: "https://www.dhatuorganics.com/cdn/shop/files/Stock-2-10.jpg?v=1775487445&width=900", tags: ["flour","staple"] },
    { id: 4, name: "Sugar (1kg)", category: "Staples", price: 45, unit: "1kg", img: "https://www.gorevizon.com/wp-content/uploads/2021/06/sugar4.jpg", tags: ["sweet","staple"] },
    { id: 5, name: "Salt (1kg)", category: "Staples", price: 20, unit: "1kg", img: "https://cdn11.bigcommerce.com/s-ilgxsy4t82/images/stencil/1280x1280/products/308294/975216/81yAzNjJEkL._SL1500___52503.1732015738.jpg?c=1&imbypass=on", tags: ["seasoning","staple"] },
    { id: 6, name: "Cooking Oil (1L)", category: "Staples", price: 130, unit: "1L", img: "https://purvina.in/cdn/shop/files/6.jpg?v=1707300406&width=3000", tags: ["oil","staple"] },
    { id: 7, name: "Tomatoes (1kg)", category: "Vegetables", price: 30, unit: "1kg", img: "https://www.lovefoodhatewaste.com/sites/default/files/styles/twitter_card_image/public/2022-08/Tomatoes-sh769524253.jpg.webp?itok=QYFYzSFr", tags: ["vegetable","fresh"] },
    { id: 8, name: "Onions (2kg)", category: "Vegetables", price: 40, unit: "2kg", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSY-7VH_3eMmXysLFT6GpfwRPc2QKOZyIJnLw&s", tags: ["vegetable","fresh"] },
    { id: 9, name: "Potatoes (2kg)", category: "Vegetables", price: 35, unit: "2kg", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSW0qUaji3mZOapg2c7_hd3hD_fT1AxK4n_Mg&s", tags: ["vegetable","fresh"] },
    { id: 10, name: "Spinach (500g)", category: "Vegetables", price: 25, unit: "500g", img: "https://goodfoodtoall.com/wp-content/uploads/2025/09/spinach.jpg", tags: ["vegetable","healthy","green"] },
    { id: 11, name: "Carrots (500g)", category: "Vegetables", price: 30, unit: "500g", img: "https://www.lovefoodhatewaste.com/sites/default/files/styles/twitter_card_image/public/2022-06/Carrots.jpg.webp?itok=g2XX1gk8", tags: ["vegetable","healthy"] },
    { id: 12, name: "Cauliflower (1pc)", category: "Vegetables", price: 35, unit: "1pc", img: "https://m.media-amazon.com/images/I/91EdPVzD99L.jpg", tags: ["vegetable","fresh"] },
    { id: 13, name: "Bananas (6pcs)", category: "Fruits", price: 40, unit: "6pcs", img: "https://www.lovefoodhatewaste.com/sites/default/files/styles/open_graph_image/public/2022-07/Bananas.jpg.webp?itok=-9atP-ZB", tags: ["fruit","healthy"] },
    { id: 14, name: "Apples (6pcs)", category: "Fruits", price: 120, unit: "6pcs", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTS_Db0jJvWe6vYScLksI8qoM2WCeHfJnSBVw&s", tags: ["fruit","healthy"] },
    { id: 15, name: "Oranges (6pcs)", category: "Fruits", price: 80, unit: "6pcs", img: "https://5.imimg.com/data5/SELLER/Default/2023/4/303374829/FQ/KI/LA/64531282/gettyimages-1205638014-2000-d0fbf9170f2d43eeb046f56eec65319c.jpg", tags: ["fruit","healthy","vitamin c"] },
    { id: 16, name: "Milk (1L)", category: "Dairy", price: 65, unit: "1L", img: "https://m.media-amazon.com/images/I/71TSXjY7SZL._AC_UF894,1000_QL80_.jpg", tags: ["dairy","protein"] },
    { id: 17, name: "Curd (500g)", category: "Dairy", price: 40, unit: "500g", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRYOlcmPLAhHjUxTztegCWRO923bzoaKzeXnA&s", tags: ["dairy","probiotic"] },
    { id: 18, name: "Paneer (200g)", category: "Dairy", price: 80, unit: "200g", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjo0qyWFgGWbq0ZE_kCkX-lu5d3sAK1VgTMw&s", tags: ["dairy","protein","vegetarian"] },
    { id: 19, name: "Butter (100g)", category: "Dairy", price: 55, unit: "100g", img: "https://t4.ftcdn.net/jpg/00/43/19/75/360_F_43197563_jq0B7gBIWkVS67tf2QY2KDUFoTj5vZsV.jpg", tags: ["dairy","fat"] },
    { id: 20, name: "Eggs (12pcs)", category: "Dairy", price: 90, unit: "12pcs", img: "https://media.istockphoto.com/id/1961296638/photo/egg-carton-with-white-eggs-and-brown-eggs.jpg?s=612x612&w=0&k=20&c=JYhOlHImoqPoAScT3H8JsSdoXxesf4qqfsIoNADOZyo=", tags: ["protein","breakfast"] },
    { id: 21, name: "Digestive Biscuits (400g)", category: "Snacks", price: 60, unit: "400g", img: "https://m.media-amazon.com/images/I/61YTgflWKHL._AC_UF894,1000_QL80_.jpg", tags: ["snack","biscuit"] },
    { id: 22, name: "Poha (500g)", category: "Snacks", price: 35, unit: "500g", img: "https://www.patanjaliayurved.net/assets/product_images/400x500/1690278893poha1kg1.png", tags: ["snack","breakfast"] },
    { id: 23, name: "Oats (500g)", category: "Snacks", price: 99, unit: "500g", img: "https://m.media-amazon.com/images/I/71d0wtpbxJL.jpg", tags: ["healthy","breakfast","snack"] },
    { id: 24, name: "Roasted Peanuts (200g)", category: "Snacks", price: 30, unit: "200g", img: "https://domf5oio6qrcr.cloudfront.net/medialibrary/5625/conversions/h0619g16207259183983-thumb.jpg", tags: ["snack","protein","healthy"] },
    { id: 25, name: "Murmura (200g)", category: "Snacks", price: 25, unit: "200g", img: "https://www.patanjaliayurved.net/assets/product_images/400x500/16902630361.png", tags: ["snack","light"] },
    { id: 26, name: "Green Tea (25 bags)", category: "Beverages", price: 99, unit: "25bags", img: "https://images.ctfassets.net/e8bhhtr91vp3/DJia3AeL6uZFtTE0KiPMs/1c8ba182e2d9be59391305459b30c9ef/Lipton-website_Mobile-Green-Teas.webp?w=800&q=50", tags: ["healthy","beverage","tea"] },
    { id: 27, name: "Coffee Powder (100g)", category: "Beverages", price: 89, unit: "100g", img: "https://daromas.in/cdn/shop/files/Slide9_0a7fbb71-c6c7-4158-9300-0733e0dfd13f.jpg?v=1754387821", tags: ["beverage","coffee"] },
    { id: 28, name: "Turmeric Powder (100g)", category: "Spices", price: 25, unit: "100g", img: "https://cycle.in/cdn/shop/products/Turmeric-ls.jpg?v=1707401983", tags: ["spice","healthy"] },
    { id: 29, name: "Cumin Seeds (100g)", category: "Spices", price: 30, unit: "100g", img: "data:image/jpeg;base64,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", tags: ["spice","seasoning"] },
    { id: 30, name: "Chilli Powder (100g)", category: "Spices", price: 35, unit: "100g", img: "https://healthyroots.com/cdn/shop/files/Redchilipowderatbestprice.jpg?v=1710930995&width=480", tags: ["spice","seasoning"] },
    { id: 31, name: "Garam Masala (100g)", category: "Spices", price: 45, unit: "100g", img: "https://silkroadrecipes.com/wp-content/uploads/2024/06/Garam-Masala-Recipe-square.jpg", tags: ["spice","seasoning"] },
    { id: 32, name: "Toothpaste (150g)", category: "Personal Care", price: 89, unit: "150g", img: "https://www.quickpantry.in/cdn/shop/files/Colgate_Strong_Teeth_Toothpaste_300_g_Quick_Pantry.jpg?v=1731146068&width=1214", tags: ["hygiene","personal care"] },
    { id: 33, name: "Soap (3 bars)", category: "Personal Care", price: 60, unit: "3bars", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSAQOJkvQTrvFexr6JcmOannvijiQXakczYHw&s", tags: ["hygiene","personal care"] },
    { id: 34, name: "Shampoo (200ml)", category: "Personal Care", price: 120, unit: "200ml", img: "https://lovebeautyandplanet.in/cdn/shop/files/LoveBeauty_PlanetNaturalArganOilAndLavenderAnti-frizzSmootheningShampoo_Conditioner.jpg?v=1757130578", tags: ["hygiene","personal care"] },
];

let MODEL_NAME = "gemini-2.5-flash";  // "gemini-1.5-pro" for more budget-conscious, "gemini-2.0-flash" for best performance
let conversationHistory = [];   // [{role, content}]
let suggestedItems = [];        // products currently suggested to user
let currentBudget = 0;

//  const API_KEY = "AIzaSyDmQFLZGGoWyK8d0RrJJCEjckcLJrV8eQI"; 
//   const API_KEY = "AIzaSyCH3Shsc8sHqAOREngJ6ToirJT_tUzqmWA";
// const API_KEY = "AIzaSyBARgt0p6C9pQEkA3DPJaHiBuPe-CGaxD0"
const API_KEY = "AIzaSyCKfaoKZz5l1akIhDh5oFE-VEjtgnJbdI0"
const CART_KEY = "active_cart";

function readCart() {
    try {
        return JSON.parse(localStorage.getItem(CART_KEY)) || [];
    } catch {
        return [];
    }
}

let cart = readCart();

/** Write cart array to localStorage + update badge */
function writeCart(cartArray) {
    localStorage.setItem(CART_KEY, JSON.stringify(cartArray));
    updateCartBadge(cartArray.length);
}

/** Add items to active_cart localStorage (skips duplicates by id) */
function addItemsToCart(newItems) {
    console.log("Adding to cart:", newItems);

    const current = readCart();
    newItems.forEach(item => {
        if (!current.some(c => c.id === item.id)) {
            current.push(item);
        }
    });

    writeCart(current);
    cart = current;

    if (typeof updateCart === "function") {
        updateCart();
    }
}

/** Update cart count badge — works on both pages */
function updateCartBadge(count) {
    ["cartCount", "cart-count", "cartBadge", "cart_count"].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.innerText = count;
    });

    document.querySelectorAll(".cart-count, .cart-badge, .cartCount").forEach(el => {
        el.innerText = count;
    });
}

/** Append a message bubble and return its element id */
function addMessage(html, sender) {
    const id = "msg-" + Date.now() + "-" + Math.random().toString(36).slice(2);
    const div = document.createElement("div");
    div.className = `msg ${sender}`;
    div.id = id;
    div.innerHTML = html;

    const container = document.getElementById("botMessages");
    container.appendChild(div);
    container.scrollTop = container.scrollHeight;
    return id;
}

/** Build a readable product list for the AI prompt */
function buildInventoryText() {
    return PRODUCTS.map(p =>
        `ID:${p.id} | ${p.name} | ₹${p.price} | Category:${p.category ?? "general"}`
    ).join("\n");
}

/** Render a suggestion card list inside a bot bubble */
function renderSuggestions(items) {
    if (!items.length) return "<i>Koi product nahi mila is budget mein.</i>";

    return items.map(p =>
        `<div class="suggestion-row">
            <span>🛒 <b>${p.name}</b> — ₹${p.price}</span>
         </div>`
    ).join("");
}

function getSystemPrompt() {
    return `Tu ek smart grocery shopping assistant hai jiska naam "SmartBudget AI" hai.
Tu Hinglish mein baat karta hai (Hindi + English mix), friendly emojis use karta hai, aur concise rehta hai.

Inventory (ID | Name | Price | Category):
${buildInventoryText()}

Current suggested items:
${suggestedItems.length ? suggestedItems.map(p => `ID:${p.id} ${p.name} ₹${p.price}`).join(", ") : "None"}

Current cart items:
${cart.length ? cart.map(p => p.name).join(", ") : "Empty"}

IMPORTANT OUTPUT RULES:
1. Hamesha valid JSON output do.
2. JSON ke bahar koi text, markdown, ya code fence mat do.
3. Response format exactly ye hona chahiye:
{
  "reply": "Hinglish response here",
  "suggest_items": [1, 2, 3],
  "remove_item": null
}
give items only one time in good formatting, don't repeat items in suggest_items if they are already in cart or previously suggested.
4. Agar budget diya gaya ho, inventory me se best value items suggest karo aur unke IDs sirf suggest_items me do.
5. Agar user kisi item ko remove karna chahe, remove_item me us item ka naam do.
6. Agar remove item nahi hai to remove_item null rakho.
7. Agar suggest_items empty ho, to bhi valid JSON return karo.
8. Reply me achhi formatting ho: har item alag line ya bullet jaisa feel de, taaki user ko easily samajh aaye.
9. Friendly, helpful aur aasan language use karo.
10. Total price reply me mention karo jab suggestions do.`;
}

function parseGeminiJson(text) {
    const cleaned = String(text || "")
        .replace(/```json/gi, "")
        .replace(/```/g, "")
        .trim();

    try {
        return JSON.parse(cleaned);
    } catch {
        return {
            reply: cleaned || "Kuch gadbad ho gayi, dobara try karein.",
            suggest_items: [],
            remove_item: null
        };
    }
}

// ── Main message handler
async function handleBotMessage() {
    const inputEl = document.getElementById("botInput");
    const userMsg = inputEl.value.trim();
    if (!userMsg) return;

    addMessage(userMsg, "user");
    inputEl.value = "";

    const lower = userMsg.toLowerCase();

    // Add suggested items to cart
    if (/\b(okay|ok|add karo|haan|yes|theek hai|kar do|daal do|add)\b/.test(lower) && suggestedItems.length) {
        const names = suggestedItems.map(p => p.name).join(", ");
        addItemsToCart(suggestedItems);
        suggestedItems = [];
        addMessage(`✅ <b>${names}</b> cart mein add kar diye! 🎉 Happy shopping!`, "bot");
        return;
    }

    // Remove item from suggestions
    const removeMatch = lower.match(/(?:nahi|no|remove|nahi chahiye|hatao|nikaalo)\s+(.+)/);
    if (removeMatch && suggestedItems.length) {
        const keyword = removeMatch[1].trim().toLowerCase();
        const before = suggestedItems.length;

        suggestedItems = suggestedItems.filter(p =>
            !p.name.toLowerCase().includes(keyword)
        );

        if (suggestedItems.length < before) {
            const updatedHtml = renderSuggestions(suggestedItems);
            const total = suggestedItems.reduce((s, p) => s + p.price, 0);
            addMessage(
                `🗑️ Hata diya! Abhi suggestions mein ye hain (Total: ₹${total}):<br>${updatedHtml}<br><i>Add karne ke liye "okay add karo" bolein.</i>`,
                "bot"
            );
            return;
        }
    }

    const loadingId = addMessage("⏳ Soch raha hoon…", "bot");

    conversationHistory.push({ role: "user", content: userMsg });

    try {
        const response = await fetch(
  `https://generativelanguage.googleapis.com/v1beta/models/${MODEL_NAME}:generateContent?key=${API_KEY}`,
  {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      system_instruction: {
        parts: [
          { text: getSystemPrompt() }
        ]
      },
      contents: conversationHistory.map(turn => ({
        role: turn.role === "assistant" ? "model" : "user",
        parts: [{ text: turn.content }]
      })),
      generationConfig: {
        response_mime_type: "application/json"
      }
    })
  }
);

        const raw = await response.text();

if (!response.ok) {
  throw new Error(`Gemini API error ${response.status}: ${raw}`);
}

const apiJson = JSON.parse(raw);
const aiText = apiJson?.candidates?.[0]?.content?.parts?.[0]?.text ?? "{}";
const result = parseGeminiJson(aiText);
        conversationHistory.push({ role: "assistant", content: aiText });

        // Build suggested items from IDs
        suggestedItems = Array.isArray(result.suggest_items)
            ? result.suggest_items
                .map(id => PRODUCTS.find(p => p.id === Number(id)))
                .filter(Boolean)
            : [];

        // Optional remove item from suggestions
        if (result.remove_item && suggestedItems.length) {
            const kw = String(result.remove_item).toLowerCase();
            suggestedItems = suggestedItems.filter(p => !p.name.toLowerCase().includes(kw));
        }

        let cleanReply = (result.reply || "Kuch gadbad ho gayi, dobara try karein.").trim();

        if (suggestedItems.length) {
            const total = suggestedItems.reduce((s, p) => s + p.price, 0);
            cleanReply += `<br><br><b>Suggestions (Total: ₹${total}):</b><br>` +
                          renderSuggestions(suggestedItems) +
                          `<br><small><i>✏️ Koi item hatana ho toh "nahi chahiye [naam]" bolein.<br>✅ Sab theek lage toh "okay add karo" bolein.</i></small>`;
        }

        document.getElementById(loadingId).innerHTML = cleanReply;

    } catch (err) {
        console.error(err);
        document.getElementById(loadingId).innerText =
            "⚠️ Server busy hai, thodi der baad try karein.";
    }
}

function setInitialMessage() {
    const chatBox = document.getElementById("botMessages");
    chatBox.innerHTML = `
        <div class="msg bot">
            👋 <b>Namaste! Main hoon SmartBudget AI.</b><br><br>
            Main aapka budget sunke best grocery list suggest karta hoon aur seedha cart mein add kar deta hoon!<br><br>
            <b>🗣️ Try karein:</b><br>
            • "Mera budget ₹500 hai"<br>
            • "300 mein sabziyan chahiye"<br>
            • "Milk aur Paneer add karo"
        </div>`;
    conversationHistory = [];
    suggestedItems = [];
    currentBudget = 0;
    cart = readCart();
}

function clearFullChat() {
    setInitialMessage();
}

export function initChatbot() {
    const wrapper = document.getElementById("botWrapper");
    if (!wrapper) return;

    wrapper.innerHTML = `
        <button class="bot-fab" id="botFab">💬</button>
        <div class="bot-card hidden" id="botCard">
            <div class="bot-header">
                <span>🛒 SmartBudget AI</span>
                <button id="closeBot" style="background:none;border:none;color:white;cursor:pointer;font-size:16px;">✕</button>
            </div>
            <div class="bot-messages" id="botMessages"></div>
            <div class="bot-input-area">
                <input type="text" id="botInput" placeholder="Budget batao ya kuch pucho…">
                <button id="botSend">➔</button>
            </div>
        </div>`;

    const fab = document.getElementById("botFab");
    const card = document.getElementById("botCard");
    const close = document.getElementById("closeBot");
    const send = document.getElementById("botSend");
    const input = document.getElementById("botInput");

    fab.addEventListener("click", () => card.classList.toggle("hidden"));
    close.addEventListener("click", () => card.classList.add("hidden"));
    send.addEventListener("click", handleBotMessage);
    input.addEventListener("keypress", e => {
        if (e.key === "Enter") handleBotMessage();
    });

    setInitialMessage();
}

window.addEventListener("load", () => {
    if (typeof init === "function") init();
    initChatbot();
});