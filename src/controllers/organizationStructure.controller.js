const model = require('../models/index');
const Sequelize = require("sequelize")
const Op = Sequelize.Op;
const { sequelize } = require('../models/index');
const { sequelizeTransaction } = require('../services/sequelizeTransaction.service');
const { organizationStructure, academicMaster, academicMasterUpdate } = require('../validation/organizationStructure.validaion');
const { validateAsync } = require('@hapi/joi/lib/base');
const { getRemoteAddres } = require('../services/utilsServices')


exports.createOrganizationStructure = async (req, res, next) => {

    const transaction = await sequelizeTransaction()
    try {

        let terminalId;
        await getRemoteAddres(req).then(function (res) {
            terminalId = res
        });

        const validate = await organizationStructure.validateAsync(req.body)



        if (!validate.id) {



            let findOrganization = await model.lms_organisation_table.findOne({
                where: {
                    organisationName: validate.organisationName
                },
                raw: true,
                transaction
            })

            if (!findOrganization) {

                const inputString = validate.organisationName;
                const firstFourLetters = inputString.slice(0, 4);
                const uppercasedFirstFourLetters = firstFourLetters.toUpperCase();
                findOrganization = await model.lms_organisation_table.create({
                    organisationName: validate.organisationName,
                    userId: validate.userId,
                    terminalId: terminalId,
                    formCode: validate.formCode,
                    organisationShortName: uppercasedFirstFourLetters
                }, { transaction })

                validate.organizationid = findOrganization.id

            }

            validate.organizationid = findOrganization.id



            let findGroup = await model.lms_group_table.findOne({
                where: {
                    groupName: validate.groupName
                },

                raw: true,
                transaction,
            })


            if (!findGroup) {

                const inputString = validate.groupName;
                const firstFourLetters = inputString.slice(0, 4);
                const uppercasedFirstFourLetters = firstFourLetters.toUpperCase();
                findGroup = await model.lms_group_table.create({
                    organizationId: findOrganization.id,
                    groupName: validate.groupName,
                    formCode: validate.formCode,
                    userId: validate.userId,
                    groupShortName: uppercasedFirstFourLetters,
                    terminalId
                }, { transaction })

            }

            if (validate.organizationId == 0) {
                validate.organizationId = findOrganization.id
            }
            if (validate.groupId == 0) {
                validate.groupId = findGroup.id
            }


            let create = await model.lms_institution_table.create({
                ...validate, terminalId,
            }, transaction)

            await transaction.commit()
            return res.status(200).json({
                error: false,
                message: "Organization structure created!",
                result: create
            })
        } else {
            let update = await model.lms_institution_table.update({
                ...validate, terminalId
            }, {
                where: {
                    [Op.and]: [
                        { organizationId: validate.organizationId },
                        { groupId: validate.groupId },
                        // { institutionId: validate.institutionId },
                        { id: validate.id }
                    ]
                },
            }, transaction)

            await transaction.commit()
            return res.status(200).json({
                error: false,
                result: update,
                message: "Organization structure updated!"
            })
        }



    } catch (error) {
        await transaction.rollback()
        next(error)
    }
}

exports.listOrganizationStructure = async (req, res, next) => {
    try {

        let  { organizationId, groupId,institutionName,institutionCode,institutionHead,webSite,mobile,email,columns } = req.body

        let searchObject = {};
        columns?.forEach((columnItem) => {
            if (columnItem?.searchable && columnItem?.search?.value) {
                Object.assign(searchObject, { [columnItem?.data]: columnItem?.search?.value });
            }
        })

        institutionName = searchObject?.institutionName ? searchObject?.institutionName : institutionName;
        institutionCode = searchObject?.institutionCode ? searchObject?.institutionCode : institutionCode;
        email = searchObject?.email ? searchObject?.email : email;
        institutionHead = searchObject?.institutionHead ? searchObject?.institutionHead : institutionHead;
        mobile = searchObject?.mobile ? searchObject?.mobile : mobile;
        webSite = searchObject?.webSite ? searchObject?.webSite : webSite;



        institutionName = institutionName ? sequelize.where(sequelize.col('institutionName'), 'LIKE', `%${institutionName}%`) : undefined;
        institutionCode = institutionCode ? sequelize.where(sequelize.col('institutionCode'), 'LIKE', `%${institutionCode}%`) : undefined;
        email = email ? sequelize.where(sequelize.col('email'), 'LIKE', `%${email}%`) : undefined;
        institutionHead = institutionHead ? sequelize.where(sequelize.col('institutionHead'), 'LIKE', `%${institutionHead}%`) : undefined;
        mobile = mobile ? sequelize.where(sequelize.col('mobile'), 'LIKE', `%${mobile}%`) : undefined;
        webSite = webSite ? sequelize.where(sequelize.col('webSite'), 'LIKE', `%${webSite}%`) : undefined;


        let list = await model.lms_institution_table.findAll({
            where: {
                [Op.and]: [
                    { organizationId },
                    //   { institutionId },
                    { groupId },
                    mobile,
                    institutionHead,
                    webSite,
                    email,
                    institutionCode,
                    institutionName
                ]
            },
            order:[
                ["id","DESC"]
            ]
        })

        return res.status(200).json({
            error: false,
            result: list
        })

    } catch (error) {
        next(error)
    }
}

exports.detailsById = async (req, res, next) => {
    const transaction = await sequelizeTransaction()
    try {

        let { organizationId, groupId, id } = req.body

        let list = await model.lms_institution_table.findOne({
            where: {
                [Op.and]: [
                    { organizationId },
                    { groupId },
                    { id },
                    { isActive: 1 }
                ]
            },
            include: [
                {
                    model: model.lms_organisation_table,
                    as: "getOrganization",
                    attributes: [],
                    required: false,
                },
                {
                    model: model.lms_group_table,
                    as: "getGroupName",
                    attributes: [],
                    required: false,
                },
                {
                    model: model.lms_location_master,
                    as: 'getState',
                    required: false,
                    attributes: []
                },
                {
                    model: model.lms_location_master,
                    as: 'getDistrict',
                    attributes: [],
                    required: false,
                },
                {
                    model: model.lms_location_master,
                    as: 'getThaluk',
                    attributes: [],
                    required: false,
                },
                {
                    model: model.lms_location_master,
                    as: 'getCountry',
                    attributes: [],
                    required: false,
                },
                {
                    model:model.lms_postoffice_details,
                    as:"postOfficeDetails",
                    attributes:[]
                }
            ],
            attributes: {
                include: [
                    [sequelize.col("getOrganization.organisationName"), "organisationName"],
                    [sequelize.col("getGroupName.groupName"), "groupName"],
                    [sequelize.col('getThaluk.applicationCodeDesc'), 'thalukName'],
                    [sequelize.col('getDistrict.applicationCodeDesc'), 'districtName'],
                    [sequelize.col('getState.applicationCodeDesc'), 'stateName'],
                    [sequelize.col('getCountry.applicationCodeDesc'), 'countryName'],
                    [sequelize.col('postOfficeDetails.postOffice'), 'postOfficeValue']
                ]
            },
            raw: true,
            transaction,
        })
        await transaction.commit();
        return res.status(200).json({
            error: false,
            result: list
        })

    } catch (error) {
        transaction.rollback()
        next(error)
    }
}



//Acadamic year master


exports.createAcademicYear = async (req, res, next) => {
    const transaction = await sequelizeTransaction()
    try {

        let terminalId;
        await getRemoteAddres(req).then(function (res) {
            terminalId = res
        });


        let validate = await academicMaster.validateAsync(req.body)

        if (!validate.id) {

            for (let i = 0; i < validate.children.length; i++) {
                let create = await model.lms_academic_master.create({
                    ...validate, terminalId,
                    ...validate.children[i]
                }, { transaction })
            }

            await transaction.commit()
            return res.status(200).json({
                error: false,
                message: "Academic year created successfully..!"
            })
        }

    } catch (error) {
        await transaction.rollback()
        next(error)
    }
}


exports.updateAcademicMaster = async (req, res, next) => {
    const transaction=await sequelizeTransaction()
    try {

        let validate = await academicMasterUpdate.validateAsync(req.body)

        let update = await model.lms_academic_master.update({
            fromYear: validate.fromYear,
            toYear: validate.toYear,
            fromMonth: validate.fromMonth,
            toMonth: validate.toMonth
        }, {
            where: {
                [Op.and]: [
                    { organizationId: validate.organizationId },
                    { groupId: validate.groupId },
                    { institutionId: validate.institutionId },
                    { id: validate.id }
                ]
            },transaction
        })

        await transaction.commit()
        return res.status(200).json({
            error: false,
            message: "Academic year updated successfully..!"
        })

    } catch (error) {
        await transaction.rollback()
        next(error)
    }
}


const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
];
const getMonthNumber = (monthName) => {
    return monthNames.indexOf(monthName) + 1;
};

exports.listOfAcademicYear = async (req, res, next) => {
    try {
        let { organizationId, groupId, institutionId, fromYear, toYear, columns } = req.body;

        let searchObject = {};
        columns?.forEach((columnItem) => {
            if (columnItem?.searchable && columnItem?.search?.value) {
                Object.assign(searchObject, { [columnItem?.data]: columnItem?.search?.value });
            }
        });

        fromYear = searchObject?.fromYear ? searchObject?.fromYear : fromYear;
        toYear = searchObject?.toYear ? searchObject?.toYear : toYear;

        let fromMonth;
        let toMonth;

        const fromMonthFilter = searchObject?.fromMonthName;
        const toMonthFilter = searchObject?.toMonthName;

        let conditions = [
            { organizationId },
            { groupId },
            { institutionId },
            fromYear ? sequelize.where(sequelize.col('fromYear'), 'LIKE', `%${fromYear}%`) : undefined,
            toYear ? sequelize.where(sequelize.col('toYear'), 'LIKE', `%${toYear}%`) : undefined
        ];

        if (fromMonthFilter !== undefined) {
            fromMonth = getMonthNumber(fromMonthFilter);
            conditions.push({
                fromMonth
            });
        }

        if (toMonthFilter !== undefined) {
            toMonth = getMonthNumber(toMonthFilter);
            conditions.push({
                toMonth
            });
        }

        if (searchObject?.slNo) {
            conditions.push({
                slNo: searchObject.slNo
            });
        }

        if (searchObject?.fromMonthName) {
            conditions.push({
                fromMonth: getMonthNumber(searchObject.fromMonthName)
            });
        }

        if (searchObject?.toMonthName) {
            conditions.push({
                toMonth: getMonthNumber(searchObject.toMonthName)
            });
        }

        let list = await model.lms_academic_master.findAll({
            where: {
                [Op.and]: conditions.filter(Boolean) 
            },
            order: [['id', 'DESC']],
        });

        list = list.map(item => {
            const fromMonthName = monthNames[item.fromMonth - 1];
            const toMonthName = monthNames[item.toMonth - 1];


            const academicYear = `${item.fromYear}-${item.toYear}`;

            return {
                ...item.toJSON(),
                fromMonthName,
                toMonthName,
                academicYear
            };
        });

        return res.status(200).json({
            error: false,
            result: list
        });

    } catch (error) {
        next(error);
    }
};


exports.listbyIdOfAcademicYear = async (req, res, next) => {
    try {

        const { organizationId, groupId, institutionId, id } = req.body

        let list = await model.lms_academic_master.findOne({
            where: {
                [Op.and]: [
                    { organizationId },
                    { groupId },
                    { institutionId },
                    { id }
                ]
            }
        })

        return res.status(200).json({
            error: false,
            result: list
        })

    } catch (error) {
        next(error)
    }
}