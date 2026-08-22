const isWord = require('../task6.2');

describe('Task 6.2: check if string is a single word', () => {
    test('should return true for a single word', () => {
        expect(isWord("Кот")).toBe(true);
        expect(isWord("Hello")).toBe(true);
        expect(isWord("JavaScript")).toBe(true);
    });

    test('should return true for a single word with spaces around', () => {
        expect(isWord("   Кот   ")).toBe(true);
        expect(isWord("  Hello  ")).toBe(true);
        expect(isWord("\tJavaScript\n")).toBe(true);
    });

    test('should return false for a phrase with multiple words', () => {
        expect(isWord("Собака улыбака")).toBe(false);
        expect(isWord("Hello World")).toBe(false);
        expect(isWord("JavaScript is fun")).toBe(false);
    });

    test('should return false for empty string or only spaces', () => {
        expect(isWord("")).toBe(false);
        expect(isWord("   ")).toBe(false);
        expect(isWord("\t\n")).toBe(false);
    });

    test('should return true for a single word with punctuation', () => {
        expect(isWord("Кот!")).toBe(true);
        expect(isWord("Hello?")).toBe(true);
        expect(isWord("JavaScript...")).toBe(true);
    });
});