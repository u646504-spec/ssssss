document.addEventListener('DOMContentLoaded', function() {
    // Элементы таймера
    const daysElement = document.getElementById('days');
    const hoursElement = document.getElementById('hours');
    const minutesElement = document.getElementById('minutes');
    const secondsElement = document.getElementById('seconds');
    const resetTimerButton = document.getElementById('resetTimer');
    
    // Интерактивные элементы
    const interactiveItems = document.querySelectorAll('.interactive-item');
    const actionLog = document.getElementById('actionLog');
    const totalActionsElement = document.getElementById('totalActions');
    const clearLogButton = document.getElementById('clearLog');
    
    // Элементы статуса
    const statusElements = {
        tree: document.getElementById('status1'),
        snowman: document.getElementById('status2'),
        gift: document.getElementById('status3'),
        fireworks: document.getElementById('status4'),
        bell: document.getElementById('status5')
    };
    
    // Модальное окно
    const giftModal = document.getElementById('giftModal');
    const giftMessage = document.getElementById('giftMessage');
    const closeGiftButton = document.getElementById('closeGift');
    const closeModalButton = document.querySelector('.close-modal');
    
    // Состояние приложения
    let totalActions = 0;
    let treeLit = false;
    let snowmanBuilt = false;
    let giftOpened = false;
    let fireworksLaunched = false;
    let bellRung = false;
    
    // Подарки для рандомного выбора
    const gifts = [
        "Новогоднее настроение на весь год!",
        "Здоровье и удачу в Новом году!",
        "Исполнение заветного желания!",
        "Много радости и веселья!",
        "Успех во всех начинаниях!",
        "Крепкую дружбу и любовь!",
        "Мир и благополучие в семье!",
        "Интересные путешествия!",
        "Новые знания и умения!",
        "Творческое вдохновение!"
    ];
    
    // Инициализация
    updateTimer(); // Запускаем таймер сразу
    setInterval(updateTimer, 1000); // Обновляем каждую секунду
    
    initInteractiveItems();
    initEventListeners();
    
    // Функции инициализации
    function initInteractiveItems() {
        interactiveItems.forEach(item => {
            // Добавляем обработчики клика
            item.addEventListener('click', function() {
                const action = this.getAttribute('data-action');
                handleAction(action, this);
            });
        });
    }
    
    function initEventListeners() {
        // Кнопка сброса анимации таймера
        resetTimerButton.addEventListener('click', function() {
            // Сбрасываем анимацию элементов таймера
            const timeUnits = document.querySelectorAll('.time-unit');
            timeUnits.forEach(unit => {
                unit.style.animation = 'none';
                setTimeout(() => {
                    unit.style.animation = '';
                }, 10);
            });
            
            // Добавляем эффект
            this.innerHTML = '<i class="fas fa-check"></i> Анимация сброшена!';
            this.style.background = 'linear-gradient(135deg, #00cc66, #33ff99)';
            
            setTimeout(() => {
                this.innerHTML = '<i class="fas fa-redo"></i> Сбросить анимацию';
                this.style.background = 'linear-gradient(135deg, #ff3366, #ff6633)';
            }, 2000);
            
            logAction('Сброшена анимация таймера');
        });
        
        // Кнопка очистки журнала
        clearLogButton.addEventListener('click', function() {
            actionLog.innerHTML = '<div class="log-entry">Журнал действий очищен</div>';
            logAction('Очищен журнал действий');
        });
        
        // Закрытие модального окна
        closeGiftButton.addEventListener('click', closeModal);
        closeModalButton.addEventListener('click', closeModal);
        
        // Закрытие модального окна при клике вне его
        window.addEventListener('click', function(event) {
            if (event.target === giftModal) {
                closeModal();
            }
        });
    }
    
    // Обновление таймера до Нового года
    function updateTimer() {
        const now = new Date();
        const currentYear = now.getFullYear();
        const nextYear = currentYear + 1;
        const newYear = new Date(`January 1, ${nextYear} 00:00:00`);
        
        const timeDifference = newYear - now;
        
        if (timeDifference > 0) {
            const days = Math.floor(timeDifference / (1000 * 60 * 60 * 24));
            const hours = Math.floor((timeDifference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((timeDifference % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((timeDifference % (1000 * 60)) / 1000);
            
            daysElement.textContent = days.toString().padStart(2, '0');
            hoursElement.textContent = hours.toString().padStart(2, '0');
            minutesElement.textContent = minutes.toString().padStart(2, '0');
            secondsElement.textContent = seconds.toString().padStart(2, '0');
        } else {
            // Если Новый год уже наступил
            daysElement.textContent = '00';
            hoursElement.textContent = '00';
            minutesElement.textContent = '00';
            secondsElement.textContent = '00';
        }
    }
    
    // Обработка действий
    function handleAction(action, element) {
        // Увеличиваем счетчик действий
        totalActions++;
        totalActionsElement.textContent = totalActions;
        
        // Добавляем активный класс
        element.classList.add('active');
        
        // Обрабатываем конкретное действие
        switch(action) {
            case 'tree':
                handleTreeAction(element);
                break;
            case 'snowman':
                handleSnowmanAction(element);
                break;
            case 'gift':
                handleGiftAction(element);
                break;
            case 'fireworks':
                handleFireworksAction(element);
                break;
            case 'bell':
                handleBellAction(element);
                break;
        }
        
        // Убираем активный класс через некоторое время
        setTimeout(() => {
            element.classList.remove('active');
        }, 2000);
    }
    
    // Действие с ёлкой
    function handleTreeAction(element) {
        const icon = element.querySelector('.item-icon i');
        
        if (!treeLit) {
            // Зажигаем ёлку
            treeLit = true;
            statusElements.tree.textContent = 'Горит!';
            statusElements.tree.style.color = '#ffcc00';
            
            // Анимация огней
            icon.style.animation = 'tree-lights 1s infinite alternate';
            
            logAction('Зажжена новогодняя ёлка');
        } else {
            // Выключаем ёлку
            treeLit = false;
            statusElements.tree.textContent = 'Выключено';
            statusElements.tree.style.color = '';
            icon.style.animation = '';
            
            logAction('Погашена новогодняя ёлка');
        }
    }
    
    // Действие со снеговиком
    function handleSnowmanAction(element) {
        if (!snowmanBuilt) {
            snowmanBuilt = true;
            statusElements.snowman.textContent = 'Построен!';
            statusElements.snowman.style.color = '#4fc3f7';
            
            // Анимация постройки
            element.style.animation = 'snowman-build 1s forwards';
            
            logAction('Построен снеговик');
            
            // Сбрасываем анимацию
            setTimeout(() => {
                element.style.animation = '';
            }, 1000);
        }
    }
    
    // Действие с подарком
    function handleGiftAction(element) {
        if (!giftOpened) {
            giftOpened = true;
            statusElements.gift.textContent = 'Открыто!';
            statusElements.gift.style.color = '#ff3366';
            
            // Анимация открытия
            element.style.animation = 'gift-open 0.5s forwards';
            
            // Выбираем случайный подарок
            const randomGift = gifts[Math.floor(Math.random() * gifts.length)];
            giftMessage.textContent = `Ваш подарок: ${randomGift}`;
            
            // Показываем модальное окно
            giftModal.style.display = 'flex';
            
            logAction('Открыт новогодний подарок');
            
            // Сбрасываем анимацию
            setTimeout(() => {
                element.style.animation = '';
            }, 500);
        } else {
            // Если подарок уже открыт, просто показываем модальное окно
            giftModal.style.display = 'flex';
            logAction('Посмотрели содержимое подарка');
        }
    }
    
    // Действие с фейерверком
    function handleFireworksAction(element) {
        if (!fireworksLaunched) {
            fireworksLaunched = true;
            statusElements.fireworks.textContent = 'Запущен!';
            statusElements.fireworks.style.color = '#ff9900';
            
            // Анимация фейерверка
            element.style.animation = 'fireworks 0.8s forwards';
            
            // Создаем эффект фейерверка
            createFireworksEffect();
            
            // Воспроизводим звук (если доступен)
            try {
                const fireworkSound = new Audio('https://assets.mixkit.co/sfx/preview/mixkit-achievement-bell-600.mp3');
                fireworkSound.volume = 0.5;
                fireworkSound.play().catch(e => console.log("Аудио не может быть воспроизведено"));
            } catch (e) {
                console.log("Ошибка воспроизведения звука");
            }
            
            logAction('Запущен праздничный фейерверк');
            
            // Сбрасываем анимацию
            setTimeout(() => {
                element.style.animation = '';
            }, 800);
        }
    }
    
    // Действие с колокольчиком
    function handleBellAction(element) {
        if (!bellRung) {
            bellRung = true;
            statusElements.bell.textContent = 'Звенит!';
            statusElements.bell.style.color = '#ffcc00';
            
            // Анимация звона
            element.style.animation = 'bell-ring 0.5s forwards';
            
            // Воспроизводим звук (если доступен)
            try {
                const bellSound = new Audio('https://assets.mixkit.co/sfx/preview/mixkit-christmas-bells-299.mp3');
                bellSound.volume = 0.7;
                bellSound.play().catch(e => console.log("Аудио не может быть воспроизведено"));
            } catch (e) {
                console.log("Ошибка воспроизведения звука");
            }
            
            logAction('Прозвенел новогодний колокольчик');
            
            // Сбрасываем анимацию
            setTimeout(() => {
                element.style.animation = '';
            }, 500);
        }
    }
    
    // Создание эффекта фейерверка
    function createFireworksEffect() {
        const colors = ['#ff0000', '#ffff00', '#00ff00', '#00ffff', '#ff00ff', '#ff9900'];
        
        for (let i = 0; i < 20; i++) {
            const firework = document.createElement('div');
            firework.style.position = 'fixed';
            firework.style.width = '8px';
            firework.style.height = '8px';
            firework.style.borderRadius = '50%';
            firework.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            firework.style.boxShadow = `0 0 10px ${firework.style.backgroundColor}`;
            firework.style.zIndex = '9999';
            firework.style.pointerEvents = 'none';
            
            // Случайная позиция
            const posX = Math.random() * window.innerWidth;
            const posY = Math.random() * window.innerHeight;
            firework.style.left = `${posX}px`;
            firework.style.top = `${posY}px`;
            
            document.body.appendChild(firework);
            
            // Анимация
            firework.animate([
                { transform: 'scale(1)', opacity: 1 },
                { transform: 'scale(2)', opacity: 0.8 },
                { transform: 'scale(0)', opacity: 0 }
            ], {
                duration: 1000,
                easing: 'ease-out'
            });
            
            // Удаляем элемент после анимации
            setTimeout(() => {
                if (firework.parentNode) {
                    firework.parentNode.removeChild(firework);
                }
            }, 1000);
        }
    }
    
    // Запись действия в журнал
    function logAction(actionText) {
        const now = new Date();
        const timeString = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}`;
        
        const logEntry = document.createElement('div');
        logEntry.className = 'log-entry';
        logEntry.innerHTML = `
            <span>${actionText}</span>
            <span>${timeString}</span>
        `;
        
        // Если первый элемент - это сообщение о пустом журнале, удаляем его
        if (actionLog.firstChild && actionLog.firstChild.textContent.includes('Журнал действий пуст')) {
            actionLog.removeChild(actionLog.firstChild);
        }
        
        actionLog.prepend(logEntry);
        
        // Ограничиваем количество записей
        if (actionLog.children.length > 10) {
            actionLog.removeChild(actionLog.lastChild);
        }
    }
    
    // Закрытие модального окна
    function closeModal() {
        giftModal.style.display = 'none';
    }
});