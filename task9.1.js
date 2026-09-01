function isRightTriangle(a, b, c) {
    if (a <= 0 || b <= 0 || c <= 0) {
        return {
            isRight: false,
            hypo: null,
            leg1: null,
            leg2: null
        };
    }
    
    let hypo, leg1, leg2;
    
    if (a > b && a > c) {
        hypo = a;
        leg1 = b;
        leg2 = c;
    } else if (b > a && b > c) {
        hypo = b;
        leg1 = a;
        leg2 = c;
    } else if (c > a && c > b) {
        hypo = c;
        leg1 = a;
        leg2 = b;
    } else {
       
        return {
            isRight: false,
            hypo: null,
            leg1: null,
            leg2: null
        };
    }
    
    const isRight = (hypo * hypo) === (leg1 * leg1) + (leg2 * leg2);
    
    return {
        isRight,
        hypo,
        leg1,
        leg2
    };
}

module.exports = isRightTriangle;