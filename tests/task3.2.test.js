const multiplicationTable = require('../task3.2');

describe('Task 3.2: multiplication table', () => {
    test('should return correct table for number 7', () => {
        const result = multiplicationTable(7);
        
        // Проверяем первую строку
        expect(result).toContain('Таблица умножения на 7:');
        
        // Проверяем все строки таблицы
        const expectedLines = [
            '7x1=7',
            '7x2=14',
            '7x3=21',
            '7x4=28',
            '7x5=35',
            '7x6=42',
            '7x7=49',
            '7x8=56',
            '7x9=63'
        ];
        
        expectedLines.forEach(line => {
            expect(result).toContain(line);
        });
    });

    test('should return correct table for number 3', () => {
        const result = multiplicationTable(3);
        
        expect(result).toContain('Таблица умножения на 3:');
        expect(result).toContain('3x1=3');
        expect(result).toContain('3x5=15');
        expect(result).toContain('3x9=27');
    });

    test('should return correct table for number 1', () => {
        const result = multiplicationTable(1);
        
        expect(result).toContain('Таблица умножения на 1:');
        expect(result).toContain('1x1=1');
        expect(result).toContain('1x9=9');
    });

    test('should return correct table for number 10', () => {
        const result = multiplicationTable(10);
        
        expect(result).toContain('Таблица умножения на 10:');
        expect(result).toContain('10x1=10');
        expect(result).toContain('10x5=50');
        expect(result).toContain('10x9=90');
    });

    test('should return correct table for number 0', () => {
        const result = multiplicationTable(0);
        
        expect(result).toContain('Таблица умножения на 0:');
        expect(result).toContain('0x1=0');
        expect(result).toContain('0x9=0');
    });
});