let button = document.querySelector(".btn");
let colorValue = document.querySelector("#colorValue");

button.addEventListener("click", function(){
    let r = randomNumber();
    let g = randomNumber();
    let b = randomNumber();

    let rgbValue= `rgb(${r}, ${g}, ${b})`;

    colorValue.innerText = rgbValue
    document.body.style.backgroundColor = rgbValue

});

function randomNumber(){
    return Math.floor(Math.random() * 256);
}