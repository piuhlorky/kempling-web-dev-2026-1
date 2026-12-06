// ВРЕМЯ ДОСТАВКИ ОБЯЗАТЕЛЬНО ТОЛЬКО ДЛЯ «К УКАЗАННОМУ ВРЕМЕНИ»
function updateDeliveryInput(form) {
    const byTime = form.elements.delivery_type.value === "by_time";
    // disabled и required - свойства поля, зависят от выбранного radio
    form.elements.delivery_time.required = byTime;
    form.elements.delivery_time.disabled = !byTime;
}

function setupDelivery(form) {
    form.addEventListener("change", function (event) {
        if (event.target.name === "delivery_type") {
            updateDeliveryInput(form);
        }
    });
    updateDeliveryInput(form);
}

// ПРОВЕРКА ВРЕМЕНИ ДОСТАВКИ ПО МОСКВЕ
function getDeliveryError(values) {
    if (values.delivery_type !== "by_time") {
        return "";
    }

    // Intl.DateTimeFormat - встроенное форматирование времени
    const clock = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Europe/Moscow",
        hour: "2-digit",
        minute: "2-digit",
        hourCycle: "h23"
    });
    const now = clock.format(new Date());
    if (values.delivery_time < now) {
        return "Выберите время доставки не раньше текущего времени.";
    }

    return "";
}
