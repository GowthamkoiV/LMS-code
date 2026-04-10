'use strict';
module.exports = (count = 0, digit = 0) => {

    const lengthCount = count.toString().length;
    const countOfZero = digit - lengthCount;
    let noOfZero = "";

    if (countOfZero > 0) {
        for (let i = 0; i < countOfZero; i++) {
            noOfZero += "0"
        }
    }

    return noOfZero;
}