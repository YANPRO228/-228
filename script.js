// Массив, в котором будут храниться товары в корзине
let cart = [];

// Элементы страницы
const cartItemsContainer = document.getElementById('cart-items');
const totalPriceElement = document.getElementById('total-price');
const cartCountElement = document.getElementById('cart-count');
const checkoutBtn = document.getElementById('checkout-btn');

// Находим все кнопки "В корзину" и вешаем на них событие
document.querySelectorAll('.add-to-cart-btn').forEach(button => {
    button.addEventListener('click', (e) => {
        const card = e.target.closest('.product-card');
        
        // Получаем данные о товаре из HTML-аттрибутов карточки
        const id = card.getAttribute('data-id');
        const name = card.getAttribute('data-name');
        const price = parseInt(card.getAttribute('data-price'));

        addToCart(id, name, price);
    });
});

// Функция добавления товара
function addToCart(id, name, price) {
    // Проверяем, есть ли уже такой товар в корзине
    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity += 1; // Если есть, увеличиваем количество
    } else {
        cart.push({ id, name, price, quantity: 1 }); // Если нет, добавляем новый объект
    }

    updateCartUI();
}

// Функция обновления отображения корзины
function updateCartUI() {
    // Очищаем контейнер корзины
    cartItemsContainer.innerHTML = '';

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<li class="empty-cart-msg">Корзина пока пуста</li>';
        checkoutBtn.classList.add('disabled');
        checkoutBtn.disabled = true;
    } else {
        checkoutBtn.classList.remove('disabled');
        checkoutBtn.disabled = false;
        
        // Рендерим каждый элемент из массива корзины
        cart.forEach(item => {
            const li = document.createElement('li');
            li.innerHTML = `
                <span>${item.name} x ${item.quantity}</span>
                <span>${item.price * item.quantity} ₸</span>
            `;
            cartItemsContainer.appendChild(li);
        });
    }

    // Считаем общую стоимость и общее количество
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);

    totalPriceElement.textContent = total;
    cartCountElement.textContent = count;
}

// Кнопка оформления заказа
checkoutBtn.addEventListener('click', () => {
    alert('Спасибо за заказ! Наш менеджер уже связывается с вами.');
    cart = []; // Очищаем корзину после заказа
    updateCartUI();
});


function removeFromCart(id) {
    const itemIndex = cart.findIndex(item => item.id === productId);
if (itemIndex !== -1) {
    if (cart[itemIndex].quantity > 1) {
        cart[itemIndex].quantity -= 1; // Уменьшаем количество на 1
    } else {
        cart.splice(itemIndex, 1); // Удаляем товар из корзины, если количество равно 1
    }
}
}

function sendOrder() {
    // Получаем значения из полей
    const building = document.getElementById('building').value;
    const room = document.getElementById('room').value;

    // Создаем объект заказа
    const orderData = {
        items: cart, // ваш массив товаров
        delivery: {
            building: building,
            room: room
        }
    };

    console.log("Данные заказа:", orderData);
    // Дальше отправляете этот объект на сервер или в Telegram-бота
}

let clickCount = 0;
const minion = document.getElementById('minion-clicker');
const secretBox = document.getElementById('secret-box');

minion.addEventListener('click', () => {
  clickCount++;
  
  // Если кликнули 50 раз — показываем секрет!
  if (clickCount === 50) {
    secretBox.classList.add('show');
    
    // Через 8 секунд секрет автоматически закроется, а счетчик сбросится
    setTimeout(() => {
      secretBox.classList.remove('show');
      clickCount = 0;
    }, 8000); 
  }
});