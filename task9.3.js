function solveQuadratic(a, b, c) {
    if (typeof a !== 'number' || typeof b !== 'number' || typeof c !== 'number') {
        return { error: 'Все коэффициенты должны быть числами!' };
    }
    
    if (isNaN(a) || isNaN(b) || isNaN(c)) {
        return { error: 'Все коэффициенты должны быть числами!' };
    }
    
    if (a === 0) {
        return { error: 'Коэффициент a не может быть равен нулю!' };
    }
    
    const D = b * b - 4 * a * c;
    
    if (D > 0) {
        const sqrtD = Math.sqrt(D);
        const x1 = (-b + sqrtD) / (2 * a);
        const x2 = (-b - sqrtD) / (2 * a);
        return {
            equation: `${a}x² + ${b}x + ${c} = 0`,
            discriminant: D,
            roots: [x1, x2],
            rootCount: 2
        };
    } else if (D === 0) {
        const x = -b / (2 * a);
        return {
            equation: `${a}x² + ${b}x + ${c} = 0`,
            discriminant: D,
            roots: [x],
            rootCount: 1
        };
    } else {
        return {
            equation: `${a}x² + ${b}x + ${c} = 0`,
            discriminant: D,
            roots: [],
            rootCount: 0
        };
    }
}

module.exports = solveQuadratic;