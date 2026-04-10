const { Op } = require("sequelize");

function removeFalsyValues(obj) {
    const filteredObject = Object.keys(obj)
    .filter(key => (!!obj[key] && !(obj[key] === 'null')))
    .reduce((result, key) => {
        result[key] = obj[key];
        return result;
    }, {});
    
    return filteredObject;
}

// input object output array of filters with like operators
function transformToLikeOperator(obj) {
    const filterArray = [];
    Object.keys(obj)
    .forEach((filterItem) => {
        filterArray.push({
            [filterItem]: {
                [Op.like]: `%${obj[filterItem]}%`,
            }
        })
    })
    return filterArray;

}

module.exports = { removeFalsyValues, transformToLikeOperator }