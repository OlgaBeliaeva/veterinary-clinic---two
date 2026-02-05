document.addEventListener("DOMContentLoaded", () => {
  const navLinks = document.querySelectorAll(".nav a");

  navLinks.forEach(link => {
    link.addEventListener("click", e => {
      const href = link.getAttribute("href");

      if (href.startsWith("#")) {
        e.preventDefault();
        const targetId = href.substring(1);
        const targetCard = document.getElementById(targetId);

        if (targetCard) {
          targetCard.scrollIntoView({ behavior: "smooth", block: "center" });

          targetCard.classList.remove("card-animate");
          void targetCard.offsetWidth;
          targetCard.classList.add("card-animate");

          targetCard.addEventListener("animationend", () => {
            targetCard.classList.remove("card-animate");
          }, { once: true });
        }
      }
    });
  });

  // Мигание заголовков карточек
  document.querySelectorAll('.card').forEach(card => {
    const heading = card.querySelector('h2');
    if (!heading) return;

    card.addEventListener('mouseenter', () => {
      heading.classList.remove('blink-animation');
      void heading.offsetWidth;
      heading.classList.add('blink-animation');
    });

    heading.addEventListener('animationend', () => {
      heading.classList.remove('blink-animation');
    });
  });

  // --- Раскрытие блока "Услуги" ---
  const serviceTrigger = document.getElementById("service-trigger");
  const servicesGrid = document.getElementById("services-grid");
  const serviceBack = document.getElementById("service-back");

  if (serviceTrigger && servicesGrid && serviceBack) {
    serviceTrigger.addEventListener("click", () => {
      servicesGrid.classList.remove("hidden");
      serviceTrigger.style.display = "none";
    });

    serviceBack.addEventListener("click", () => {
      servicesGrid.classList.add("hidden");
      serviceTrigger.style.display = "block";
    });
  }

  // --- Универсальный обработчик кнопок "Подробнее/Скрыть" ---
  document.querySelectorAll(".toggle-btn").forEach((btn) => {
    const parent = btn.closest(".card"); // ищем карточку
    const moreText = parent.querySelector(".more-text");

    if (moreText) {
      moreText.classList.add("hidden"); // гарантированно скрываем при загрузке

      btn.addEventListener("click", (e) => {
        e.preventDefault();
        moreText.classList.toggle("hidden");
        btn.textContent = moreText.classList.contains("hidden")
          ? "Подробнее"
          : "Скрыть";
      });
    }
  });
// Валидация формы "Запись на приём"
const form = document.getElementById("appointmentForm");
const nameInput = form.name;
const phoneInput = form.phone;
const dateInput = form.date;
const messageBox = document.createElement("p");
form.appendChild(messageBox);

// --- Установка минимальной даты = сегодня ---
const todayISO = new Date().toISOString().split("T")[0];
dateInput.setAttribute("min", todayISO);

// --- Ограничение ввода для имени ---
nameInput.addEventListener("input", () => {
  const invalidChars = /[^A-Za-zА-Яа-яЁё\s]/g;
  if (invalidChars.test(nameInput.value)) {
    messageBox.textContent = "Введите корректное имя";
    messageBox.className = "error";
  } else {
    messageBox.textContent = "";
    messageBox.className = "";
  }

  // Убираем недопустимые символы
  nameInput.value = nameInput.value.replace(invalidChars, "");
  // Ограничение длины до 30
  if (nameInput.value.length > 30) {
    nameInput.value = nameInput.value.slice(0, 30);
  }
});

// --- Ограничение ввода для телефона ---
phoneInput.addEventListener("input", () => {
  let value = phoneInput.value;

  // Разрешаем только цифры и + на первой позиции
  if (value.length === 1) {
    if (!/^\+?\d$/.test(value)) {
      value = "";
    }
  } else {
    // Убираем все символы кроме цифр
    value = value[0] === "+" ? "+" + value.slice(1).replace(/\D/g, "") : value.replace(/\D/g, "");
  }

  // Ограничение длины до 15 символов (не считая +)
  if (value[0] === "+") {
    value = "+" + value.slice(1, 16);
  } else {
    value = value.slice(0, 15);
  }

  phoneInput.value = value;

  // Проверка валидности для подсказки
  const phonePattern = /^\+?\d{10,15}$/;
  if (value && !phonePattern.test(value)) {
    messageBox.textContent = "Введите корректный номер телефона";
    messageBox.className = "error";
  } else if (nameInput.value.length >= 2 && dateInput.value) {
    messageBox.textContent = "";
    messageBox.className = "";
  }
});

// --- Запрет ручного ввода даты и подсказка ---
dateInput.addEventListener("keydown", (e) => {
  e.preventDefault();
  messageBox.textContent = "Выберите дату из календаря";
  messageBox.className = "error";
});

// Сброс подсказки при выборе даты через календарь
dateInput.addEventListener("change", () => {
  messageBox.textContent = "";
  messageBox.className = "";
});

// --- Обработка отправки формы ---
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = nameInput.value.trim();
  const phone = phoneInput.value.trim();
  const date = dateInput.value;

  let errors = [];
  messageBox.textContent = "";
  messageBox.className = "";

  // Проверка имени
  if (name.length < 2) {
    errors.push("Имя должно содержать минимум 2 символа.");
  }

  // Проверка телефона
  const phonePattern = /^\+?\d{10,15}$/;
  if (!phonePattern.test(phone)) {
    errors.push("Введите корректный номер телефона.");
  }

  // Проверка даты
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const selectedDate = new Date(date);
  selectedDate.setHours(0, 0, 0, 0);

  if (!date) {
    errors.push("Выберите дату из календаря.");
  } else if (selectedDate < today) {
    errors.push("Дата не может быть раньше сегодняшнего дня.");
  }

  // Вывод сообщений
  if (errors.length > 0) {
    messageBox.textContent = errors.join(" ");
    messageBox.classList.add("error");
  } else {
    messageBox.textContent = "Запись успешно отправлена!";
    messageBox.classList.add("success");
    form.reset();
    dateInput.setAttribute("min", todayISO); // обновляем min после сброса
  }
});
  
});