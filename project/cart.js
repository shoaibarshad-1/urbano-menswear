const cartContainer = document.querySelector('.cartitem');
const subtotalElement = document.getElementById('subtotal');
const totalElement = document.getElementById('total');
const deliveryElement = document.getElementById('delivery');
const gstElement = document.getElementById('gst');
const countElement = document.getElementById('cart-count');
const summaryCountElement = document.getElementById('summary-count');
const deliveryCharges = 250;

let cart = JSON.parse(localStorage.getItem('cart')) || [];

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function displayCart() {
    cartContainer.innerHTML = '';

    if (cart.length === 0) {
        cartContainer.innerHTML = `
            <div class="empty-cart">
                <h2>Your bag is empty</h2>
                <p>Looks like you haven't added anything yet.</p>
                <a href="shop.html">Explore collection →</a>
            </div>`;
    } else {
        cart.forEach((item, index) => {
            cartContainer.innerHTML += `
                <article class="cart-item">
                    <img src="${item.image}" alt="${item.name}">
                    <div class="cart-item-info">
                        <h3>${item.name}</h3>
                        <p>Size: ${item.size}</p>
                        <p>Rs. ${item.price.toLocaleString('en-PK')} each</p>
                        <button class="remove-item" onclick="removeItem(${index})">× &nbsp; REMOVE</button>
                    </div>
                    <div class="cart-quantity">
                        <button aria-label="Decrease quantity" onclick="changeQuantity(${index}, -1)">−</button>
                        <span>${item.quantity}</span>
                        <button aria-label="Increase quantity" onclick="changeQuantity(${index}, 1)">+</button>
                    </div>
                    <strong class="cart-item-price">Rs. ${(item.price * item.quantity).toLocaleString('en-PK')}</strong>
                </article>`;
        });
    }
    updateSummary();
}

function changeQuantity(index, change) {
    cart[index].quantity += change;
    if (cart[index].quantity < 1) cart[index].quantity = 1;
    saveCart();
    displayCart();
}

function removeItem(index) {
    cart.splice(index, 1);
    saveCart();
    displayCart();
}

function updateSummary() {
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const quantity = cart.reduce((sum, item) => sum + item.quantity, 0);
    const delivery = subtotal > 0 ? deliveryCharges : 0;
    const gst = Math.round(subtotal * 0.18);
    subtotalElement.textContent = `Rs. ${subtotal.toLocaleString('en-PK')}`;
    deliveryElement.textContent = `Rs. ${delivery.toLocaleString('en-PK')}`;
    gstElement.textContent = `Rs. ${gst.toLocaleString('en-PK')}`;
    totalElement.textContent = `Rs. ${(subtotal + delivery + gst).toLocaleString('en-PK')}`;
    countElement.textContent = `${quantity} ${quantity === 1 ? 'item' : 'items'}. A little closer to a considered wardrobe.`;
    summaryCountElement.textContent = `${quantity} ${quantity === 1 ? 'item' : 'items'}`;
}

document.querySelector('#checkout-btn').addEventListener('click', () => {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    window.location.href = 'orderdetail.html';
});

displayCart();
