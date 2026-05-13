function addToCart(id) {
    const messages = ["Added to cart!", "Great choice!", "Item saved 🛒"];
    const randomMsg = messages[Math.floor(Math.random() * messages.length)];

    alert(`✅ Product ${id} - ${randomMsg}`);
}

// Optional: Make cards lift on hover using JS
document.addEventListener("DOMContentLoaded", () => {
    const cards = document.querySelectorAll('.group');
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-12px)';
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0)';
        });
    });
});

function login() {
      let username = document.getElementById("username").value;
      let password = document.getElementById("password").value;
      let message = document.getElementById("message");

      if(username === "admin" && password === "1234"){
        message.style.color = "green";
        message.innerHTML = "Login Successful!";
      } else {
        message.style.color = "red";
        message.innerHTML = "Invalid Username or Password";
      }
    }