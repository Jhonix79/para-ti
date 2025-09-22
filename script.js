const btnRandom = document.querySelector("#random-btn")
function moverAleatoriamente(btn){
  btn.style.fondWeight="bolder"
}
btnRandom .addEventListener("mouseenter",function(e){
    moverAleatoriamenteO(e.target)
})