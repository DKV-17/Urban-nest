const checkoutBtn = document.querySelector(".checkout-btn");
const continueBtn = document.querySelector(".continue-btn");
const removeButtons = document.querySelectorAll(".remove-btn");

checkoutBtn.addEventListener("click", function(){
    window.location.href = "checkout.html";
});

continueBtn.addEventListener("click", function(){
    window.location.href = "products.html";
});

removeButtons.forEach(function(btn){
    btn.addEventListener("click", function(){
        alert("Item removed from cart");
    });
});