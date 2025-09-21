// DropDown
function toggleDropDown() {
    const dropDown = document.getElementById("dropdown")
    const dropDownSymbol = document.getElementById("dropDownSymbol")
    if (dropDown.style.display == "block") {
        dropDown.style.display = "none";
        dropDownSymbol.style.transform = "rotate(0deg)"
    } else {
        dropDown.style.display = "block"
        dropDownSymbol.style.transform = "rotate(180deg)"
    }
}
// Drodown End

//SlideShow
let slideIndex = 1;
showSlides(slideIndex)

function plusSlides(n) {
    showSlides(slideIndex += n)
}
function currentSlide(n) {
    showSlides(slideIndex = n);
}
function showSlides(n) {
    let i;
    let slides = document.getElementsByClassName("slides")
    if (n > slides.length) {
        slideIndex = 1
    }
    if (n < 1) {
        slideIndex = slides.length
    }
    for (i = 0; i < slides.length; i++) {
        slides[i].style.display = "none"
    }
    slides[slideIndex - 1].style.display = "block";
}
// SlideShow End
