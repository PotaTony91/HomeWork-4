function calculateCircle(radius) {
    if (radius === undefined || radius === null || radius === '') {
        return { error: 'Вы не ввели радиус!' };
    }
    
    const r = Number(radius);
    
    if (isNaN(r) || !isFinite(r) || r <= 0) {
        return { error: 'Радиус должен быть положительным числом!' };
    }
    
    const circumference = 2 * Math.PI * r;
    const area = Math.PI * r * r;
    
    return {
        circumference: circumference,
        area: area
    };
}

module.exports = calculateCircle;