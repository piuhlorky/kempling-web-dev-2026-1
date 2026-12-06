// ФИЛЬТРАЦИЯ БЛЮД ПО ТИПУ
// querySelectorAll - метод браузера, находит все группы кнопок
function setupFilters() {
    document.querySelectorAll(".filters").forEach(function (filterGroup) {
        // filterGroup - наша переменная с одной группой фильтров
        // dataset.category читает отметку data-category из меню
        const category = filterGroup.dataset.category;
        const grid = document.getElementById(category + "-grid");
        const cards = grid.querySelectorAll(".dish-card");
        const buttons = filterGroup.querySelectorAll("button");

        // selectedKind - наша переменная, пустая строка означает «показать все»
        let selectedKind = "";

        // ОБРАБОТКА НАЖАТИЯ НА ФИЛЬТР
        buttons.forEach(function (button) {
            // addEventListener - метод браузера, задаёт действие при клике
            button.addEventListener("click", function () {
                const kind = button.dataset.kind;

                // ПОВТОРНОЕ НАЖАТИЕ СБРАСЫВАЕТ ФИЛЬТР
                if (selectedKind === kind) {
                    selectedKind = "";
                } else {
                    selectedKind = kind;
                }

                // ПОДСВЕТКА ВЫБРАННОГО ФИЛЬТРА
                buttons.forEach(function (filterButton) {
                    // isActive - наше значение, включён ли этот фильтр
                    const isActive = filterButton.dataset.kind === selectedKind;
                    // classList.toggle - метод браузера, меняет наличие класса
                    filterButton.classList.toggle("active", isActive);
                });

                // ПОКАЗ ПОДХОДЯЩИХ КАРТОЧЕК
                cards.forEach(function (card) {
                    // hideCard - наше значение, нужно ли скрыть карточку
                    const hideCard = selectedKind !== "" &&
                        card.dataset.kind !== selectedKind;
                    // hidden скрывает карточку, сохраняя её в заказе
                    card.hidden = hideCard;
                });
            });
        });
    });
}
