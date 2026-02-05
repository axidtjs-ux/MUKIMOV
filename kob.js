document.addEventListener('DOMContentLoaded', () => {
    const authForm = document.getElementById('auth-form');
    const authSection = document.getElementById('auth-section');
    const userSection = document.getElementById('user-section');
    const displayPhone = document.getElementById('display-phone');
    const ordersList = document.getElementById('orders-list');
    const logoutBtn = document.getElementById('logout-btn');
    const adminLink = document.getElementById('admin-link');
    const togglePassBtn = document.getElementById('toggle-password');
    const passwordInput = document.getElementById('password');

    // Переключатель видимости пароля
    togglePassBtn.onclick = () => {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        togglePassBtn.classList.toggle('fa-eye');
        togglePassBtn.classList.toggle('fa-eye-slash');
    };

    const checkAuth = () => {
        const user = JSON.parse(localStorage.getItem('currentUser'));
        if (user) {
            authSection.style.display = 'none';
            userSection.style.display = 'block';
            displayPhone.innerText = '+992 ' + user.phone;
            adminLink.style.display = 'inline-block'; // Показываем всем, но в реальности нужна проверка роли
            renderOrders(user.phone);
        } else {
            authSection.style.display = 'block';
            userSection.style.display = 'none';
        }
    };

    authForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const phoneInput = document.getElementById('phone').value;
        const password = document.getElementById('password').value;

        // Простая валидация
        if (phoneInput.length !== 9) {
            alert('Введите 9 цифр номера');
            return;
        }

        const userData = { phone: phoneInput, password: password }; // В реальности пароль хешируют!
        localStorage.setItem('currentUser', JSON.stringify(userData));
        checkAuth();
    });

    logoutBtn.onclick = () => {
        localStorage.removeItem('currentUser');
        location.reload();
    };

    function renderOrders(userPhone) {
        const allOrders = JSON.parse(localStorage.getItem('orders')) || [];
        // Фильтруем заказы только текущего пользователя
        const myOrders = allOrders.filter(o => o.userId === userPhone).reverse();

        if (myOrders.length === 0) {
            ordersList.innerHTML = '<p style="color: #888; text-align:center;">История заказов пуста</p>';
            return;
        }

        // Словарь классов для цветов
        const statusClasses = {
            "В проверке": "status-checking",
            "Оплачено": "status-paid",
            "Не оплачено": "status-unpaid",
            "В пути": "status-shipping",
            "Успешно": "status-success",
            "Получено": "status-success",
            "Отменено": "status-canceled"
        };

        ordersList.innerHTML = myOrders.map(order => `
            <div class="order-card">
                <div class="order-details">
                    <h4>Заказ #${order.id}</h4>
                    <p>${order.date}</p>
                    <p style="font-size:12px; color:#555;">${order.address}</p>
                </div>
                <div class="order-status ${statusClasses[order.status] || ''}">
                    ${order.status}
                </div>
            </div>
        `).join('');
    }

    checkAuth();
});
