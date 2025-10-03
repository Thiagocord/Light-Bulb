const btn1 = document.getElementById("liga");
const btn2 = document.getElementById("desliga");
const lamp = document.getElementById("lamp");

function lampOn() {
    lamp.src = "imagens/ligada.jpg"
};

function lampOff() {
    lamp.src = "imagens/desligada.jpg"
};

function lamptrash() {
    lamp.src = "imagens/quebrada.jpg"
}


btn1.addEventListener("click", lampOn);
btn2.addEventListener("click", lampOff);

lamp.addEventListener("mouseout", lampOff);
lamp.addEventListener("mouseover", lampOn);
lamp.addEventListener("dblclick", lamptrash)
