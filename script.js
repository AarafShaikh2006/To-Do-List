const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-contanier");

function addTask() {
    if (inputBox.value === '') {
        alert("You must enter a task");
    } else {
        let li = document.createElement("li");
        li.textContent = inputBox.value;

        // Create the span element and set its content to "×"
        let span = document.createElement("span");
        span.textContent = "\u00d7"; // This is the multiplication symbol (×)

        // Append the span to the list item (li)
        li.appendChild(span);

        // Append the list item to the container
        listContainer.appendChild(li);

        // Clear the input box
        inputBox.value = "";
        saveData();

        // Add an event listener to remove the task when the "×" is clicked
        span.addEventListener("click", function() {
            li.remove();
        });
    }
}

listContainer.addEventListener("click",function(e){
    if(e.target.tagName === "LI"){
        e.target.classList.toggle("check");
        saveData();

    }
    else if(e.target.tagName === "SPAN"){
        e.target.parentNode.remove();
    }
},false);

function saveData(){
    localStorage.setItem("data",listContainer.innerHTML);
}

function showTask(){
    listContainer.innerHTML = localStorage.getItem("data");
}
showTask();