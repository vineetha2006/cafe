// Smooth scroll
function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({
        behavior: "smooth"
    });
}

// =====================
// CART SYSTEM
// =====================
let cart = [];

function addToCart(item) {
    cart.push(item);
    updateCartUI();
}

// Update cart UI
function updateCartUI() {
    const cartList = document.getElementById("cartItems");
    const count = document.getElementById("cart-count");

    cartList.innerHTML = "";

    cart.forEach((item, index) => {
        const li = document.createElement("li");

        li.innerHTML = `
            ${item}
            <button onclick="removeItem(${index})">❌</button>
        `;

        cartList.appendChild(li);
    });

    count.innerText = cart.length;
}

// Remove item
function removeItem(index) {
    cart.splice(index, 1);
    updateCartUI();
}

// =====================
// BOOKING FORM
// =====================
document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("bookingForm");

    form.addEventListener("submit", async function (e) {
        e.preventDefault();

        const name = document.getElementById("name").value;
        const date = document.getElementById("date").value;
        const time = document.getElementById("time").value;

        try {
            const response = await fetch("/book", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ name, date, time })
            });

            const data = await response.json();

            alert("✅ " + data.message);
            form.reset();

        } catch (error) {
            alert("❌ Server error");
        }
    });

});