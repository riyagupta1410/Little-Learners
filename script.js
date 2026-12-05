function showSection(sectionId) {

    const sections = document.querySelectorAll(".section");

    sections.forEach(function(section) {
        section.classList.remove("active");
    });

    document.getElementById(sectionId).classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


function startLearning() {

    showSection("study");

    alert("🎉 Let's start learning!");
}


function updateProgress() {

    const checkboxes = document.querySelectorAll(
        ".study-box input[type='checkbox']"
    );

    let completed = 0;

    checkboxes.forEach(function(box) {
        if (box.checked) {
            completed++;
        }
    });

    const percentage = (completed / checkboxes.length) * 100;

    document.getElementById("progress").style.width =
        percentage + "%";

    document.getElementById("progressText").innerText =
        "Progress: " + percentage + "%";
}


function foodMessage(food) {

    alert(
        "🥗 Great choice! " +
        food +
        " can be part of a healthy balanced diet."
    );
}


function checkAnswer(answer) {

    const result = document.getElementById("quizResult");

    if (answer === 10) {
        result.innerText = "🎉 Correct Answer!";
        result.style.color = "green";
    } else {
        result.innerText = "❌ Try Again!";
        result.style.color = "red";
    }
}


function addTask() {

    const input = document.getElementById("taskInput");

    const task = input.value.trim();

    if (task === "") {
        alert("Please enter a task!");
        return;
    }

    const li = document.createElement("li");

    li.innerHTML = `
        <span>📌 ${task}</span>
        <button class="delete"
                onclick="deleteTask(this)">
            Delete
        </button>
    `;

    document.getElementById("taskList").appendChild(li);

    input.value = "";
}


function deleteTask(button) {

    button.parentElement.remove();
}


function toggleDarkMode() {

    document.body.classList.toggle("dark");
}