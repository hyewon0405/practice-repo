const pc = require('picocolors');
const isNumber = require('is-number');

function add(a, b) {
    if (!isNumber(a) || !isNumber(b)) {
        throw new TypeError('Numbers are required');
    }
    return Number(a) + Number(b);
}

function subtract(a, b) {
    return a - b;
}

module.exports = { add, subtract };

if (require.main === module) {
    console.log(pc.green('Practice Calculator'));
    console.log('2 + 3 = ' + add(2, 3));
    console.log('5 - 2 = ' + subtract(5, 2));
}
