let X = prompt ("Введите число X");

X = Number(X);

if (X >= 1 && Number.isInteger(X)) {
    let sum = 0;
    let conunt = 0;
    
    for (let i = 1; i <= X; i++) {
         if (i % 2 !== 0) {
         sum = sum + i;
         count = count + 1;
    }
}

let average = sum / conunt;

console.log("Среднее арифметическое: " + average);
} else {
    console.log("Ошибка: нужно ввести целое положительное число!");
}