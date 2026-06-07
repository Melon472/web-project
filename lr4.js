// ==========================
// ДАТА / ЧАС
// ==========================

let interval;

function showDate() {
    let now = new Date();
    let block = document.getElementById("dateBlock");

    if (block) {
        block.textContent = "Дата: " + now.toLocaleDateString();
    }
}

function showTimeLive() {
    interval = setInterval(() => {
        let now = new Date();
        let block = document.getElementById("dateBlock");

        if (block) {
            block.textContent = "Час: " + now.toLocaleTimeString();
        }
    }, 1000);
}

function stopTime() {
    clearInterval(interval);
    showDate();
}

// ==========================
// ЛОГІКА СЕКУНД
// ==========================

function initAccessBlock() {
    let seconds = new Date().getSeconds();

    let field2 = document.getElementById("field2");

    if (!field2) return;

    if (seconds <= 30) {
        field2.style.display = "none";
    } else {
        field2.style.display = "block";
    }
}

// ==========================
// ПАРОЛЬ + ВІДКРИТТЯ САЙТУ
// ==========================

function checkPassword() {
    let input = document.getElementById("field1").value;
    let field2 = document.getElementById("field2");

    if (input === "пароль") {

        // показуємо сайт
        document.getElementById("siteContent").style.display = "block";
        document.getElementById("accessBlock").style.display = "none";

    } else {
        alert("Невірний пароль");

        // можна додатково показати логотип
        if (field2) {
            field2.style.display = "block";
        }
    }
}

// ==========================
// ІНІЦІАЛІЗАЦІЯ
// ==========================

window.onload = function () {

    // 🔥 СПОЧАТКУ ХОВАЄМО САЙТ
    let site = document.getElementById("siteContent");
    let access = document.getElementById("accessBlock");

    if (site && access) {
        site.style.display = "none";
        access.style.display = "block";
    }

    // дата
    showDate();

    let block = document.getElementById("dateBlock");

    if (block) {
        block.onmouseover = showTimeLive;
        block.onmouseout = stopTime;
    }

    // логіка секунд
    initAccessBlock();
};