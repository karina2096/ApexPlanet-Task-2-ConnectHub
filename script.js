
// Select the contact form
const contactForm = document.getElementById("contactForm");

// Run this function when the form is submitted
contactForm.addEventListener("submit", function (event) 
{

    // Stop the form from refreshing the page
    event.preventDefault();

    // Get values entered by the user
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    // Check whether any field is empty
    if (name === "" || email === "" || subject === "" || message === "") {

        alert("Please fill in all fields!");

        return;
    }

    // Check whether email format is valid
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        alert("Please enter a valid email address!");

        return;
    }

    // Display success message
    alert("Thank you, " + name + "! Your message has been submitted successfully.");

    // Clear all form fields
    contactForm.reset();
    

});

// Select the HTML elements
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

// Function to add a new task
function addTask() {

    // Get the task entered by the user
    const taskText = taskInput.value.trim();

    // Check whether the input is empty
    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    // Create a new list item
    const li = document.createElement("li");

    // Create a span to display task text
    const span = document.createElement("span");
    span.textContent = taskText;

    // Create a Complete button
    const completeBtn = document.createElement("button");
    completeBtn.textContent = "Complete";

    // Create a Delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("delete-btn");

    // Mark task as completed when clicked
    completeBtn.addEventListener("click", function () {

        li.classList.toggle("completed");

        if (li.classList.contains("completed")) {
            completeBtn.textContent = "Undo";
        } else {
            completeBtn.textContent = "Complete";
        }

    });

    // Delete task when clicked
    deleteBtn.addEventListener("click", function () {
        li.remove();
    });

    // Add elements to the list item
    li.appendChild(span);
    li.appendChild(completeBtn);
    li.appendChild(deleteBtn);

    // Add the task to the webpage
    taskList.appendChild(li);

    // Clear the input field
    taskInput.value = "";
}

// Run the function when Add Task is clicked
addTaskBtn.addEventListener("click", addTask);

// Allow Enter key to add a task
taskInput.addEventListener("keypress", function (event) {

    if (event.key === "Enter") {
        addTask();
    }

});

