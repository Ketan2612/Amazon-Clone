const searchInput = document.querySelector(".search-input");
const searchIcon = document.querySelector(".search-icon");
const cart = document.querySelector(".nav-cart");
const backToTop = document.querySelector(".foot-panel1");
const seeMoreBtns = document.querySelectorAll(".box-content p");
const signin = document.querySelector(".signin");

let cartCount = 0;
let cartItems = [];

searchIcon.addEventListener("click", () => {
    const query = searchInput.value.trim();
    if (query) {
        alert(`You searched for: ${query}`);
        console.log("Search query:", query);
    } else {
        alert("Please enter something to search!");
    }
});

seeMoreBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        const productName = btn.previousElementSibling.previousElementSibling.innerText;
        cartCount++;
        cartItems.push(productName);
        cart.innerHTML = `<i class="fa-solid fa-cart-shopping"></i> Cart (${cartCount})`;
        alert(`${productName} added to cart!`);
    });
});

cart.addEventListener("click", () => {
    if (cartItems.length === 0) {
        alert("Your cart is empty!");
    } else {
        let message = "🛒 Your Cart:\n\n";
        cartItems.forEach((item, index) => {
            message += `${index + 1}. ${item}\n`;
        });
        alert(message);
    }
});

backToTop.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

signin.addEventListener("click", () => {
    const username = prompt("Enter your name:");
    if (username) {
        signin.innerHTML = `<p><span>Hello, ${username}</span></p><p class="nav-second">Account & Lists</p>`;
    }
});
