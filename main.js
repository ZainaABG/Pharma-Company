//-----------------About Img Slider ------
console.log("NEW MAIN JS LOADED");
const slider = document.querySelector(".slider");
const slides = document.querySelectorAll(".slider img");

let index = 0;

setInterval(() => {
    index++;

    if (index >= slides.length) {
        index = 0;
    }

    slider.scrollTo({
        left: index * slider.offsetWidth,
        behavior: "smooth"
    });

}, 4000);


//------------- Vision Cards---------------
const cards = document.querySelectorAll(".card");

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
         if(entry.isIntersecting){
            entry.target.classList.add("show");
        } 
        else {
            entry.target.classList.remove("show");
        }
    });
}, {
    threshold: 0.2
});

cards.forEach(card => {
    observer.observe(card);
});


//-------------Product Filtering---------------
const filterButtons = document.querySelectorAll(".filter-buttons button");
const filterableCards = document.querySelectorAll(".filterCards .cardfilt");

const filterCards = (e) => {

   
    document.querySelector(".active").classList.remove("active");

    
    e.target.classList.add("active");


    filterableCards.forEach(cardfilt => {

        
        cardfilt.classList.add("hide");


        
        if (
            cardfilt.dataset.name === e.target.dataset.name ||
            e.target.dataset.name === "all"
        ) {
            cardfilt.classList.remove("hide");
        }

    });
};


filterButtons.forEach(button => {
    button.addEventListener("click", filterCards);
});