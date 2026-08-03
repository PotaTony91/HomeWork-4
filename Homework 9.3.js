const a = parseFloat(prompt('Введите коэффициент a:'));
const b = parseFloat(prompt('Введите коэффициент b:'));
const c = parseFloat(prompt('Введите коэффициент c:'));

const D = b * b - 4 * a * c;

console.log('Уравнение: ' + a + 'x² + ' + b + 'x + ' + c + ' = 0');
console.log('Дискриминант D = ' + D);

if (D > 0) {
    const sqrtD = Math.sqrt(D);
    const x1 = (-b + sqrtD) / (2 * a);
    const x2 = (-b - sqrtD) / (2 * a);
    console.log('Корни уравнения:');
    console.log('x₁ = ' + x1);
    console.log('x₂ = ' + x2);
} else if (D === 0) {
    const x = -b / (2 * a);
    console.log('Корень уравнения:');
    console.log('x = ' + x);
} else {
    console.log('Корней нет');
}