const { parseDate, compareDates } = require('../task8.3');

describe('compareDates', () => {
    test('should return correct comparison when date1 < date2 (date1 is earlier)', () => {
        const result = compareDates('11.11.1991', '20.05.1994');
        expect(result).toEqual({
            younger: 'Пользователь 2',
            older: 'Пользователь 1',
            youngerDate: '20.05.1994',
            olderDate: '11.11.1991'
        });
    });

    test('should return correct comparison when date1 > date2 (date1 is later)', () => {
        const result = compareDates('20.05.1994', '11.11.1991');
        expect(result).toEqual({
            younger: 'Пользователь 1',
            older: 'Пользователь 2',
            youngerDate: '20.05.1994',
            olderDate: '11.11.1991'
        });
    });

    test('should return equal when dates are the same', () => {
        const result = compareDates('11.11.1991', '11.11.1991');
        expect(result).toEqual({
            equal: true,
            message: 'Оба пользователя родились в один день!'
        });
    });

    test('should return error for invalid first date', () => {
        const result = compareDates('invalid', '20.05.1994');
        expect(result).toEqual({ error: 'Неверный формат даты' });
    });

    test('should return error for invalid second date', () => {
        const result = compareDates('11.11.1991', 'invalid');
        expect(result).toEqual({ error: 'Неверный формат даты' });
    });

    test('should return error for both invalid dates', () => {
        const result = compareDates('invalid1', 'invalid2');
        expect(result).toEqual({ error: 'Неверный формат даты' });
    });
});