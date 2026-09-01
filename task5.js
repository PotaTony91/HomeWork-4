// Задание 1: сумма элементов массива
function sumArray(arr) {
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
        sum = sum + arr[i];
    }
    return sum;
}

// Задание 2: удвоение элементов массива
function doubleArray(arr) {
    const result = [];
    for (let i = 0; i < arr.length; i++) {
        result.push(arr[i] * 2);
    }
    return result;
}

// Задание 3: максимум и минимум массива
function findMinMax(arr) {
    if (arr.length === 0) {
        return { min: null, max: null };
    }
    
    let max = arr[0];
    let min = arr[0];
    
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
        if (arr[i] < min) {
            min = arr[i];
        }
    }
    
    return { min, max };
}

module.exports = { sumArray, doubleArray, findMinMax };