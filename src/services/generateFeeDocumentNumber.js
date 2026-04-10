const { Op } = require('sequelize')
const model = require('../models/index')


module.exports = async function GENERATE_FEE_TRANSACTION_NUMBER(data,transaction) {

    let findIf = await model.lms_collection_documentcontrol.findOne({
        Where: {
            [Op.and]: [
                { financialYear: data.financialYear },
                { transactionCode: data.transactionCode },
                { transactionCategory: data.transactionCategory },
                { transactionSeries: data.transactionSeries },
                { transcationMode: data.transcationMode },
                { formCode: data.transcationMode }
            ]
        },
        lock:true,
        raw: true,
        transaction
    })

    if (findIf) {

        

        let transactionNumber = findIf.currentTransactionNumber + 1

        if (isNaN(transactionNumber)) {
            throw new Error('transactionNumber is not a number to update in hmsbillingdocumentcontrol')
        }


        let update = await model.lms_collection_documentcontrol.update({
            currentTransactionNumber: transactionNumber
        }, {
            where: {
                [Op.and]: [
                    { financialYear: data.financialYear },
                    { transactionCode: data.transactionCode },
                    { transactionCategory: data.transactionCategory },
                    { transactionSeries: data.transactionSeries },
                    { transcationMode: data.transcationMode },
                    { formCode: data.formCode }
                ]
            },
            lock:true,
            transaction
        })

    

        let transactionData = {
            transactionNumber: transactionNumber,
            transactionId: findIf.transactionId
        };


        return transactionData
    } else {

        throw new Error('something went wrong , contact Admin!')
    }

}


