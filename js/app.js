const slider = document.querySelector(".slides");
const slides = document.querySelectorAll(".slide");
let index = 0;

function swiper(){
    slider.style.transform = `translateX(-${index * 892}px)`;
}

    setInterval( ()=>{
        index = (index+1) % slides.length;
        swiper();
    },3000);

const flashSlider = document.querySelector(".flash-sale-slides");
const flashSlides = document.querySelectorAll(".flash-sale-slide");
const flashPrev = document.querySelector(".flash-prev");
const flashNext = document.querySelector(".flash-next");
let flashIndex = 0;

console.log(flashSlides.length);
function flashSwiper(){
    flashSlider.style.transform = `translateX(-${flashIndex * 300}px)`;
}

// setInterval( ()=>{
//     flashIndex = (flashIndex+1) % (flashSlides.length-3);
//     flashSwiper();
//     console.log((flashIndex+1) == flashSlides.length);
// }, 4000);


flashPrev.addEventListener( ("click"), ()=>{
    flashIndex = (flashIndex-1) % (flashSlides.length-1);
    flashSwiper();
});

flashNext.addEventListener( ("click"), ()=>{
    flashIndex = (flashIndex+1) % (flashSlides.length);
    flashSwiper();
});

const nav = document.querySelector(".nav");
const toggle = document.querySelector(".mobile i");
const close = document.querySelector("#close i")

toggle.addEventListener( "click" , () => {
    nav.classList.add("active-nav");
});

close.addEventListener( "click", () => {
    nav.classList.remove("active-nav");
});

const category = document.querySelector(".categores h4");
const sidebar = document.querySelector(".sidebar");
const sidebar_close = document.querySelector("#sidebar-close i");


category.addEventListener( "click" , () => {
    sidebar.classList.add("active-sidebar");
});

sidebar_close.addEventListener( "click", () => {
    sidebar.classList.remove("active-sidebar");
});