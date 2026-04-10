const { Op } = require('sequelize')
const model = require('../models/index')
const { valid } = require('joi')



module.exports = async function ADJUST_AMOUNT({ data, transaction }) {


    try {



        let findBreakupData = await model.lms_fee_student_link_breakup.findOne({
            where: {
                [Op.and]: [
                    { organizationId: data.organizationId },
                    { groupId: data.groupId },
                    { institutionId: data.institutionId },
                    { studentCode: data.studentCode },
                    { studentId: data.studentId },
                    { packageCode: data.packageCode },
                    { month: data.month }
                ]
            },
            raw: true,
            transaction
        })



        let balanceAmount = parseFloat(findBreakupData.amount) - parseFloat(data.total)


        let paidAmount = parseFloat(findBreakupData.paidAmount) + parseFloat(data.total)


        if (findBreakupData) {
            let updateData = await model.lms_fee_student_link_breakup.update({
                paidAmount: paidAmount,
                balanceAmount: balanceAmount,
                refFinacialYear: data.refFinacialYear,
                refTransactionNumber: data.transactionNumber,
                refTransactionId: data.transactionId,
                refFinacialYear: data.financialYear,
                paymentStatus: data.paymentStatus
            }, {
                where: {
                    [Op.and]: [
                        { organizationId: data.organizationId },
                        { groupId: data.groupId },
                        { institutionId: data.institutionId },
                        { studentCode: data.studentCode },
                        { studentId: data.studentId },
                        { packageCode: data.packageCode },
                        { month: data.month }
                    ]
                },
                raw: true,
                transaction
            })
        }

        let findStructureDetails = await model.lms_fee_student_link_detail.findAll({
            where: {
                [Op.and]: [
                    { organizationId: data.organizationId },
                    { groupId: data.groupId },
                    { institutionId: data.institutionId },
                    { studentCode: data.studentCode },
                    { studentId: data.studentId },
                    { packageCode: data.packageCode },
                    {
                        balanceAmount: {
                            [Op.ne]: 0
                        }
                    }
                ]
            },
            raw: true,
            order: [
                ["id", "ASC"]
            ],
            transaction
        })

        for (let i = 0; i < findStructureDetails.length; i++) {

    
            let paidAmount = 0
            let totalBalance = 0
            if (parseFloat(findStructureDetails[i].balanceAmount) >= parseFloat(data.total)) {


                totalBalance = parseFloat(findStructureDetails[i].balanceAmount) - parseFloat(data.total)
                paidAmount = parseFloat(findStructureDetails[i].paidAmount) + parseFloat(data.total)
                data.total = parseFloat(data.total) - parseFloat(data.total)


            }
            else if ((findStructureDetails[i].balanceAmount) < parseFloat(data.total)) {


                totalBalance = parseFloat(findStructureDetails[i].balanceAmount) - parseFloat(findStructureDetails[i].balanceAmount)
                paidAmount = parseFloat(findStructureDetails[i].paidAmount) + parseFloat(findStructureDetails[i].balanceAmount)
                data.total = parseFloat(data.total) - parseFloat(findStructureDetails[i].balanceAmount)



            } else {

            }

            let update = await model.lms_fee_student_link_detail.update({
                paidAmount: paidAmount,
                balanceAmount: totalBalance
            }, {
                where: {
                    [Op.and]: [
                        { id: findStructureDetails[i].id },
                        { studentCode: data.studentCode },
                        { studentId: data.studentId },
                        { packageCode: data.packageCode },

                    ]
                },
                transaction
            })
        }

        return true


    } catch (error) {
        // console.log(error)
    }

}