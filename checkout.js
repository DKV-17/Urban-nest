const paymentBtn = document.querySelector(".payment-btn");
const trackBtn = document.querySelector(".track-btn");

paymentBtn.addEventListener("click", function(){
    alert("Payment Successful");
});

trackBtn.addEventListener("click", function(){
    window.location.href = "track.html";
});
const trackBtn = document.querySelector("#trackBtn");

trackBtn.addEventListener("click", function(){
    window.location.href = "track.html";
});