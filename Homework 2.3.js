const circle = 75
const square = 100

const radius = Math.sqrt(circle / Math.PI);

const side = Math.sqrt(square);

const diameter = 2 * radius;

if (diameter <= side) {
    console.log("Круг поместится в квадрат");
    console.log("Диаметр круга: " + diameter.toFixed(2) + ", сторона квадрата: " + side.toFixed(2));
} else {
    console.log("Круг не поместится в квадрат");
    console.log("Диаметр круга: " + diameter.toFixed(2) + ", сторона квадрата: " + side.toFixed(2));
}