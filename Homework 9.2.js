const R = prompt('Введите радиус круга:');

if (R === null || R === '') {
    console.log('Вы не ввели радиус!');
} else {
    const radius = parseFloat(R);
    
    if (isNaN(radius) || radius <= 0) {
        console.log('Ошибка: радиус должен быть положительным числом!');
    } else {
        
        const circumference = 2 * Math.PI * radius;
        
        const area = Math.PI * radius * radius;
        
        console.log('Длина окружности: ' + circumference);
        console.log('Площадь круга: ' + area);
        
    }
}