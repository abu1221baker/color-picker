let input_color = document.querySelector("#input_color");

let color_output = document.querySelector("#color_output");

let color_text = document.querySelector("#color_text");

input_color.addEventListener("input",()=>{

    color_output.innerText = input_color.value;
    color_text.style.color = input_color.value;
})

let textSize = document.getElementById('textSize');
let valueBar = document.getElementById('valueBar');

valueBar.value = textSize.innerHTML;

valueBar.addEventListener('input', function() {
    let fontSize = valueBar.value;
    color_text.style.fontSize = fontSize +"px";
    textSize.innerHTML = fontSize;
});