// ФОРМА ОБРАТНОЙ СВЯЗИ СОЗДАЁТ ЧЕРНОВИК ПИСЬМА
const feedbackForm = document.getElementById("feedback-form");
const feedbackStatus = document.getElementById("feedback-status");

feedbackForm.addEventListener("submit", function (event) {
    event.preventDefault();

    // FormData - встроенный сбор полей формы, fields - наше имя
    const fields = new FormData(feedbackForm);
    const subject = "Вопрос о доставке ланча";
    const body = "Имя: " + fields.get("name") +
        "\nEmail: " + fields.get("email") + "\n\n" + fields.get("message");
    const address = document.getElementById("contact-email").href;

    // encodeURIComponent кодирует текст для безопасного адреса ссылки
    const draft = address + "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);

    feedbackStatus.hidden = false;
    feedbackStatus.textContent = "Отправь черновик в почтовом приложении.";
    window.location.href = draft;
});
