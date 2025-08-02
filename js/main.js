let input = document.querySelector(".form-control");
let btn = document.getElementById("btn");
let no_task = document.getElementById("no_task");
let new_tasks = document.getElementById("new_tasks");

// console.log("OK")

//For no tasts message
let No_task_message = () => {
    if (new_tasks.childElementCount > 0) {
        no_task.classList.add("none")
    }
    else {
        no_task.classList.remove("none")
    }
}

//Add tasks function
let add_task = () => {
    No_task_message();

    let value = input.value;
    if (value.trim() === "") return;

    let taskHTML = `<div class="alert alert_Custom">
                        <i class="fa-solid fa-circle-check"></i>
                        ${value}
                        <i class="fa-solid fa-trash"></i>
                    </div>`;

    new_tasks.innerHTML += taskHTML;
    input.value = "";
};

let done = () => {

}

//Add tasks event
btn.addEventListener("click", add_task);

//Delete task
window.addEventListener("click", function (event) {

    if (event.target.classList.contains("fa-trash")) {
        event.target.parentElement.remove();
    }
    No_task_message();
})

window.addEventListener("click", function (event) {
    if (event.target.classList.contains("fa-circle-check")) {
        event.target.classList.toggle("check_icon");
        event.target.parentElement.classList.toggle("check_text");
        event.target.parentElement.classList.toggle("bg");
    }
})