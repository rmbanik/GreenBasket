
let cart = [];

try {
    const savedCart = JSON.parse(sessionStorage.getItem("greenbasket-cart"));

    if (Array.isArray(savedCart)) {
        cart = savedCart;
    }
} catch (error) {
    cart = [];
}

const search = document.getElementById("search");
const category = document.getElementById("category");
const products = document.querySelectorAll(".product[data-category]");
const addButtons = document.querySelectorAll(".add-btn");

const cartTotal = document.getElementById("cart-total");
const cartItems = document.getElementById("cart-items");
const emptyCart = document.getElementById("empty-cart");
const clearCart = document.getElementById("clear-cart");
const cartMessage = document.getElementById("cart-message");

function saveCart() {
    try {
        sessionStorage.setItem("greenbasket-cart", JSON.stringify(cart));
    } catch (error) {
        return;
    }
}

function filterProducts() {

    const searchText = search.value.toLowerCase().trim();
    const selectedCategory = category.value;

    let visibleProducts = 0;

    products.forEach(function(product) {

        const productName = product.querySelector("h2")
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

if (search && category) {
    search.addEventListener("input", filterProducts);
    category.addEventListener("change", filterProducts);
}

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

        saveCart();
        updateCart();

        cartMessage.textContent = name + " added to your cart.";

    });

});

function updateCart() {

    let total = 0;
    let count = 0;

    if (cartItems) {
        cartItems.innerHTML = "";
    }

    cart.forEach(function(item) {

        const itemTotal = item.price * item.quantity;

        total += itemTotal;
        count += item.quantity;

        if (cartItems) {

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

        }

    });

    document.querySelectorAll(".cart-count").forEach(function(element) {
        element.textContent = count;
    });

    if (cartTotal) {
        cartTotal.textContent = total.toFixed(2);
    }

    if (emptyCart) {
        emptyCart.hidden = cart.length > 0;
    }

    if (clearCart) {
        clearCart.disabled = cart.length === 0;
    }

}

if (clearCart) {

    clearCart.addEventListener("click", function() {

        cart = [];

        saveCart();
        updateCart();

        cartMessage.textContent =
            "Your cart has been cleared.";

    });

}

const galleryButtons = document.querySelectorAll(".gallery-btn");
const largeImage = document.getElementById("large-image");
const imageCaption = document.getElementById("image-caption");

galleryButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        largeImage.src = button.dataset.image;
        largeImage.alt = button.dataset.alt;
        imageCaption.textContent = button.dataset.caption;

        galleryButtons.forEach(function(item) {
            item.setAttribute("aria-pressed", "false");
        });

        button.setAttribute("aria-pressed", "true");

    });

});

const contactForm = document.getElementById("contact-form");
const formMessage = document.getElementById("form-message");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        if (name === "" || email === "" || message === "") {

            formMessage.textContent =
                "Please complete all fields.";

            return;

        }

        formMessage.textContent =
            "Thank you! Your form has been completed successfully. No information has been sent or stored.";

        contactForm.reset();

    });

}

updateCart();
