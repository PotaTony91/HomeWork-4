function averageOfOddNumbers(x) {
    if (x >= 1 && Number.isInteger(x)) {
        let sum = 0;
        let count = 0;
        
        for (let i = 1; i <= x; i++) {
            if (i % 2 !== 0) {
                sum = sum + i;
                count = count + 1;
            }
        }
        
        return sum / count;
    } else {
        return null;
    }
}

module.exports = averageOfOddNumbers;