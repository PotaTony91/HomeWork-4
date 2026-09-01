function compareNumbers(a, b) {
    if (a > b) {
        return "Больше число: " + a;
    } else if (b > a) {
        return "Больше число: " + b;
    } else {
        return "Числа равны";
    }
}

module.exports = compareNumbers;