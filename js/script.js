let currentSlideIndex = 0;

function showSlide(index){
    //get access

const slides = document.getElementsByClassName("slide");
console.log(slides);

const dots = document.getElementsByClassName("dot");
console.log(dots);

//a condition to reset the first slide when i'm clicking next button on last slide

if (index >= slides.length) {
    currentSlideIndex = 0;
}

//a condition to reset the first slide when i'm clicking prev-btn on first slide

if (index < 0) {
    currentSlideIndex = slides.length -1;
}

//Looping to the slides to hide unwanted slides from down
for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
    
}

//Looping through the dots to remove class from the dot

for (let i = 0; i <dots.length; i++) {
    dots[i].className = dots[i].className.replace("dot-active", "");
    
}

//to show only one slide with the current index by replacing the display property
slides[currentSlideIndex].style.display = "block";

// console.log(dots[currentSlideIndex].className);

//To add class to active dots,enabling to add specific style to active dot.
dots[currentSlideIndex].className += " dot-active";//dot dot-active
}

function changeSlide(n) {
    showSlide(currentSlideIndex += n);
  
}
function currentSlide(n) {
    showSlide(currentSlideIndex = n);
}
showSlide(currentSlideIndex);








