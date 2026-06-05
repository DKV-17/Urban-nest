// QUANTITY

const minusBtn = document.querySelector("#minus");
const plusBtn = document.querySelector("#plus");
const quantityText = document.querySelector("#quantity");

let quantity = 1;

plusBtn.addEventListener("click", function(){

    quantity++;

    quantityText.textContent = quantity;

});

minusBtn.addEventListener("click", function(){

    if(quantity > 1){

        quantity--;

        quantityText.textContent = quantity;

    }

});


// ADD TO CART

const addCartBtn = document.querySelector("#addCart");

addCartBtn.addEventListener("click", function(){

    alert("Product Added To Cart");

});


// BUY NOW

const buyNowBtn = document.querySelector("#buyNow");

buyNowBtn.addEventListener("click", function(){

    alert("Proceeding To Checkout");

});


// COLOR SELECTION

const colors = document.querySelectorAll(".color");

colors.forEach(function(color){

    color.addEventListener("click", function(){

        colors.forEach(function(c){

            c.classList.remove("active");

        });

        color.classList.add("active");

    });

});


// THUMBNAIL IMAGE CHANGE

const mainImage = document.querySelector(".main-image");

const thumbnails = document.querySelectorAll(".thumbnail-section img");

thumbnails.forEach(function(thumbnail){

    thumbnail.addEventListener("click", function(){

        mainImage.src = thumbnail.src;

    });

});


// REVIEW BUTTON

const reviewBtn = document.querySelector(".review-btn");

if(reviewBtn){

    reviewBtn.addEventListener("click", function(){

        alert("Review Form Coming Soon!");

    });

}