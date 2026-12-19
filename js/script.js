
const foods = [
    {
        id: 1,
        name: "Classic Burger",
        price: 149,
        category: "Fast Food",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600"
    },
    {
        id: 2,
        name: "Cheese Pizza",
        price: 249,
        category: "Pizza",
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600"
    },
    {
        id: 3,
        name: "White Sauce Pasta",
        price: 179,
        category: "Pasta",
        image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=600"
    },
    {
        id: 4,
        name: "French Fries",
        price: 99,
        category: "Snacks",
        image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600"
    },
    {
        id: 5,
        name: "Veg Sandwich",
        price: 119,
        category: "Snacks",
        image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600"
    },
    {
        id: 6,
        name: "Chocolate Shake",
        price: 129,
        category: "Drinks",
        image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600"
    }
];

// Display Food Items
const foodContainer = document.getElementById("food-container");

function displayFoods() {
    foodContainer.innerHTML = foods.map(food => `
        <div class="food-card">

            <img src="${food.image}"
                 alt="${food.name}"
                 class="food-image">

            <div class="food-details">
                <span class="food-category">
                    ${food.category}
                </span>

                <h3>${food.name}</h3>

                <div class="food-bottom">
                    <h3>₹${food.price}</h3>

                    <button onclick="addToCart(${food.id})">
                        + Add
                    </button>
                </div>
            </div>

        </div>
    `).join("");
}

function exploreMenu() {
    document.getElementById("menu").scrollIntoView({
        behavior: "smooth"
    });
}

displayFoods();

// Shopping Cart
let cart = [];

const cartToggle = document.getElementById("cart-toggle");
const cartOverlay = document.getElementById("cart-overlay");
const closeCart = document.getElementById("close-cart");

// Add Food to Cart
function addToCart(id) {

    const food = foods.find(item => item.id === id);

    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...food,
            quantity: 1
        });
    }

    updateCart();
}

// Update Cart
function updateCart() {

    const cartItems = document.getElementById("cart-items");
    const cartCount = document.getElementById("cart-count");
    const cartTotal = document.getElementById("cart-total");

    const totalQuantity = cart.reduce(
        (sum, item) => sum + item.quantity, 0
    );

    const totalPrice = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    cartCount.textContent = totalQuantity;
    cartTotal.textContent = totalPrice;

    if (cart.length === 0) {
        cartItems.innerHTML =
            '<p class="empty-cart">Your cart is empty!</p>';
        return;
    }

    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">

            <img src="${item.image}" alt="${item.name}">

            <div class="cart-info">
                <h3>${item.name}</h3>
                <p>₹${item.price}</p>

                <div class="quantity-controls">
                    <button onclick="changeQuantity(${item.id}, -1)">−</button>

                    <span>${item.quantity}</span>

                    <button onclick="changeQuantity(${item.id}, 1)">+</button>
                </div>
            </div>

            <button class="remove-btn"
                onclick="removeItem(${item.id})">
                ✕
            </button>

        </div>
    `).join("");
}

// Change Quantity
function changeQuantity(id, change) {

    const item = cart.find(item => item.id === id);

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        removeItem(id);
    } else {
        updateCart();
    }
}

// Remove Item
function removeItem(id) {

    cart = cart.filter(item => item.id !== id);

    updateCart();
}

// Open Cart
cartToggle.addEventListener("click", () => {
    cartOverlay.classList.add("active");
});

// Close Cart
closeCart.addEventListener("click", () => {
    cartOverlay.classList.remove("active");
});

// Close when clicking outside
cartOverlay.addEventListener("click", (e) => {
    if (e.target === cartOverlay) {
        cartOverlay.classList.remove("active");
    }
});

// Initial Cart
updateCart();

console.log("CraveKart Loaded Successfully!");


// STEP 7: CHECKOUT FUNCTIONALITY

const checkoutOverlay = document.getElementById("checkout-overlay");
const checkoutForm = document.getElementById("checkout-form");
const checkoutButton = document.getElementById("checkout-btn");
const closeCheckout = document.getElementById("close-checkout");

// Open Checkout
checkoutButton.addEventListener("click", () => {

    if (cart.length === 0) {
        alert("Your cart is empty! Please add food first.");
        return;
    }

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    document.getElementById("checkout-total").textContent = total;

    cartOverlay.classList.remove("active");
    checkoutOverlay.classList.add("active");
});

// Close Checkout
closeCheckout.addEventListener("click", () => {
    checkoutOverlay.classList.remove("active");
});

// STEP 8: PLACE ORDER & CONFIRMATION

checkoutForm.addEventListener("submit", function(event) {

    event.preventDefault();

    if (cart.length === 0) {
        alert("Your cart is empty!");
        checkoutOverlay.classList.remove("active");
        return;
    }

    // Customer Details
    const customerName =
        document.getElementById("customer-name").value.trim();

    const customerPhone =
        document.getElementById("customer-phone").value.trim();

    const customerAddress =
        document.getElementById("customer-address").value.trim();

    const paymentMethod =
        document.getElementById("payment-method").value;

    if (!customerName || !customerPhone || !customerAddress) {
        alert("Please complete all customer details.");
        return;
    }

    // Calculate Total
    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    // Generate Order ID
    const orderId = "CK-" + Date.now().toString().slice(-8);

    // Display Order ID
    document.getElementById("order-id").textContent = orderId;

    // Display Customer Information
    document.getElementById("success-name").textContent = customerName;
    document.getElementById("success-phone").textContent = customerPhone;
    document.getElementById("success-address").textContent = customerAddress;
    document.getElementById("success-payment").textContent = paymentMethod;

    // Display Ordered Items
    const successItems = document.getElementById("success-items");

    successItems.innerHTML = cart.map(item => `
        <div class="success-item">
            <span>${item.name} × ${item.quantity}</span>
            <strong>₹${item.price * item.quantity}</strong>
        </div>
    `).join("");

    document.getElementById("success-total").textContent = total;

    // Close Checkout and Show Success
    checkoutOverlay.classList.remove("active");
    document.getElementById("success-overlay").classList.add("active");

    // Clear Cart After Successful Demo Order
    cart = [];
    updateCart();

    // Reset Checkout Form
    checkoutForm.reset();

});

// Back to Home
document.getElementById("back-home").addEventListener("click", () => {

    document.getElementById("success-overlay").classList.remove("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

console.log("CraveKart Checkout and Order Confirmation Ready!");
