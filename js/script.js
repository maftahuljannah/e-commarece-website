// Products Data
// Products Data
const products = [
  { 
    id: 1, 
    name: "Wireless Headphone", 
    price: 2500, 
    img: "https://via.placeholder.com/300x200/1e3a8a/ffffff?text=Wireless+Headphone" 
  },
  { 
    id: 2, 
    name: "Smart Watch", 
    price: 3200, 
    img: "https://via.placeholder.com/300x200/15803d/ffffff?text=Smart+Watch" 
  },
  { 
    id: 3, 
    name: "Laptop Backpack", 
    price: 1200, 
    img: "https://via.placeholder.com/300x200/854d0e/ffffff?text=Laptop+Backpack" 
  },
  { 
    id: 4, 
    name: "Power Bank 20000mAh", 
    price: 1800, 
    img: "https://via.placeholder.com/300x200/991b1b/ffffff?text=Power+Bank" 
  },
  { 
    id: 5, 
    name: "Bluetooth Speaker", 
    price: 1500, 
    img: "https://via.placeholder.com/300x200/7e22ce/ffffff?text=Bluetooth+Speaker" 
  },
];

// Cart
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Render Products
function renderProducts(containerId, productList) {
  const container = document.getElementById(containerId);
  if (!container) return;
  
  container.innerHTML = productList.map(product => `
    <div class="col-md-4 col-sm-6 mb-4">
      <div class="card h-100">
        <img src="${product.img}" class="card-img-top" alt="${product.name}">
        <div class="card-body">
          <h5 class="card-title">${product.name}</h5>
          <p class="card-text fw-bold">৳ ${product.price}</p>
          <button onclick="addToCart(${product.id})" class="btn btn-primary w-100">
            Add to Cart
          </button>
          <a href="product.html?id=${product.id}" class="btn btn-outline-info w-100 mt-2">View Details</a>
        </div>
      </div>
    </div>
  `).join('');
}

// Add to Cart
function addToCart(id) {
  const product = products.find(p => p.id === id);
  const existing = cart.find(item => item.id === id);
  
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }
  
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartCount();
  alert(`${product.name} added to cart!`);
}

// Update Cart Count
function updateCartCount() {
  const countEl = document.getElementById('cart-count');
  if (countEl) {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    countEl.textContent = totalItems;
  }
}

// Cart Page Render
function renderCart() {
  const cartContainer = document.getElementById('cart-items');
  if (!cartContainer) return;
  
  let html = '';
  let total = 0;
  
  cart.forEach((item, index) => {
    const itemTotal = item.price * item.quantity;
    total += itemTotal;
    
    html += `
      <tr>
        <td>${item.name}</td>
        <td>৳ ${item.price}</td>
        <td>
          <input type="number" value="${item.quantity}" min="1" 
                 onchange="changeQuantity(${index}, this.value)" class="form-control w-25">
        </td>
        <td>৳ ${itemTotal}</td>
        <td><button onclick="removeFromCart(${index})" class="btn btn-danger btn-sm">Remove</button></td>
      </tr>
    `;
  });
  
  cartContainer.innerHTML = html;
  document.getElementById('cart-total').textContent = total;
}

// Change Quantity
function changeQuantity(index, qty) {
  cart[index].quantity = parseInt(qty);
  localStorage.setItem('cart', JSON.stringify(cart));
  renderCart();
  updateCartCount();
}

// Remove from Cart
function removeFromCart(index) {
  cart.splice(index, 1);
  localStorage.setItem('cart', JSON.stringify(cart));
  renderCart();
  updateCartCount();
}

// Checkout Validation
function checkout() {
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const address = document.getElementById('address').value.trim();
  const phone = document.getElementById('phone').value.trim();
  
  if (!name || !email || !address || !phone) {
    alert("সবগুলো ফিল্ড পূরণ করুন!");
    return false;
  }
  
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    alert("সঠিক ইমেইল দিন!");
    return false;
  }
  
  if (phone.length < 11) {
    alert("সঠিক ফোন নাম্বার দিন!");
    return false;
  }
  
  alert("🎉 অর্ডার সফলভাবে সম্পন্ন হয়েছে! ধন্যবাদ।");
  cart = [];
  localStorage.setItem('cart', JSON.stringify(cart));
  window.location.href = 'index.html';
  return false;
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  renderProducts('featured-products', products.slice(0, 3));
  renderProducts('all-products', products);
  updateCartCount();
  
  // For product.html
  const urlParams = new URLSearchParams(window.location.search);
  const pid = parseInt(urlParams.get('id'));
  if (pid && document.getElementById('product-detail')) {
    const product = products.find(p => p.id === pid);
    if (product) {
      document.getElementById('product-detail').innerHTML = `
        <div class="row">
          <div class="col-md-6">
            <img src="${product.img}" class="img-fluid" alt="${product.name}">
          </div>
          <div class="col-md-6">
            <h2>${product.name}</h2>
            <h3 class="text-success">৳ ${product.price}</h3>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
            <button onclick="addToCart(${product.id})" class="btn btn-primary btn-lg">Add to Cart</button>
          </div>
        </div>
      `;
    }
  }
});