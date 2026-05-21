// SIGNUP

const signupForm = document.getElementById("signupForm");

signupForm.addEventListener("submit", async (e) => {

  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const response = await fetch("/api/auth/signup", {

    method: "POST",

    headers: {
      "Content-Type": "application/json"
    },

    body: JSON.stringify({
      name,
      email,
      password
    })

  });

  const data = await response.json();

  alert(data.message);

});


// LOGIN

const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", async (e) => {

  e.preventDefault();

  const email =
    document.getElementById("loginEmail").value;

  const password =
    document.getElementById("loginPassword").value;

  const response = await fetch("/api/auth/login", {

    method: "POST",

    headers: {
      "Content-Type": "application/json"
    },

    body: JSON.stringify({
      email,
      password
    })

  });

  const data = await response.json();

  alert(data.message);

});


// LOAD PRODUCTS

async function loadProducts() {

  const response = await fetch("/api/products");

  const products = await response.json();

  const container =
    document.getElementById("productsContainer");

  container.innerHTML = "";

  products.forEach((product) => {

    const card = document.createElement("div");

    card.innerHTML = `
      <h3>${product.name}</h3>
      <p>₹${product.price}</p>
      <p>${product.description}</p>

      <button onclick="addToCart('${product._id}')">
        Add To Cart
      </button>

      <hr>
    `;

    container.appendChild(card);

  });

}


// ADD TO CART

async function addToCart(productId) {

  const userId = prompt("Enter User ID");

  const response = await fetch("/api/cart/add", {

    method: "POST",

    headers: {
      "Content-Type": "application/json"
    },

    body: JSON.stringify({
      user: userId,
      product: productId
    })

  });

  const data = await response.json();

  alert(data.message);

}


// START

loadProducts();