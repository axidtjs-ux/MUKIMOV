document.addEventListener('DOMContentLoaded', () => {
    const cartContainer = document.getElementById('cart-items');
    const totalPriceEl = document.getElementById('total-price');
    const finalPriceEl = document.getElementById('final-price');
    const swipeHandle = document.getElementById('swipe-handle');
    const swipeContainer = document.getElementById('swipe-container');
    
    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    function renderCart() {
        if (cart.length === 0) {
            cartContainer.innerHTML = `
                <div style="text-align: center; padding: 50px 0;">
                    <p>Корзина пуста</p>
                    <a href="house.html" style="color: #007AFF;">В магазин</a>
                </div>`;
            swipeContainer.classList.add('disabled');
            updateTotal();
            return;
        }

        swipeContainer.classList.remove('disabled');
        cartContainer.innerHTML = cart.map((item, index) => `
            <div class="cart-item">
                <img src="/file_00000000006471f5ac1515628299a3f0.png" alt="${item.name}">
                <div class="item-info">
                    <h4>${item.name}</h4>
                    <p style="color: var(--primary); font-weight:700;">${item.price} с</p>
                </div>
                <button class="remove-btn" onclick="removeItem(${index})">
                    <i class="fas fa-trash-alt"></i>
                </button>
            </div>
        `).join('');
        
        updateTotal();
    }

    window.removeItem = (index) => {
        cart.splice(index, 1);
        localStorage.setItem('cart', JSON.stringify(cart));
        renderCart();
    };

    function updateTotal() {
        const total = cart.reduce((sum, item) => sum + item.price, 0);
        totalPriceEl.innerText = total + ' с';
        finalPriceEl.innerText = total + ' с';
    }

    // ЛОГИКА СВАЙПА (Для перехода на Offer)
    let isDragging = false;
    let startX = 0;
    const maxSlide = swipeContainer.offsetWidth - swipeHandle.offsetWidth - 10;

    const startDrag = (e) => {
        if (cart.length === 0) return;
        isDragging = true;
        startX = (e.pageX || e.touches[0].pageX) - swipeHandle.offsetLeft;
        swipeHandle.style.transition = 'none';
    };

    const moveDrag = (e) => {
        if (!isDragging) return;
        // e.preventDefault(); // Можно убрать если мешает скроллу
        const x = (e.pageX || e.touches[0].pageX) - startX;
        
        if (x >= 0 && x <= maxSlide) {
            swipeHandle.style.transform = `translateX(${x}px)`;
            document.querySelector('.swipe-text').style.opacity = 1 - (x / maxSlide);
        }
    };

    const endDrag = () => {
        if (!isDragging) return;
        isDragging = false;
        const currentX = new WebKitCSSMatrix(getComputedStyle(swipeHandle).transform).m41;

        if (currentX >= maxSlide * 0.8) {
            swipeHandle.style.transform = `translateX(${maxSlide}px)`;
            goToOffer();
        } else {
            swipeHandle.style.transition = 'transform 0.3s ease-out';
            swipeHandle.style.transform = 'translateX(0px)';
            document.querySelector('.swipe-text').style.opacity = 1;
        }
    };

    function goToOffer() {
        setTimeout(() => {
            // Проверка авторизации перед оформлением
            const user = localStorage.getItem('currentUser');
            if (!user) {
                alert('Пожалуйста, войдите в аккаунт!');
                window.location.href = 'profile.html';
            } else {
                window.location.href = 'offer.html';
            }
        }, 200);
    }

    swipeHandle.addEventListener('mousedown', startDrag);
    swipeHandle.addEventListener('touchstart', startDrag);
    window.addEventListener('mousemove', moveDrag);
    window.addEventListener('touchmove', moveDrag);
    window.addEventListener('mouseup', endDrag);
    window.addEventListener('touchend', endDrag);

    renderCart();
});
