const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");

function addTask(){
    if(inputBox.value.trim() === ''){
        alert("You must input something!");
    } else {
        let li = document.createElement("li");
        li.innerHTML = inputBox.value();
        listContainer.appendChild(li);
    }
}