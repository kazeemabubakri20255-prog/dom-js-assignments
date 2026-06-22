const products = [
  { id: 1, name: "Wireless Mouse", price: 5500 },
  { id: 2, name: "Bluetooth Earbuds", price: 12000 },
  { id: 3, name: "Phone Case", price: 2500 },
  { id: 4, name: "Power Bank", price: 9500 },
  { id: 5, name: "USB Flash Drive", price: 4000 }
];

let cart = [];

function renderProducts() {
  const productList = document.getElementById("productList");
  productList.innerHTML = "";

  products.forEach(product => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <h3>${product.name}</h3>
      <p>₦${product.price.toLocaleString()}</p>
      <button onclick="addToCart(${product.id})">Add to Cart</button>
    `;
    productList.appendChild(card);
  });
}

function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  cart.push(product);
  renderCart();
}

function removeFromCart(index) {
  cart.splice(index, 1);
  renderCart();
}

function renderCart() {
  const cartItemsEl = document.getElementById("cartItems");
  cartItemsEl.innerHTML = "";

  cart.forEach((item, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <span>${item.name} - ₦${item.price.toLocaleString()}</span>
      <button onclick="removeFromCart(${index})">Remove</button>
    `;
    cartItemsEl.appendChild(li);
  });

  const total = cart.reduce((sum, item) => sum + item.price, 0);
  document.getElementById("totalPrice").textContent = total.toLocaleString();
}

renderProducts();