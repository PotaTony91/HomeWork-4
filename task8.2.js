function getMinutesSinceMidnight(hours, minutes) {
    if (typeof hours !== 'number' || typeof minutes !== 'number') {
        return null;
    }
    
    if (isNaN(hours) || isNaN(minutes)) {
        return null;
    }
    
    if (hours < 0 || hours > 23 || minutes < 0 || minutes > 59) {
        return null;
    }
    
    return hours * 60 + minutes;
}

module.exports = getMinutesSinceMidnight;