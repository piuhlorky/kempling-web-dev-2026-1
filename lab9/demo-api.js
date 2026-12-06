// УЧЕБНЫЙ ЭМУЛЯТОР ЗАКАЗОВ ДЛЯ GITHUB PAGES
// service worker перехватывает только учебные запросы внутри папки
// cache storage сохраняет учебные заказы в браузере
const demoCache = "kempling-food-construct-demo-v1";
const demoUrl = new URL("demo/labs/api/orders", self.registration.scope);
const storageUrl = new URL("../demo-data/orders", self.registration.scope);
let orderQueue = Promise.resolve();

self.addEventListener("install", function (event) {
    event.waitUntil(self.skipWaiting());
});

self.addEventListener("activate", function (event) {
    event.waitUntil(self.clients.claim());
});

function demoResponse(value, status) {
    return new Response(JSON.stringify(value), {
        status: status,
        headers: {"Content-Type": "application/json; charset=utf-8"}
    });
}

function demoError(message, status) {
    return demoResponse({error: message}, status);
}

async function handleDemoOrder(request, url) {
    const key = url.searchParams.get("api_key");
    if (!key) {
        return demoError("Нужен ключ учебного API.", 401);
    }

    // у каждого ключа свой список, разделённый внутри хранилища браузера
    const savedOrdersUrl = new URL(storageUrl);
    savedOrdersUrl.searchParams.set("key", key);
    const cache = await caches.open(demoCache);
    const response = await cache.match(savedOrdersUrl.href);
    const orders = response ? await response.json() : [];
    const id = Number(url.pathname.slice(demoUrl.pathname.length + 1));
    const index = orders.findIndex(function (order) {
        return order.id === id;
    });

    if (request.method === "GET") {
        if (!id) {
            return demoResponse(orders, 200);
        }
        if (index < 0) {
            return demoError("Заказ не найден.", 404);
        }
        return demoResponse(orders[index], 200);
    }

    if (request.method === "DELETE") {
        if (index < 0) {
            return demoError("Заказ не найден.", 404);
        }
        const deleted = orders.splice(index, 1)[0];
        await cache.put(savedOrdersUrl.href, demoResponse(orders, 200));
        return demoResponse(deleted, 200);
    }

    if (request.method !== "POST" && request.method !== "PUT") {
        return demoError("Этот метод не поддерживается.", 405);
    }
    const values = await request.json();
    const now = new Date().toISOString();
    if (request.method === "POST") {
        if (orders.length >= 10) {
            return demoError("Сохранено 10 заказов. Удалите один из них.", 409);
        }
        if (!values.full_name || !values.email || !values.phone ||
            !values.delivery_address || !values.delivery_type ||
            !values.drink_id ||
            !(values.main_course_id || (values.soup_id && values.salad_id))) {
            return demoError("Проверьте состав заказа и поля формы.", 400);
        }

        // поля id и created_at назначает учебный эмулятор
        values.id = Date.now();
        values.created_at = now;
        values.updated_at = now;
        orders.unshift(values);
        await cache.put(savedOrdersUrl.href, demoResponse(orders, 200));
        return demoResponse(values, 201);
    }

    if (index < 0) {
        return demoError("Заказ не найден.", 404);
    }
    const editable = [
        "full_name", "email", "phone", "delivery_address", "delivery_type",
        "delivery_time", "comment"
    ];
    editable.forEach(function (field) {
        if (field in values) {
            orders[index][field] = values[field];
        }
    });
    orders[index].updated_at = now;
    await cache.put(savedOrdersUrl.href, demoResponse(orders, 200));
    return demoResponse(orders[index], 200);
}

self.addEventListener("fetch", function (event) {
    const url = new URL(event.request.url);
    const isDemoOrder = url.pathname === demoUrl.pathname ||
        url.pathname.startsWith(demoUrl.pathname + "/");
    if (url.origin !== demoUrl.origin || !isDemoOrder) {
        return;
    }

    // очередь нужна, чтобы два изменения не перезаписали друг друга
    const result = orderQueue.then(function () {
        return handleDemoOrder(event.request, url);
    }).catch(function () {
        return demoError("Учебный режим не смог обработать запрос.", 500);
    });
    orderQueue = result.then(function () {});
    event.respondWith(result);
});
