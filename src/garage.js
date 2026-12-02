// Returnerer navnet på bilen
export function garage(car) {
    return `Min bil er ${car}`;
}

// Liste over bilmerker
export const cars = [
    "Toyota",
    "Lexus",
    "BMW",
    "Mercedes",
    "Audi",
    "Tesla",
    "Volvo",
    "Volkswagen",
    "Ford",
    "Honda",
    "Mazda",
    "Nissan",
    "Hyundai",
    "Kia",
    "Skoda",
    "Porsche",
    "Ferrari",
    "Lamborghini",
    "Mitsubishi",
    "Subaru",
    "Suzuki",
    "Peugeot",
    "Renault",
    "Citroen"
];

// Filtrerer bilmerker som starter med T
export const filteredCars = cars.filter(
    car => car.startsWith("T")
);

// Oppretter et kort for hvert bilmerke
function createCarCard(car) {
    const card = document.createElement('article');
    card.classList.add('car-card');

    const icon = document.createElement('span');
    icon.classList.add('car-icon');
    icon.textContent = '🚘';

    const title = document.createElement('h3');
    title.textContent = car;

    const description = document.createElement('p');
    description.textContent = garage(car);

    card.appendChild(icon);
    card.appendChild(title);
    card.appendChild(description);

    return card;
}

// Viser bilkort i garasjen
export function renderCars(carList = cars) {
    const container = document.querySelector('#car-grid');

    container.textContent = '';

    carList.forEach(car => {
        const card = createCarCard(car);
        container.appendChild(card);
    });
}

// Initialiserer søk og filtrering
export function setupGarageFilters() {
    const searchInput = document.querySelector('#car-search');
    const showAllButton = document.querySelector('#show-all');
    const showFilteredButton = document.querySelector('#show-filtered');
    const carCount = document.querySelector('#car-count');

    let activeFilter = 'all';

    // Oppdaterer listen over bilmerker
    function updateCars() {
        const searchText = searchInput.value.toLowerCase().trim();

        const source = activeFilter === 'all'
            ? cars
            : filteredCars;

        const results = source.filter(car =>
            car.toLowerCase().includes(searchText)
        );

        renderCars(results);

        carCount.textContent =
            `Viser ${results.length} av ${cars.length} bilmerker`;
    }

    // Søker etter bilmerker
    searchInput.addEventListener('input', updateCars);

    // Viser alle bilmerker
    showAllButton.addEventListener('click', () => {
        activeFilter = 'all';

        showAllButton.classList.add('active');
        showFilteredButton.classList.remove('active');

        updateCars();
    });

    // Viser bilmerker som starter med T
    showFilteredButton.addEventListener('click', () => {
        activeFilter = 't';

        showFilteredButton.classList.add('active');
        showAllButton.classList.remove('active');

        updateCars();
    });

    updateCars();
}