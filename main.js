const from = document.getElementById("form")
const inputvoice = document.getElementById("input")
const result = document.getElementById("result")
const btn = document.getElementById("btn")
from.addEventListener("submit" , (e) =>{
    e.preventDefault();

    const inputvalue = inputvoice.value;

    const ovoz = new SpeechSynthesisUtterance(inputvalue)
    speechSynthesis.speak(ovoz)
    
})