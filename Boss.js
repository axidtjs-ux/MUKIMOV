document.addEventListener('DOMContentLoaded', () => {
    const ordersBody = document.getElementById('admin-orders-list');
    const totalSalesEl = document.getElementById('total-sales');
    const totalRevenueEl = document.getElementById('total-revenue');
    
    // Доступные статусы
    const statuses = ["В проверке", "Оплачено", "Не оплачено", "В пути", "Успешно", "Получено", "Отменено"];

    function renderAdmin() {
        const orders = JSON.parse(localStorage.getItem('orders')) || [];
        
        // Статистика (считаем только успешные/оплаченные для выручки)
        const validSales = orders.filter(o => ["Оплачено", "В пути", "Успешно", "Получено"].includes(o.status));
        totalSalesEl.innerText = validSales.length;
        totalRevenueEl.innerText = (validSales.reduce((acc, curr) => acc + curr.total, 0)) + ' с';

        ordersBody.innerHTML = orders.reverse().map((order, index) => {
            // Генерируем опции селекта, выбирая текущий статус
            const options = statuses.map(s => 
                `<option value="${s}" ${order.status === s ? 'selected' : ''}>${s}</option>`
            ).join('');

            return `
                <tr>
                    <td>#${order.id}</td>
                    <td>+992 ${order.userId}</td>
                    <td>${order.address}</td>
                    <td>${order.total} с</td>
                    <td>
                        <span style="font-weight:bold;">${order.status}</span>
                    </td>
                    <td>
                        <select onchange="updateStatus(${order.id}, this.value)">
                            ${options}
                        </select>
                    </td>
                </tr>
            `;
        }).join('');
    }

    // Функция обновления статуса (глобальная)
    window.updateStatus = (orderId, newStatus) => {
        const orders = JSON.parse(localStorage.getItem('orders')) || [];
        const orderIndex = orders.findIndex(o => o.id === orderId);
        
        if (orderIndex !== -1) {
            orders[orderIndex].status = newStatus;
            localStorage.setItem('orders', JSON.stringify(orders));
            renderAdmin(); // Перерисовать, чтобы обновить статистику
        }
    };

    renderAdmin();
});
