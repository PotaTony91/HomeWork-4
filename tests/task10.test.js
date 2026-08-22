const { checkDate, checkEmail, checkPhone } = require('../task10');

describe('Task 10: regular expressions', () => {
    describe('checkDate', () => {
        test('should return true for valid date format', () => {
            expect(checkDate('25.12.2024')).toBe(true);
            expect(checkDate('01.01.2000')).toBe(true);
            expect(checkDate('31.12.1999')).toBe(true);
            expect(checkDate('15.08.2024')).toBe(true);
        });

        test('should return false for invalid date format', () => {
            expect(checkDate('25-12-2024')).toBe(false);
            expect(checkDate('25/12/2024')).toBe(false);
            expect(checkDate('25.12.24')).toBe(false);
            expect(checkDate('25.12.20245')).toBe(false);
            expect(checkDate('5.12.2024')).toBe(false);
            expect(checkDate('25.5.2024')).toBe(false);
            expect(checkDate('')).toBe(false);
            expect(checkDate('abc')).toBe(false);
            expect(checkDate('25.12.2024 ')).toBe(false);
        });
    });

    describe('checkEmail', () => {
        test('should return true for valid email addresses', () => {
            expect(checkEmail('user@example.com')).toBe(true);
            expect(checkEmail('user.name@example.com')).toBe(true);
            expect(checkEmail('user_name@example.com')).toBe(true);
            expect(checkEmail('user-name@example.com')).toBe(true);
            expect(checkEmail('user123@example.com')).toBe(true);
            expect(checkEmail('user@example.co')).toBe(true);
            expect(checkEmail('user@example.site')).toBe(true);
        });

        test('should return false for invalid email addresses', () => {
            expect(checkEmail('user@example')).toBe(false);
            expect(checkEmail('user@.com')).toBe(false);
            expect(checkEmail('user@example.c')).toBe(false);
            expect(checkEmail('user.example.com')).toBe(false);
            expect(checkEmail('user@example@com')).toBe(false);
            expect(checkEmail('user name@example.com')).toBe(false);
            expect(checkEmail('')).toBe(false);
            expect(checkEmail('user@')).toBe(false);
            expect(checkEmail('@example.com')).toBe(false);
        });
    });

    describe('checkPhone', () => {
        test('should return true for valid phone numbers', () => {
            expect(checkPhone('+7 123 456 78 90')).toBe(true);
            expect(checkPhone('+71234567890')).toBe(true);
            expect(checkPhone('+7 123 456-78-90')).toBe(true);
            expect(checkPhone('+7(123)4567890')).toBe(true);
            expect(checkPhone('+7 (123) 456-78-90')).toBe(true);
            expect(checkPhone('8 123 456 78 90')).toBe(true);
            expect(checkPhone('81234567890')).toBe(true);
            expect(checkPhone('8 123 456-78-90')).toBe(true);
            expect(checkPhone('8(123)4567890')).toBe(true);
            expect(checkPhone('8 (123) 456-78-90')).toBe(true);
        });

        test('should return false for invalid phone numbers', () => {
            expect(checkPhone('+7 123 456 78 9')).toBe(false);
            expect(checkPhone('+7 123 45 67 89')).toBe(false);
            expect(checkPhone('123 456 78 90')).toBe(false);
            expect(checkPhone('+7 123 456-78-901')).toBe(false);
            expect(checkPhone('')).toBe(false);
            expect(checkPhone('+7 123 abc 78 90')).toBe(false);
            expect(checkPhone('+7 123 456 78 90 ')).toBe(false);
        });
    });
});