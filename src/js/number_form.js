function ropenForm() {
    document.getElementById("rmyForm").style.display = "flex"; // Показываем форму
}

function rcloseForm() {
    document.getElementById("rmyForm").style.display = "none"; // Скрываем форму
}

function r1openForm() {
    document.getElementById("r1myForm").style.display = "flex"; // Показываем форму
}

function r1closeForm() {
    document.getElementById("r1myForm").style.display = "none"; // Скрываем форму
}

function openForm() {
    document.getElementById("myForm").style.display = "block"; }

function closeForm() {
    document.getElementById("myForm").style.display = "none";}

window.onclick = function(event) {
    const form = document.getElementById("myForm");
    if (event.target === form) {
        closeForm();
    }
};

window.onload = function() {
    const darkBack = document.querySelector(".dark_back");
    darkBack.style.opacity = "0"; // Скрываем элемент
};

window.addEventListener("scroll", function() {
    const darkBack = document.querySelector(".dark_back");

    if (window.scrollY === 0) {
        // Если находимся в самом верху страницы
        darkBack.style.opacity = "0"; // Скрываем элемент
    } else {
        // Если прокручиваем вниз
        darkBack.style.opacity = "1"; // Показываем элемент
    }
});