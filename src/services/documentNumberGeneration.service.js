'use strict';
const Model = require("../models/index");
const Sequelize = require("sequelize");
const Op = Sequelize.Op;


const generateSalesNo = async (data, transaction) => {

    const salesNo = await Model.crm_document_control.findOne({
        where: {
            [Op.and]: [
                // { financialyear: data.financialYear },
                { documentSeries: data.documentSeries },
                { formCode: data.formCode },
                { isActive: 1 }
            ]
        },
        lock: true,
        transaction
    });

    if (!salesNo) {
        let result = false;
        return result;
    }
    const salesNumber = salesNo.dataValues.currentDocNo + 1;

    const detail = await Model.crm_document_control.update({
        currentDocNo: salesNumber
    }, {
        where: {
            [Op.and]: [
                // { financialyear: data.financialYear },
                { documentSeries: data.documentSeries },
                { formCode: data.formCode },
                { isActive: 1 }
            ]
        },
        lock: true,
        transaction
    });
    return salesNumber;
}

module.exports = { generateSalesNo  };