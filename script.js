// 1. Повідомлення при завантаженні сторінки
window.onload = function () {
    alert("Ласкаво просимо на сайт WEAR YOU!");
};

// 2. Робота з DOM-об'єктами
const cards = document.querySelectorAll(".card");
const footer = document.querySelector("footer");

// 3. Динамічна зміна стилів
footer.style.backgroundColor = "#e8d6c3";
footer.style.color = "#000";
footer.style.textAlign = "center";

// 4. Обробка подій (click)
cards.forEach(card => {
    card.addEventListener("click", function () {
        let title = this.querySelector("h3").textContent;
        let result = confirm("Бажаєте перейти до розділу: " + title + "?");

        if (result) {
            alert("Ви обрали категорію: " + title);
        } else {
            alert("Перехід скасовано");
        }
    });
});

// 5. Робота з циклами та умовами
let discounts = [5, 10, 16, 20, 25];

for (let i = 0; i < discounts.length; i++) {
    if (discounts[i] === 16) {
        console.log("🎉 Акція! Сьогодні знижка 16% на вибрані товари.");
    }
}

// 6. Функція зворотного зв'язку
function showMessage() {
    alert("Дякуємо за звернення! Ми зв'яжемось з вами найближчим часом.");
}

// 7. Інтерактивна кнопка
const btn = document.querySelector("#feedbackBtn");

if (btn) {
    btn.addEventListener("mouseover", function () {
        btn.style.backgroundColor = "#000";
        btn.style.color = "#fff";
    });

    btn.addEventListener("mouseout", function () {
        btn.style.backgroundColor = "#d8bfae";
        btn.style.color = "#000";
    });

    btn.addEventListener("click", showMessage);
}
