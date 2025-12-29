
function startAdventure() {
    alert("Вітаємо у світі знань! Переходимо до уроків...");
        window.location.href = "courses.html";
}

const menuBtn = document.querySelector('.mobile-menu-btn');
const nav = document.querySelector('.navigation');

if(menuBtn) {
    menuBtn.addEventListener('click', () => {
                alert("Тут відкривається мобільне меню!");
    });
}