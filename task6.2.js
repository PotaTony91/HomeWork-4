function isWord(str) {
    const trimmed = str.trim();
    if (trimmed === '') return false;
    return trimmed.split(' ').length === 1;
}

module.exports = isWord;