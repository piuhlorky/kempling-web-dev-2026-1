// ПЯТЬ ПРИЧИН, ПО КОТОРЫМ ЗАКАЗ НЕ ПРОХОДИТ ПРОВЕРКУ
// getOrderError - наша функция, возвращает текст ошибки или пустую строку
function getOrderError() {
    // наши переменные получают выбранное блюдо или null из объекта заказа
    const soup = selectedDishes.soup;
    const main = selectedDishes.main;
    const starter = selectedDishes.starter;
    const drink = selectedDishes.drink;
    const dessert = selectedDishes.dessert;

    if (!soup && !main && !starter && !drink && !dessert) {
        return "Ничего не выбрано. Выберите блюда для заказа";
    }

    if (soup && !main && !starter) {
        return "Выберите главное блюдо/салат/стартер";
    }

    if (starter && !soup && !main) {
        return "Выберите суп или главное блюдо";
    }

    if (!soup && !main && !starter) {
        return "Выберите главное блюдо";
    }

    if (!drink) {
        return "Выберите напиток";
    }

    return "";
}

// СОЗДАНИЕ УВЕДОМЛЕНИЯ ПРИ КАЖДОЙ ОШИБКЕ
// showOrderNotice - наша функция, message - текст для пользователя
function showOrderNotice(message) {
    // createElement - метод браузера, создаёт диалог, абзац и кнопку
    const notice = document.createElement("dialog");
    const text = document.createElement("p");
    const button = document.createElement("button");

    notice.className = "order-notice";
    text.id = "order-notice-message";
    text.textContent = message;
    // setAttribute связывает окно с текстом для программ чтения с экрана
    notice.setAttribute("aria-labelledby", text.id);
    button.type = "button";
    button.textContent = "Окей 👌";

    // ЗАКРЫТИЕ УВЕДОМЛЕНИЯ
    button.addEventListener("click", function () {
        // close - метод диалога, закрывает окно
        notice.close();
    });

    notice.addEventListener("close", function () {
        // remove - метод браузера, убирает закрытое окно со страницы
        notice.remove();
    });

    notice.append(text, button);
    document.body.append(notice);
    // showModal - метод диалога, открывает окно поверх страницы
    notice.showModal();
}

// ПРОВЕРКА СОСТАВА ПРИ ОТПРАВКЕ ФОРМЫ
// form объявлена в order.js, noValidate позволяет сначала проверить комбо
function setupOrderValidation() {
    form.noValidate = true;
    form.addEventListener("submit", function (event) {
        // event передаёт браузер, message - наша переменная с текстом ошибки
        const message = getOrderError();

        if (message) {
            // preventDefault - метод события, отменяет отправку формы
            event.preventDefault();
            showOrderNotice(message);
            return;
        }

        // ПРОВЕРКА ПОЛЕЙ ПОСЛЕ ПРОВЕРКИ КОМБО
        // reportValidity проверяет поля и показывает ошибки
        if (!form.reportValidity()) {
            event.preventDefault();
        }
    });
}
