function isWord(str) {

    let trimmed = str.trim();
    
    let words = trimmed.split(' ');
    
    if (words.length === 1) {
        return true;
    } else {
        return false;
    }
}

console.log(isWord("   Кот   "));
console.log(isWord("Собака улыбака"));