

const { Op } = require('sequelize')
const model = require('../models/index')

module.exports = async function GENERATE_VOUCHER_NUMBER(data, transaction) {





    let find = await model.lms_acc_bookcodes.findOne({
        where: {
            [Op.and]: [
                { voucherType: data.voucherType },
                { financialYear: data.financialYear },
                { bookCode: data.bookCode }
            ]
        },
        raw: true,
        transaction
    })

    if (find) {
        let voucherNumber = find.currentVoucherNumber + 1

        let update = await model.lms_acc_bookcodes.update({
            currentVoucherNumber: voucherNumber
        }, {
            where: {
                [Op.and]: [
                    { voucherType: data.voucherType },
                    { financialYear: data.financialYear },
                    { bookCode: data.bookCode }
                ]
            },
            lock:true,
            transaction
        })








        let voucherDetails = {
            voucherNumber,
            bookType: find.bookType,
            bookCode: find.bookCode,
            voucherType: find.voucherType,
            voucherCode: find.voucherCode,
            transactionId: find.transactionId

        }


        return voucherDetails
    }

}