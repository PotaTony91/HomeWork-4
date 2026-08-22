function sumOfDigits(number) {
    if (number >= 100 && number <= 999) {
        const hundreds = Math.floor(number / 100);
        const tens = Math.floor((number % 100) / 10);
        const units = number % 10;
        return hundreds + tens + units;
    } else {
        return null;
    }
}

module.exports = sumOfDigits;