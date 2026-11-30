console.log("Scriptfilen är ansluten!");
// Variabel 1: Checkboxen
const checkBox = document.getElementById("divStyle");

// Variabel 2: Alla textfält
const textFields = document.getElementsByClassName("textfield");

// Variabel 3: Knappen
const removeButton = document.querySelector("#removeButton");

// Variabel 4: Div-elementet
const box = document.getElementById("box");

// Funktion från Uppgift 5
function handleInput(event) {
    console.log(event.target);
}

// Eventlyssnare till textfälten
textFields[0].addEventListener("change", handleInput);
textFields[1].addEventListener("change", handleInput);

// Eventlyssnare till checkboxen
checkBox.addEventListener("change", function () {
    const colorField = document.getElementById("color");
    const contentField = document.getElementById("content");

    // Sätt färg
    box.style.backgroundColor = colorField.value;

    // Sätt text
    box.textContent = contentField.value;
});

// Eventlyssnare till knappen
// removeButton.addEventListener("click", function () {
    // box.textContent = "";
    // box.style.backgroundColor = "white";

    // textFields[0].value = "";
    // textFields[1].value = "";

    // checkBox.checked = false;

// Eventlyssnare till knappen
removeButton.addEventListener("click", function () {
    box.remove();
});
