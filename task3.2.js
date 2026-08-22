function multiplicationTable(number) {
    const lines = [];
    lines.push("Таблица умножения на " + number + ":");
    for (let i = 1; i <= 9; i++) {
        const result = number * i;
        lines.push(number + "x" + i + "=" + result);
    }
    return lines.join('\n');
}

module.exports = multiplicationTable;