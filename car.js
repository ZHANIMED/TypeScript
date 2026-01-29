// 2. Classe Car qui implémente Vehicle
var Car = /** @class */ (function () {
    function Car(make, model, year) {
        this.make = make;
        this.model = model;
        this.year = year;
    }
    // Méthode start qui loggue "Engine started"
    Car.prototype.start = function () {
        console.log("Engine started");
    };
    return Car;
}());
// 3. Création d'une instance Car
var myCar = new Car("Toyota", "Camry", 2023);
// 4. Appel de la méthode start
myCar.start();
