const categoryRadios = document.querySelectorAll('input[name="category"]');
const productCards = document.querySelectorAll(".product-card");

categoryRadios.forEach(function(radio){
    radio.addEventListener("change", function(){

        const selectedCategory = this.value;

        console.log("Selected Category:", selectedCategory);

        productCards.forEach(function(card){

            const productCategory = card.dataset.category;

            if(selectedCategory === "all"){
                card.style.display = "block";
            }
            else if(productCategory === selectedCategory){
                card.style.display = "block";
            }
            else{
                card.style.display = "none";
            }

        });
    });
});

