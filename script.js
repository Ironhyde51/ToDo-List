

function aufgabeHinzufuegen() {
let li = document.createElement("li");
li.textContent = document.getElementById("aufgabe").value;
document.getElementById("liste").appendChild(li);

document.getElementById("aufgabe").value = "";
// aufgabe erlefigt markieren
li.onclick = function(){
    li.classList.toggle("erledigt");
}

}

function init() {
    aufgabeHinzufuegen();
}