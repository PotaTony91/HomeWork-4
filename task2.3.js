function circleFitsInSquare(circleArea, squareArea) {
    const radius = Math.sqrt(circleArea / Math.PI);
    const diameter = 2 * radius;
    const side = Math.sqrt(squareArea);
    
    return {
        fits: diameter <= side,
        diameter: parseFloat(diameter.toFixed(2)),
        side: parseFloat(side.toFixed(2))
    };
}

module.exports = circleFitsInSquare;