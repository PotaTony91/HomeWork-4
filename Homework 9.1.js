const a = 3;
const b = 4;
const c = 5;

let hypo;  // самая длинная сторона
let leg1;        // первая короткая сторона
let leg2;        // вторая короткая сторона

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
    hypo = -1;
}

if (hypo !== -1 && (hypo * hypo) === (leg1 * leg1) + (leg2 * leg2)) {
    console.log('Треугольник прямоугольный!');
    console.log('Стороны: ' + a + ', ' + b + ', ' + c);
    console.log('Гипотенуза: ' + hypo);
    console.log('Катеты: ' + leg1 + ' и ' + leg2);
} else {
    console.log('Треугольник НЕ прямоугольный');
    console.log('Стороны: ' + a + ', ' + b + ', ' + c);
}