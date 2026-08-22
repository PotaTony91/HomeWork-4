function pow(a, x) {
    if (x === 0) return 1;
    if (x < 0) return 1 / pow(a, -x);
    
    let result = 1;
    for (let i = 0; i < x; i++) {
        result = result * a;
    }
    return result;
}

module.exports = pow;