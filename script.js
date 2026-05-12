const products = [
    {
        id: 1,
        name: "Shoes",
        price: 1500,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff"
    },
    {
        id: 2,
        name: "Watch",
        price: 2500,
        image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49"
    },
    {
    id: 3,
    name: "Bag",
    price: 1200,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3"
}
];

let cart = [];

const productList = document.getElementById("product-list");
const cartItems = document.getElementById("cart-items");
const total = document.getElementById("total");
const cartCount = document.getElementById("cart-count");

function displayProducts() {

    products.forEach(product => {

        const div = document.createElement("div");
        div.classList.add("product");

        div.innerHTML = `
            <img src="${product.image}">
            <h3>${product.name}</h3>
            <p>₹${product.price}</p>
            <button onclick="addToCart(${product.id})">
                Add to Cart
            </button>
        `;

        productList.appendChild(div);
    });
}

function addToCart(id) {

    const product = products.find(p => p.id === id);

    cart.push(product);

    updateCart();
}

function updateCart() {

    cartItems.innerHTML = "";

    let sum = 0;

    cart.forEach(item => {

        const li = document.createElement("li");

        li.textContent = `${item.name} - ₹${item.price}`;

        cartItems.appendChild(li);

        sum += item.price;
    });

    total.textContent = sum;

    cartCount.textContent = cart.length;
}

function checkout() {

    alert("Order Placed Successfully!");
    
    cart = [];

    updateCart();
}

displayProducts();


