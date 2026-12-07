import { shirts, tshirt, trouser, jackets, pants } from "./products.js";

const allproducts = [...shirts, ...tshirt, ...trouser, ...pants, ...jackets];

const params = new URLSearchParams(window.location.search);
const productId = params.get("id");
const product = allproducts.find(item => item.id === productId);
const container = document.querySelector("#product-detail-container");

if (product) {
    container.innerHTML = `
    <div class="product-detail">

            <div class="detail-image">
                <img src="${product.image}" alt="${product.name}">
            </div>

            <div class="detail-info">

                <p>${product.category} / ${product.subcategory}</p>

                <h1>${product.name}</h1>

                <h2>Rs. ${product.price}</h2>

                <p>${product.description}</p>
                
<div class="size-section">

    <div class="size-heading">
        <span> Select size — <strong id="selected-size">M</strong></span>
    </div>

    <div class="size-options">
        <button class="size-btn">S</button>
        <button class="size-btn active">M</button>
        <button class="size-btn">L</button>
        <button class="size-btn">XL</button>
        <button class="size-btn">XXL</button>
    </div>

</div>

<div class="cart-actions">

    <div class="quantity-box">
        <button id="decrease">−</button>
        <span id="quantity">1</span>
        <button id="increase">+</button>
    </div>

    <button id="add-to-cart">
        ADD TO CART <span>→</span>
    </button>

</div>

<div class="product-promises">
    <p><strong>Delivered across Pakistan</strong><span>Rs. 250 delivery · Arrives in 3–5 working days</span></p>
    <p><strong>Made to be worn. Easy to exchange.</strong><span>Exchange unworn pieces within 14 days</span></p>
</div>

            </div>

        </div>
    `;
}
else {
    container.innerHTML = `
        <h2>Product Not Found</h2>
        <a href="./shop.html">Back to Shop</a>
    `;
}
if (product) {
let selectedSize = "M";
let quantity = 1;

const sizeButtons = document.querySelectorAll(".size-btn");
sizeButtons.forEach(button => {
    button.addEventListener("click", () => {
        sizeButtons.forEach(btn => {
            btn.classList.remove("active");
        });
       button.classList.add("active");

        selectedSize = button.textContent;

        document.querySelector("#selected-size").textContent = selectedSize; 
    })
})

document.querySelector("#increase").addEventListener("click", () => {

    quantity++;

    document.querySelector("#quantity").textContent = quantity;

});

// Quantity decrease
document.querySelector("#decrease").addEventListener("click", () => {

    if (quantity > 1) {
        quantity--;
        document.querySelector("#quantity").textContent = quantity;
    }

});

// Add to cart
document.querySelector("#add-to-cart").addEventListener("click", () => {

    const cartItem = {
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        size: selectedSize,
        quantity: quantity
    };

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const existingItem = cart.find(item => item.id === cartItem.id && item.size === cartItem.size);

    if (existingItem) {
        existingItem.quantity += cartItem.quantity;
    } else {
        cart.push(cartItem);
    }

    localStorage.setItem("cart", JSON.stringify(cart));

window.location.href = "cart.html";
});
}
