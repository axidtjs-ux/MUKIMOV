document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('offer-form');
    const user = JSON.parse(localStorage.getItem('currentUser'));
    const cart = JSON.parse(localStorage.getItem('cart')) || [];

    // Если нет пользователя или корзины - выкидываем
    if (!user || cart.length === 0) {
        window.location.href = 'index.html';
        return;
    }

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const address = document.getElementById('address').value;

        // Создаем заказ
        const orders = JSON.parse(localStorage.getItem('orders')) || [];
        const newOrder = {
            id: Math.floor(Math.random() * 90000) + 10000,
            userId: user.phone, // Связка с пользователем
            items: cart,
            address: address,
            total: 99,
            date: new Date().toLocaleDateString() + ' ' + new Date().toLocaleTimeString(),
            status: "В проверке" // Статус по умолчанию при ручной оплате
        };

        orders.push(newOrder);
        localStorage.setItem('orders', JSON.stringify(orders));
        
        // Очищаем корзину
        localStorage.removeItem('cart');

        // Ссылка на оплату
        const paymentLink = "https://pay.dc.tj/?A=9762000086563839&s=99&c=K01 S&f1=133&FIELD2=&FIELD3=";
        
        alert('Заказ создан! Переходим к оплате...');
        window.location.href = paymentLink;
    });
});
