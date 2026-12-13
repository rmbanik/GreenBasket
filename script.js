
const search = document.getElementById("search");
const category = document.getElementById("category");
const products = document.querySelectorAll(".product");
const addButtons = document.querySelectorAll(".add-btn");

const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");
const cartItems = document.getElementById("cart-items");
const emptyCart = document.getElementById("empty-cart");
const clearCart = document.getElementById("clear-cart");
const cartMessage = document.getElementById("cart-message");

let cart = [];

function filterProducts() {

    const searchText = search.value.toLowerCase().trim();
    const selectedCategory = category.value;

    let visibleProducts = 0;

    products.forEach(function(product) {

        const productName = product.querySelector("h3")
            .textContent.toLowerCase();

        const productCategory = product.dataset.category;

        const matchesSearch = productName.includes(searchText);

        const matchesCategory =
            selectedCategory === "all" ||
            productCategory === selectedCategory;

        if (matchesSearch && matchesCategory) {
            product.hidden = false;
            visibleProducts++;
        } else {
            product.hidden = true;
        }

    });

    document.getElementById("no-results").hidden =
        visibleProducts !== 0;
}

search.addEventListener("input", filterProducts);

category.addEventListener("change", filterProducts);

addButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const name = button.dataset.name;
        const price = Number(button.dataset.price);

        const existingProduct = cart.find(function(item) {
            return item.name === name;
        });

        if (existingProduct) {

            existingProduct.quantity++;

        } else {

            cart.push({
                name: name,
                price: price,
                quantity: 1
            });

        }

        updateCart();

        cartMessage.textContent =
            name + " added to your cart.";

    });

});

function updateCart() {

    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;

    cart.forEach(function(item) {

        const itemTotal = item.price * item.quantity;

        total += itemTotal;
        count += item.quantity;

        const listItem = document.createElement("li");

        const productName = document.createElement("span");

        productName.textContent =
            item.name + " × " + item.quantity;

        const productPrice = document.createElement("span");

        productPrice.textContent =
            "$" + itemTotal.toFixed(2);

        listItem.appendChild(productName);
        listItem.appendChild(productPrice);

        cartItems.appendChild(listItem);

    });

    cartCount.textContent = count;

    cartTotal.textContent = total.toFixed(2);

    emptyCart.hidden = cart.length > 0;

    clearCart.disabled = cart.length === 0;
}

clearCart.addEventListener("click", function() {

    cart = [];

    updateCart();

    cartMessage.textContent =
        "Your cart has been cleared.";

});

const contactForm = document.getElementById("contact-form");

const formMessage = document.getElementById("form-message");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    const message = document.getElementById("message").value.trim();

    if (name === "" || message === "") {

        formMessage.textContent =
            "Please complete all fields.";

        return;
    }

    formMessage.textContent =
        "Thank you, " + name +
        "! Your form has been completed successfully. This is a demonstration form.";

    contactForm.reset();

});

updateCart();
