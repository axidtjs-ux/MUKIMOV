document.addEventListener('DOMContentLoaded', () => {
    // === ЛОГИКА КОРЗИНЫ И КНОПКИ ===
    const cartCounter = document.getElementById('cart-counter');
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    // Данные товара
    const productData = {
        id: 'k01s',
        name: 'MUKIMOV K01 S + Подарки',
        price: 99,
        img: 'https://via.placeholder.com/100/fafafa/007AFF?text=K01+S' 
    };

    const button = document.querySelector('.hold-button');
    const btnTextSpan = button.querySelector('.btn-text');
    
    // Создаем элемент заливки, если его нет
    let progressFill = button.querySelector('.progress-fill');
    if (!progressFill) {
        progressFill = document.createElement('div');
        progressFill.className = 'progress-fill';
        button.appendChild(progressFill);
    }

    const defaultText = "В корзину"; // Исходный текст
    
    const updateUI = () => {
        cartCounter.innerText = cart.length;
        // Проверяем, есть ли товар уже в корзине
        if (cart.some(item => item.id === productData.id)) {
            button.classList.add('completed');
            button.innerHTML = `<div class="success-content"><span>В корзине</span> <i class="fas fa-check" style="margin-left:5px"></i></div>`;
        }
    };

    let holdTimer;
    let progressValue = 0;
    const speed = 2; // Скорость заполнения (чем больше число, тем быстрее)

    const startHold = (e) => {
        // Игнорируем нажатие правой кнопкой мыши или если товар уже куплен
        if ((e.type === 'mousedown' && e.button !== 0) || button.classList.contains('completed')) return; 

        clearInterval(holdTimer);
        
        holdTimer = setInterval(() => {
            progressValue += speed; 
            
            // Ограничиваем значение до 100
            if (progressValue > 100) progressValue = 100;

            // Обновляем ширину синей полосы
            progressFill.style.width = progressValue + '%';
            
            // Обновляем текст на проценты
            btnTextSpan.innerText = Math.round(progressValue) + '%';

            if (progressValue >= 100) {
                finishHold();
            }
        }, 15); // Частота обновления (мс)
    };

    const stopHold = () => {
        clearInterval(holdTimer);
        if (progressValue < 100 && !button.classList.contains('completed')) {
            // Если отпустили раньше времени - сбрасываем
            progressValue = 0;
            progressFill.style.width = '0%';
            btnTextSpan.innerText = defaultText; // Возвращаем текст "В корзину"
        }
    };

    const finishHold = () => {
        clearInterval(holdTimer);
        addToCart();
    };

    const addToCart = () => {
        if (!cart.some(item => item.id === productData.id)) {
            cart.push(productData);
            localStorage.setItem('cart', JSON.stringify(cart));
            if (navigator.vibrate) navigator.vibrate(50);
            updateUI();
        }
    };

    // Слушатели событий для кнопки (Мышь + Тачскрин)
    button.addEventListener('mousedown', startHold);
    button.addEventListener('touchstart', (e) => { 
        e.preventDefault(); // Предотвращаем скролл на мобильном при нажатии
        startHold(e); 
    });
    
    window.addEventListener('mouseup', stopHold);
    window.addEventListener('touchend', stopHold);

    // === ЛОГИКА МОДАЛЬНОГО ОКНА (ХАРАКТЕРИСТИКИ) ===
    const modal = document.getElementById('modal');
    const settingsBtn = document.querySelector('.settings-btn');
    const closeModal = document.querySelector('.close-modal');

    // Открыть модальное окно
    if (settingsBtn) {
        settingsBtn.addEventListener('click', () => {
            modal.style.display = 'flex';
            setTimeout(() => { modal.classList.add('show'); }, 10); // Небольшая задержка для анимации
        });
    }

    // Закрыть модальное окно (крестик)
    if (closeModal) {
        closeModal.addEventListener('click', () => {
            closeModalFunc();
        });
    }

    // Закрыть при клике вне окна
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModalFunc();
        }
    });

    function closeModalFunc() {
        modal.classList.remove('show');
        setTimeout(() => { modal.style.display = 'none'; }, 300); // Ждем завершения анимации
    }

    // Запускаем проверку состояния при загрузке
    updateUI();
});
