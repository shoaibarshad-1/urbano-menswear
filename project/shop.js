import {shirts, pants, tshirt, trouser, jackets} from "./products.js"
const shirtcontainer  = document.querySelector("#shirt-container");

shirtcontainer.innerHTML = shirts.map(product => `
        <a href="./prodetail.html?id=${product.id}" class="product-card">
        <img src="${product.image}" alt="${product.name}" class="pro-image">
        <h3 class="pro-name">${product.name} </h3>
        <p class="pro-des">${product.description} </p>
        <h4 class="pro-price">Rs. ${product.price}</h4>
        </a>
    `).join("");

const pantscontainer = document.querySelector("#pants-container");

pantscontainer.innerHTML = pants.map(product => `
        <a href="./prodetail.html?id=${product.id}" class="product-card">
        <img src="${product.image}" alt="${product.name}" class="pro-image">
        <h3 class="pro-name">${product.name} </h3>
        <p class="pro-des">${product.description} </p>
        <h4 class="pro-price">Rs. ${product.price}</h4>
        </a>
        `).join("");

const tshirtscont = document.querySelector("#tshirts-container");

tshirtscont.innerHTML = tshirt.map(product => `
        <a href="./prodetail.html?id=${product.id}" class="product-card">
        <img src="${product.image}" alt="${product.name}" class="pro-image">
        <h3 class="pro-name">${product.name} </h3>
        <p class="pro-des">${product.description} </p>
        <h4 class="pro-price">Rs. ${product.price}</h4>
        </a>
    `).join("");

const trouserscont = document.querySelector("#trousers-container");

trouserscont.innerHTML = trouser.map(product => `
        <a href="./prodetail.html?id=${product.id}" class="product-card">
        <img src="${product.image}" alt="${product.name}" class="pro-image">
        <h3 class="pro-name">${product.name} </h3>
        <p class="pro-des">${product.description} </p>
        <h4 class="pro-price">Rs. ${product.price}</h4>
        </a>
    `).join("");

const jacketscont = document.querySelector("#jackets-container");
jacketscont.innerHTML = jackets.map(product => `
        <a href="./prodetail.html?id=${product.id}" class="product-card">
        <img src="${product.image}" alt="${product.name}" class="pro-image">
        <h3 class="pro-name">${product.name} </h3>
        <p class="pro-des">${product.description} </p>
        <h4 class="pro-price">Rs. ${product.price}</h4>
        </a>
    `).join("");    