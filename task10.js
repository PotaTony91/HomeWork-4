function checkDate(str) {
    const regex = /^\d{2}\.\d{2}\.\d{4}$/;
    return regex.test(str);
}

function checkEmail(str) {
    const regex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;
    return regex.test(str);
}

function checkPhone(str) {
    const regex = /^(\+7|8)\s*\(?\d{3}\)?\s*\d{3}[- ]?\d{2}[- ]?\d{2}$/;
    return regex.test(str);
}

module.exports = { checkDate, checkEmail, checkPhone };