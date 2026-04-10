const model = require('../models/index');
const Sequelize = require("sequelize")
const Op = Sequelize.Op;
const { sequelize } = require('../models/index');
const { getRemoteAddres } = require('../services/utilsServices')
const { sequelizeTransaction } = require('../services/sequelizeTransaction.service');


//Organization Table
exports.createOrganizationTable = async (req, res, next) => {
    const transaction = await sequelizeTransaction()
    try {
        let terminalId;
        await getRemoteAddres(req).then(function (res) {
            terminalId = res
        });

        const { organisationName, organisationShortName, organisationDescription, userId, formCode, id } = req.body

        if (!id) {

            let create = await model.lms_organisation_table.create({
                organisationDescription,
                organisationShortName,
                organisationName,
                formCode,
                userId,
                terminalId
            }, transaction)

            await transaction.commit()
            return res.status(200).json({
                error: false,
                message: "Organization added!"
            })


        } else {

            let create = await model.lms_organisation_table.update({
                organisationDescription,
                organisationShortName,
                organisationName,
                formCode,
                userId,
                terminalId
            }, {
                where: {
                    [Op.and]: [
                        { id }
                    ]
                },
                transaction
            })

        }

        await transaction.commit()
        return res.status(200).json({
            error: false,
            message: "Organization added!"
        })

    } catch (error) {
        await transaction.rollback()
        next(error)
    }
}


exports.listOfOrganizations = async (req, res, next) => {
    try {

        let list = await model.lms_organisation_table.findAll({})

        return res.status(200).json({
            error: false,
            result: list,
            message: "Organizations list"
        })

    } catch (error) {
        next(error)
    }
}

//Group table

exports.createGroup = async (req, res, next) => {

    const transaction = await sequelizeTransaction()
    try {

        let terminalId;
        await getRemoteAddres(req).then(function (res) {
            terminalId = res
        });

        let { organizationId, groupName, groupDescription, groupShortName, userId, formCode, id } = req.body

        if (!id) {
            let create = await model.lms_group_table.create({
                organizationId,
                groupName,
                groupDescription,
                groupShortName,
                formCode,
                userId,
                terminalId
            }, transaction)

            await transaction.commit()
            return res.status(200).json({
                error: false,
                message: "Group added!",
                result:create
            })
        } else {

            let update = await model.lms_group_table.update({
                groupName,
                groupDescription,
                groupShortName,
                formCode,
                userId,
                terminalId
            }, {
                where: {
                    [Op.and]: [
                        { id }
                    ]
                },
                transaction
            })

        }

        await transaction.commit()
        return res.status(200).json({
            error: false,
            message: "Group added!"
        })


    } catch (error) {
        await transaction.rollback()
        next(error)
    }
}

exports.listOfGroups = async (req, res, next) => {
    try {

        const{organizationId}=req.body

        let list = await model.lms_group_table.findAll({
            where:{
                organizationId
            }
        })

        return res.status(200).json({
            error: false,
            result: list,
            message: "Groups list"
        })


    } catch (error) {
        next(error)
    }
}

//Institution table

