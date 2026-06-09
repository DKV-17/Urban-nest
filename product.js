
const categoryRadios = document.querySelectorAll('input[name="category"]');
const productLinks = document.querySelectorAll(".product-link");

categoryRadios.forEach(function(radio){

    radio.addEventListener("change", function(){

        const selectedCategory = this.value;

        productLinks.forEach(function(link){

            const card = link.querySelector(".product-card");
            const productCategory = card.dataset.category;

            if(selectedCategory === "all" || productCategory === selectedCategory){
                link.style.display = "block";
            }else{
                link.style.display = "none";
            }

        });

    });

});
