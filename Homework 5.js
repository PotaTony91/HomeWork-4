//Задание 1

let a = [5, 12, 7, 3, 20, 8, 15, 4, 10, 6];

let sum = 0;

for (let i = 0; i < a.length; i++) {
    sum = sum + a[i];
    }

    console.log("Сумма всех элементов массива:", sum);

//Задание 2

let b = [];

for (let i = 0; i < a.length; i++) {
    b.push(a[i] * 2);
    console.log("a[" + i + "] = " + a[i] + ", b[" + i + "] = " + b[i]);
}

//Задание 3

let max = a[0];
for (let i = 1; i < a.length; i++) {
    if (a[i] > max) {
        max = a[i];
    }
}

let min = a[0];
for (let i = 1; i < a.length; i++) {
    if (a[i] < min) {
        min = a[i];
    }
}

console.log("Наибольший элемент массива:", max);
console.log("Наименьший элемент массива:", min);