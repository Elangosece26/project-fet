javascript
let cart = [];

// Add product to cart
function addToCart(name, price) {

    let product = cart.find(item => item.name === name);

    if (product) {
        product.quantity++;
    } 
    else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    displayCart();
    alert(name + " added to cart!");
}


// Display cart products
function displayCart() {

    let cartItems = document.getElementById("cart-items");
    let total = 0;

    cartItems.innerHTML = "";

    cart.forEach((item, index) => {

        let itemTotal = item.price * item.quantity;

        total += itemTotal;

        cartItems.innerHTML += `
            <div class="cart-item">

                <span>${item.name}</span>

                <span>₹${item.price}</span>

                <button onclick="changeQuantity(${index}, -1)">-</button>

                <span>${item.quantity}</span>

                <button onclick="changeQuantity(${index}, 1)">+</button>

                <button onclick="removeItem(${index})">Remove</button>

                <span>₹${itemTotal}</span>

            </div>
        `;
    });

    document.getElementById("total").innerText = "Total: ₹" + total;
}


// Change quantity
function changeQuantity(index, amount) {

    if (!cart[index]) return;

    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    displayCart();
}


// Remove product
function removeItem(index) {

    if (index < 0 || index >= cart.length) return;

    cart.splice(index, 1);

    displayCart();
}


// Search products
function searchProducts() {

    let input = document.getElementById("search").value.toLowerCase();

    let products = document.querySelectorAll(".product");

    products.forEach(product => {

        let name = product.querySelector("h3").innerText.toLowerCase();

        if (name.includes(input)) {
            product.style.display = "block";
        } 
        else {
            product.style.display = "none";
        }

    });
}


// Checkout
function checkout() {

    if (cart.length === 0) {

        alert("Your cart is empty!");

    } 
    else {

        alert("Order placed successfully!");

        cart = [];

        displayCart();
    }
}
