/* =========================
   CART CORE
========================= */

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
}

function updateCartCount() {
    const count = cart.reduce((s, i) => s + i.qty, 0);
    const el = document.getElementById("cartCount");
    if (el) el.innerText = count;
}

function getProductQty(id) {
    const item = cart.find(i => i.id === id);
    return item ? item.qty : 0;
}

/* =========================
   ADD TO CART
========================= */

function addToCart(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;

    const found = cart.find(i => i.id === id);
    if (found) {
        found.qty++;
    } else {
        cart.push({ ...product, qty: 1 });
    }

    saveCart();
    syncButtons();
}

function quickAdd(e, id) {
    e.preventDefault();
    e.stopPropagation();
    addToCart(id);
}

/* =========================
   BUTTON STATE SYNC
========================= */

function syncButtons() {
    document.querySelectorAll(".quick-add").forEach(btn => {
        const id = parseInt(btn.dataset.productId);
        const qty = getProductQty(id);

        if (qty > 0) {
            btn.innerText = `ADDED (${qty})`;
            btn.disabled = true;
            btn.classList.add("added");
        } else {
            btn.innerText = "ADD TO CART";
            btn.disabled = false;
            btn.classList.remove("added");
        }
    });
}

/* =========================
   CART PAGE RENDER (UI UPDATED)
========================= */

function renderCart() {
    const cartItems = document.getElementById("cartItems");
    // const total = document.getElementById("total");
    if (!cartItems) return;

    cartItems.innerHTML = "";
    let sum = 0;

    cart.forEach(item => {
        sum += item.price * item.qty;

        cartItems.innerHTML += `
      <div class="cart-item">

        <!-- LEFT -->
        <div class="cart-left">
          <img src="${item.img1}" alt="${item.name}">
        </div>

        <!-- INFO -->
        <div class="cart-info">
          <p class="cart-name">${item.name}</p>
          <p class="cart-price">₹${item.price}</p>
        </div>

         <button class="delete-btn" onclick="removeItem(${item.id})">
            🗑
          </button>
        <!-- RIGHT -->
        <div class="cart-right">
          <div class="qty">
            <button onclick="changeQty(${item.id}, -1)">−</button>
            <span>${item.qty}</span>
            <button onclick="changeQty(${item.id}, 1)">+</button>
             <div class="cart-subtotal">
            ₹${item.price * item.qty}
          </div>
          </div>

        </div>
        

      </div>
    `;
    });

    // total.innerText = "Total: ₹" + sum;
    renderSummary();
}


/* =========================
   CART ACTIONS
========================= */

function changeQty(id, delta) {
    const item = cart.find(i => i.id === id);
    if (!item) return;

    item.qty += delta;
    if (item.qty <= 0) {
        cart = cart.filter(i => i.id !== id);
    }

    saveCart();
    renderCart();
    syncButtons();
}

function removeItem(id) {
    cart = cart.filter(i => i.id !== id);
    saveCart();
    renderCart();
    syncButtons();
}

/* =========================
   INIT
========================= */

document.addEventListener("DOMContentLoaded", () => {
    updateCartCount();
    renderCart();
    syncButtons();
    renderSummary(); 
});

function renderSummary() {
  const itemCountEl = document.getElementById("itemCount");
  const itemsTotalEl = document.getElementById("itemsTotal");
  const subtotalEl = document.getElementById("subtotal");
  const shippingEl = document.getElementById("shipping");
  const gstEl = document.getElementById("gst");
  const grandTotalEl = document.getElementById("grandTotal");

  const pincodeInput = document.getElementById("pincode");

  if (
    !itemCountEl || !itemsTotalEl || !subtotalEl ||
    !shippingEl || !gstEl || !grandTotalEl
  ) return;

  let itemCount = 0;
  let subtotal = 0;

  cart.forEach(item => {
    itemCount += item.qty;
    subtotal += item.price * item.qty;
  });

  /* 🔥 SURAT PINCODES */
  const suratPincodes = [
    "395001","395002","395003","395004","395005","395006",
    "395007","395008","395009","395010","395017"
  ];

  let shipping = 49;
  const enteredPincode = pincodeInput ? pincodeInput.value.trim() : "";

  if (suratPincodes.includes(enteredPincode)) {
    shipping = 0;
  }

  /* GST LOGIC (CURRENTLY 0%) */
  const gstRate = 0; // change later if needed
  const gst = Math.round(subtotal * gstRate);

  const total = subtotal + shipping + gst;

  itemCountEl.innerText = itemCount;
  itemsTotalEl.innerText = "₹" + subtotal;
  subtotalEl.innerText = "₹" + subtotal;
  shippingEl.innerText = "₹" + shipping;
  gstEl.innerText = "₹" + gst;
  grandTotalEl.innerText = "₹" + total;
}

document.addEventListener("input", e => {
  if (e.target.id === "pincode") {
    renderSummary();
  }
});


/// pincode 
const pincodeInput = document.getElementById("pincode");

if (pincodeInput) {
  pincodeInput.addEventListener("input", () => {
    // allow only numbers & max 6 digits
    pincodeInput.value = pincodeInput.value
      .replace(/\D/g, "")
      .slice(0, 6);
  });
}

function isValidPincode() {
  const pincode = document.getElementById("pincode");
  if (!pincode) return false;

  return /^\d{6}$/.test(pincode.value.trim());
}
document.addEventListener("DOMContentLoaded", () => {
  const placeOrderBtn = document.getElementById("placeOrderBtn");
  const backBtn = document.getElementById("backBtn");

  const checkoutForm = document.getElementById("checkoutForm");
  const summarySection = document.getElementById("orderSummarySection");

  if (!placeOrderBtn) return;

  placeOrderBtn.addEventListener("click", () => {
    const address = document.getElementById("fullAddress");
    const pincode = document.getElementById("pincode");

    const addressError = document.getElementById("addressError");
    const pincodeError = document.getElementById("pincodeError");
    const summaryBox = document.getElementById("orderSummaryBox");

    let isValid = true;

    // reset errors
    addressError.style.display = "none";
    pincodeError.style.display = "none";

    /* ADDRESS VALIDATION */
    if (!address.value.trim()) {
      addressError.innerText = "Please enter the address";
      addressError.style.display = "block";
      isValid = false;
    }

    /* PINCODE VALIDATION */
    if (!pincode.value.trim()) {
      pincodeError.innerText = "Please enter the pincode";
      pincodeError.style.display = "block";
      isValid = false;
    } else if (!/^\d{6}$/.test(pincode.value.trim())) {
      pincodeError.innerText = "Please enter valid 6 digit pincode";
      pincodeError.style.display = "block";
      isValid = false;
    }

    if (!isValid) {
      if (summaryBox) summaryBox.style.display = "none";
      return;
    }

    // ✅ ALL VALID → SHOW SUMMARY
    renderSummary();

    if (checkoutForm) checkoutForm.style.display = "none";
    if (summarySection) summarySection.style.display = "block";
  });

  /* BACK BUTTON LOGIC */
  if (backBtn) {
    backBtn.addEventListener("click", () => {
      if (summarySection) summarySection.style.display = "none";
      if (checkoutForm) checkoutForm.style.display = "block";
    });
  }
});



/// final checking 
document.getElementById("checkoutWhatsappBtn")?.addEventListener("click", () => {

  // 🔥 GENERATE ORDER ID
  const orderId = generateOrderId();

  // SHOW IN SUMMARY UI
  const orderIdEl = document.getElementById("orderId");
  if (orderIdEl) orderIdEl.innerText = orderId;

  let message = "*🛍️ New Order Received*\n\n";
  message += `*🆔 Order ID:* ${orderId}\n\n`;

  message += "*📦 Products:*\n";

  let subtotal = 0;

  cart.forEach((item, index) => {
    const lineTotal = item.price * item.qty;
    subtotal += lineTotal;

    message += `${index + 1}. ${item.name}\n`;
    message += `   Qty: ${item.qty}\n`;
    message += `   Price: ₹${item.price}\n`;
    message += `   Total: ₹${lineTotal}\n\n`;
  });

  const address = document.getElementById("fullAddress")?.value || "—";
  const pincode = document.getElementById("pincode")?.value || "—";

  // SHIPPING
  const suratPincodes = [
    "395001","395002","395003","395004","395005","395006",
    "395007","395008","395009","395010","395017"
  ];

  let shipping = 49;
  if (suratPincodes.includes(pincode)) shipping = 0;

  const gst = 0;
  const grandTotal = subtotal + shipping + gst;

  message += "*🧾 Order Summary*\n";
  message += `Subtotal: ₹${subtotal}\n`;
  message += `Shipping: ₹${shipping}\n`;
  message += `GST: ₹${gst}\n`;
  message += `*Total: ₹${grandTotal}*\n\n`;

  message += "*📍 Delivery Address*\n";
  message += `${address}\n`;
  message += `Pincode: ${pincode}\n`;

  // 🔥 SAVE ORDER LOCALLY (FOR ORDERS TAB)
  const orders = JSON.parse(localStorage.getItem("orders")) || [];
  orders.push({
    orderId,
    items: cart,
    subtotal,
    shipping,
    gst,
    total: grandTotal,
    address,
    pincode,
    date: new Date().toISOString()
  });
  localStorage.setItem("orders", JSON.stringify(orders));

  // 🔥 CLEAR CART
  cart = [];
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();

  // 🔥 WHATSAPP REDIRECT
  const phoneNumber = "+917359807158";
  const whatsappURL =
    `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  window.open(whatsappURL, "_blank");
  
  setTimeout(() => {
  window.location.href = "orders.html";
}, 1000);
});


function generateOrderId() {
  const digits = Math.floor(
    Math.random() * 10 ** 14
  ).toString().padStart(14, "0");

  return "MC" + digits; // MC + 14 digits = 16 chars
}
