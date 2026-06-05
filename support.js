const options =
document.querySelectorAll(".options li");

const responseBox =
document.querySelector("#response-box");

options.forEach(function(option){

    option.addEventListener("click", function(){

        const text = option.textContent;

        if(text === "About product details"){
            responseBox.textContent =
            "Our products are handcrafted using premium quality materials.";
        }

        else if(text === "Return Policy"){
            responseBox.textContent =
            "You can return products within 30 days of delivery.";
        }

        else if(text === "Payment details"){
            responseBox.textContent =
            "We accept Credit Cards, UPI and Cash On Delivery.";
        }

        else if(text === "Track Order"){
            responseBox.textContent =
            "You can track your order from the Track Order page.";
        }

    });

});