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