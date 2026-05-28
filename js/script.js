// Данные о животных (хранятся прямо в коде, как в реферате п.3.3)
const animalsData = [
  {
    id: 1,
    name: "Лиса обыкновенная",
    latin: "Vulpes vulpes",
    category: "mammal",
    description: "Хищное млекопитающее семейства псовых. Отличается рыжим мехом и пушистым хвостом.",
    habitat: "Леса и степи Саратовской области.",
    facts: "Лиса играет важную роль в экосистеме, регулируя численность грызунов. Она очень умна и осторожна. Зимой её мех становится гуще и теплее.",
    image: "images/animals/fox.jpg"
  },
  {
    id: 2,
    name: "Волк",
    latin: "Canis lupus",
    category: "mammal",
    description: "Крупный представитель семейства псовых, обитающий в лесостепных районах.",
    habitat: "Лесостепь, пойменные леса.",
    facts: "Волки живут стаями со строгой иерархией. Они являются санитарами леса, так как часто охотятся на больных и слабых животных.",
    image: "images/animals/wolf.jpg"
  },
  {
    id: 3,
    name: "Заяц-русак",
    latin: "Lepus europaeus",
    category: "mammal",
    description: "Травоядное животное, широко распространённое на территории области.",
    habitat: "Поля, степи, окраины лесов.",
    facts: "В отличие от беляка, русак зимой не меняет окрас полностью, лишь светлеет. Он может развивать скорость до 60 км/ч, спасаясь от хищников.",
    image: "images/animals/hare.jpg"
  },
  {
    id: 4,
    name: "Орлан-белохвост",
    latin: "Haliaeetus albicilla",
    category: "bird",
    description: "Крупная хищная птица. Занесена в Красную книгу Саратовской области.",
    habitat: "Пойма Волги, крупные водоемы.",
    facts: "Это одна из самых крупных птиц России. Размах крыльев может достигать 2,5 метров. Гнезда орланов могут использоваться десятилетиями.",
    isRedBook: true,
    image: "images/animals/eagle.jpg"
  },
  {
    id: 5,
    name: "Ёж обыкновенный",
    latin: "Erinaceus europaeus",
    category: "mammal",
    description: "Небольшое млекопитающее, питающееся насекомыми.",
    habitat: "Леса, парки, сады, кустарники.",
    facts: "Ежи устойчивы ко многим ядам, включая змеиный. Они не видят хорошо, но обладают отличным слухом и обонянием. Зимой впадают в спячку.",
    image: "images/animals/hedgehog.jpg"
  },
  {
    id: 6,
    name: "Выдра речная",
    latin: "Lutra lutra",
    category: "mammal",
    description: "Полуводный хищник. Редкий вид, требующий охраны.",
    habitat: "Чистые реки и озера с богатой кормовой базой.",
    facts: "Выдра — отличный пловец. Её мех не намокает благодаря густому подшерстку. Из-за браконьерства ради меха её популяция сильно сократилась.",
    isRedBook: true,
    image: "images/animals/otter.webp"
  },
  {
    id: 7,
    name: "Щука обыкновенная",
    latin: "Esox lucius",
    category: "fish",
    description: "Хищная пресноводная рыба, распространенная в Волге.",
    habitat: "Реки, водохранилища, озера с тихой водой.",
    facts: "Щука может нападать на добычу, превышающую её по размеру. Она обладает камуфляжной окраской, позволяющей ей маскироваться среди водорослей.",
    image: "images/animals/pike.jpg"
  }
];

// Функция отрисовки карточек
function renderCards(data) {
  const container = document.getElementById('catalog');
  container.innerHTML = '';

  if (data.length === 0) {
    container.innerHTML = '<p style="text-align:center; width:100%; color:#666;">Ничего не найдено</p>';
    return;
  }

  data.forEach(animal => {
    const card = document.createElement('div');
    card.className = 'card';
    // При клике на карточку открываем модальное окно
    card.onclick = () => openModal(animal);

    const redBookBadge = animal.isRedBook ? '<span class="badge-redbook">Красная книга</span>' : '';

    let categoryRu = '';
    switch(animal.category) {
      case 'mammal': categoryRu = 'Млекопитающее'; break;
      case 'bird': categoryRu = 'Птица'; break;
      case 'fish': categoryRu = 'Рыба'; break;
      case 'reptile': categoryRu = 'Пресмыкающееся'; break;
      default: categoryRu = 'Животное';
    }

    card.innerHTML = `
      <img src="${animal.image}" alt="${animal.name}">
      <div class="card-content">
        <h3>${animal.name} ${redBookBadge}</h3>
        <span class="latin-name">${animal.latin}</span>
        <p>${animal.description}</p>
        <div class="habitat">
          <strong>Среда обитания:</strong> ${animal.habitat}
        </div>
        <div class="category-tag">#${categoryRu}</div>
      </div>
    `;

    container.appendChild(card);
  });
}

// Создаем структуру модального окна динамически
const modalOverlay = document.createElement('div');
modalOverlay.className = 'modal-overlay';
modalOverlay.id = 'animalModal';
modalOverlay.innerHTML = `
  <div class="modal-content">
    <span class="close-btn" onclick="closeModal()">&times;</span>
    <div class="modal-header">
      <img src="" alt="" class="modal-img" id="modalImg">
      <div class="modal-title">
        <h2 id="modalName"></h2>
        <span class="modal-latin" id="modalLatin"></span>
      </div>
    </div>
    <div class="modal-body">
      <p><strong>Описание:</strong> <span id="modalDesc"></span></p>
      <p><strong>Среда обитания:</strong> <span id="modalHabitat"></span></p>
      <div class="modal-facts">
        <h4>Интересные факты:</h4>
        <p id="modalFacts"></p>
      </div>
    </div>
  </div>
`;
document.body.appendChild(modalOverlay);

// Функция открытия окна
function openModal(animal) {
  const modal = document.getElementById('animalModal');
  
  // Заполняем данные
  document.getElementById('modalImg').src = animal.image;
  document.getElementById('modalName').textContent = animal.name + (animal.isRedBook ? ' (Красная книга)' : '');
  document.getElementById('modalLatin').textContent = animal.latin;
  document.getElementById('modalDesc').textContent = animal.description;
  document.getElementById('modalHabitat').textContent = animal.habitat;
  document.getElementById('modalFacts').textContent = animal.facts || "Дополнительная информация отсутствует.";

  // Показываем окно
  modal.classList.add('active');
  document.body.style.overflow = 'hidden'; // Блокируем прокрутку фона
}

// Функция закрытия окна
function closeModal() {
  const modal = document.getElementById('animalModal');
  modal.classList.remove('active');
  document.body.style.overflow = 'auto'; // Возвращаем прокрутку
}

// Закрытие при клике на темный фон
modalOverlay.addEventListener('click', (e) => {
  if (e.target === modalOverlay) {
    closeModal();
  }
});

// Фильтрация (Поиск + Категория)
function filterAnimals() {
  const searchText = document.getElementById('searchInput').value.toLowerCase();
  const categoryValue = document.getElementById('categoryFilter').value;

  const filtered = animalsData.filter(animal => {
    const matchesSearch = animal.name.toLowerCase().includes(searchText) || 
                          animal.description.toLowerCase().includes(searchText);
    
    const matchesCategory = categoryValue === 'all' || animal.category === categoryValue;

    return matchesSearch && matchesCategory;
  });

  renderCards(filtered);
}

// Запуск при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
  renderCards(animalsData);

  // Привязываем события ввода к функциям фильтрации
  document.getElementById('searchInput').addEventListener('input', filterAnimals);
  document.getElementById('categoryFilter').addEventListener('change', filterAnimals);
});