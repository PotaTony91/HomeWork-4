function pow(a, x) {
    let result = 1;
    
    for (let i = 0; i < x; i++) {
        result = result * a;
    }
    
    return result;
}
console.log(pow(5, 2));