const button = document.getElementById("helloBUTTON");
const intro = document.getElementsById("introduction");

const sayThanks = function() {
    intro.textContent = "Hello! thanks for visiliting my page!";
}

button.addEventListener("click",sayThanks);