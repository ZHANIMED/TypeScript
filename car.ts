// 1. Interface Vehicle
interface Vehicle {
  make: string;
  model: string;
  year: number;
}

// 2. Classe Car qui implémente Vehicle
class Car implements Vehicle {
  make: string;
  model: string;
  year: number;

  constructor(make: string, model: string, year: number) {
    this.make = make;
    this.model = model;
    this.year = year;
  }

  // Méthode start qui loggue "Engine started"
  start(): void {
    console.log("Engine started");
  }
}

// 3. Création d'une instance Car
const myCar = new Car("Toyota", "Camry", 2023);

// 4. Appel de la méthode start
myCar.start();
