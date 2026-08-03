const now = new Date();

const hours = now.getHours();

const minutes = now.getMinutes();

const totalMinutes = (hours * 60) + minutes;

console.log('Минут с начала дня: ' + totalMinutes);