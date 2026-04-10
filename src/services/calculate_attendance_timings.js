

// we required data formates 'YYYY-MM-DD HH:ms'

// shiftTiming => dayWiseNoOfPunch => are interrelated if array of shift then dayWiseNoOfPunch count > 1    ***


const moment = require('moment')
const model = require('../models/index')
const sequelize = require('../models/index').Sequelize
const { Op } = require('sequelize')
const { setConcurrency } = require('image-size')
const { QueryTypes } = require("sequelize")

// *** TABLE DETAILS
//const DataPunchingTable = 'AttendanceLogs'
const DataPunchingTable = 'DeviceLogs_4_2024'
//const PunchFetchByColumnName = "EmployeeId"
const PunchFetchByColumnName = "UserId"
// *** 

/*  ** HOW TO CALL SERVICES

        const personData = [{           // list of person DATA as array OF object 
            empCode: "DVT499",
            personBioCode: 2556,
            ListOfPunches: findAttendance,
            shiftTiming: [
                {
                    startTime: '09:30',    // Hourse 24 hr
                    subject: "M",
                    endTime: '11:00'       // Hourse 24 hr
                },
                {
                    startTime: '11:30',    // Hourse 24 hr
                    subject: "M",
                    endTime: '12:30'       // Hourse 24 hr
                },
                {
                    startTime: '14:00',    // Hourse 24 hr
                    subject: "M",
                    endTime: '15:30'       // Hourse 24 hr
                },
                {
                    startTime: '16:00',    // Hourse 24 hr
                    subject: "M",
                    endTime: '17:30'       // Hourse 24 hr
                },
                {
                    startTime: '19:00',    // Hourse 24 hr
                    subject: "M",
                    endTime: '20:30'       // Hourse 24 hr
                },
            ],
        }]

        const result = await Calculate_Date_Wise_Multiple_Punch_timing(personData, {
            FromDate: '2023-12-19',     //  From DATE as period to calculate the punch deatials
            ToDate: '2023-12-25',       //  TO DATE as period to calculate the punch deatials
            dayWiseNoOfPunch: 5         //  In a Day Punch counts
        }) 

*/



const punchMarkingList = {
    present: 'P',
    absent: 'A',
    lateIn: "L/P",
    earlyOut: "P/OUT",
    noShiftPunch: "invalid Punch"
}

// calculates based on daywise pultiple punches and sigle punches also
exports.Calculate_Date_Wise_Multiple_Punch_timing = async (PersonData = [
    {
        empCode,
        employeeId,
        Name,
        personBioCode,
        ListOfPunches: [],
        shiftTiming: [{
            startTime,      // Hourse 24 hr
            endTime         // Hourse 24 hr
        }],
    }],
    {
        dayWiseNoOfPunch = 1,
        FromDate,       // starting and ending of the date.
        ToDate,         // starting and ending of the date.
        includeSunday = 0,          // count as perent Days if 1 or count as weekoff.
        includeSaturday = 1,        // count as perent Days if 1 or count as weekoff.
    }) => {

    if (!FromDate || !ToDate) {
        throw new Error(`Please send PayPeriod as from-date and to-date!! - provided 'FD-${FromDate}', 'TD-${ToDate}'`)
    }
    if (!PersonData.length) {
        throw new Error(`Please send List of Person details!!`)
    }

    const date_time_format = 'YYYY-MM-DD HH:mm:ss'
    const date_format = 'YYYY-MM-DD'

    const fromDate = moment(FromDate).format('YYYY-MM-DD')
    const toDate = moment(ToDate).format('YYYY-MM-DD')

    const personResult = []     // result which will be returned. 

    for (let i = 0; i < PersonData.length; i++) {
        const item = PersonData[i]
        const perPersonResult = {
            view: [],
            viewWiseDate: [],
            punchNotFound: []
        }

        let punchDetailsOfPerson = await model[DataPunchingTable].findAll({
            // logging:console.log,
            where: {
                [Op.and]: [
                    { [PunchFetchByColumnName]: item.personBioCode },
                    { isActive: 1 },
                    { isDeleted: 0 }
                ]
            },
            attributes: [
                'attendanceLogId', 'attendanceDate', `${PunchFetchByColumnName}`,
                'inTime', 'inDeviceId', 'outTime', 'outDeviceId', 'duration'
            ],
            raw: true,
            order: [['id', 'ASC']]
        })

        // console.log("DWa", punchDetailsOfPerson);

        if (!punchDetailsOfPerson) {
            perPersonResult.punchNotFound.push(item.empCode)
            continue
        }

        const timeFormat = "HH:mm"

        if (dayWiseNoOfPunch > 1) {       // if no of day-punch more than 1
            punchDetailsOfPerson = punchDetailsOfPerson.reduce((res, acc) => {
                let date = moment(acc.attendanceDate).format('YYYY-MM-DD')

                if (!res[date]) {
                    res[date] = []
                    res[date].push(acc)
                } else {
                    res[date].push(acc)
                }

                return res
            }, {})

            for (let dayIndex = moment(fromDate); dayIndex <= moment(toDate); dayIndex = dayIndex.add(1, 'day')) {  // looping period from-date to to-date.
                let viewWiseDate = {}

                let dayEncountered = false

                let punchCount = 1
                viewWiseDate[dayIndex.format(date_format)] = []

                for (const key in punchDetailsOfPerson) {       // looping punch

                    const punchDate = moment(key)

                    if (moment(punchDate).isSame(dayIndex)) {

                        dayEncountered = true

                        // 1 days process starts
                        for (let NoOfPunch = 0; NoOfPunch < dayWiseNoOfPunch; NoOfPunch++) {

                            const punchWiseData = punchDetailsOfPerson[key][NoOfPunch]      // punch wise sigle row

                            // Shift wise timings
                            const currentShift = item.shiftTiming[NoOfPunch]
                            currentShift.startTime = moment(moment(currentShift.startTime, timeFormat).format(timeFormat), timeFormat)
                            currentShift.endTime = moment(moment(currentShift.endTime, timeFormat).format(timeFormat), timeFormat)

                            // punch timings.
                            if (punchWiseData) {
                                punchWiseData.inTime = moment(moment(punchWiseData.inTime, timeFormat).format(timeFormat), timeFormat)
                                punchWiseData.outTime = moment(moment(punchWiseData.outTime, timeFormat).format(timeFormat), timeFormat)
                            }


                            // * conditios
                            const ifShiftAndPunch = !!(item.shiftTiming[NoOfPunch] && punchWiseData);
                            const ifShiftNotPunch = !!(!punchWiseData && item.shiftTiming[NoOfPunch]);
                            const ifPunchNotShift = !!(punchWiseData && !item.shiftTiming[NoOfPunch]);

                            // const isOnTimeInOut = (punchWiseData.inTime.diff(currentShift.startTime, 'minutes') <= 0) && (punchWiseData.outTime.diff(currentShift.endTime, 'minutes') >= 0)

                            // const isInLate = (punchWiseData.inTime.diff(currentShift.startTime, 'minutes') > 0)

                            // const isEarlyOut = (punchWiseData.inTime.diff(currentShift.startTime, 'minutes') < 0)

                            const punchBetweenShift = punchWiseData ? (currentShift.startTime.diff(punchWiseData.inTime) >= 0 && punchWiseData.outTime.diff(currentShift.endTime) <= 0) : false

                            // *** condition list end ***

                            if (ifShiftAndPunch) {        // if shift timings are there for punch count.
                                if (punchBetweenShift) {
                                    viewWiseDate[key].push({
                                        status: punchMarkingList.present,
                                        inTime: punchWiseData.inTime.format(timeFormat),
                                        subject: currentShift.subject,
                                        subjectTiming: currentShift.startTime.format(timeFormat)
                                    })

                                }
                            } else if (ifShiftNotPunch) {

                                // shifNot found for the punch ?? code
                                if (!punchBetweenShift) {
                                    viewWiseDate[key].push({
                                        status: punchMarkingList.absent,
                                        // inTime: "NA",
                                        subject: item.shiftTiming[NoOfPunch].subject,
                                        subjectTiming: moment(item.shiftTiming[NoOfPunch].startTime, timeFormat).format(timeFormat)

                                    })
                                } else {
                                    viewWiseDate[key].push({
                                        status: punchMarkingList.present,
                                        inTime: punchWiseData.inTime.format(timeFormat),
                                        subject: currentShift.subject,
                                        subjectTiming: currentShift.startTime.format(timeFormat)
                                    })
                                }

                            } else if (ifPunchNotShift) {
                                // shifNot found for the punch ?? code
                                viewWiseDate[key].push({
                                    status: punchMarkingList.noShiftPunch,
                                    inTime: punchWiseData.inTime,
                                    subject: "NA",
                                })

                            }

                        }
                        break;
                    } else if ((Object.keys(punchDetailsOfPerson).length == punchCount) && !dayEncountered) {
                        // IF LAST AND NOT PUNCHED ABSENT

                        for (let NoOfPunch = 0; NoOfPunch < dayWiseNoOfPunch; NoOfPunch++) {
                            const currentShift = item.shiftTiming[NoOfPunch]

                            viewWiseDate[dayIndex.format(date_format)].push({
                                status: punchMarkingList.absent,
                                // inTime: "NA",
                                subject: currentShift.subject,
                                subjectTiming: currentShift.startTime
                            })
                        }
                    }
                    punchCount++
                }

                perPersonResult.viewWiseDate = { ...perPersonResult.viewWiseDate, ...viewWiseDate }

            }

            delete perPersonResult.view
            // pushing per person to all person result
            personResult[i] = perPersonResult

        }
        else {
            for (let dayIndex = moment(fromDate); dayIndex <= moment(toDate); dayIndex = dayIndex.add(1, 'day')) {  // looping period from-date to to-date.
                let dayEncountered = false

                for (let punchIndex = 0; punchIndex < punchDetailsOfPerson.length; punchIndex++) {

                    // Matching the puch-date with month-date
                    const punchDate = moment(punchDetailsOfPerson[punchIndex].attendanceDate).format('YYYY-MM-DD')

                    const punchWiseData = punchDetailsOfPerson[punchIndex] // single punch row

                    if (moment(punchDate).isSame(dayIndex)) {

                        dayEncountered = true

                        // 1 days process starts
                        if (item.shiftTiming[0]) {        // if shift timings are there for punch count.

                            const currentShift = item.shiftTiming[0]
                            currentShift.startTime = moment(moment(currentShift.startTime, timeFormat).format(timeFormat), timeFormat)
                            currentShift.endTime = moment(moment(currentShift.endTime, timeFormat).format(timeFormat), timeFormat)

                            // punch timings.
                            punchWiseData.inTime = moment(moment(punchWiseData.inTime, timeFormat).format(timeFormat), timeFormat)
                            punchWiseData.outTime = moment(moment(punchWiseData.outTime, timeFormat).format(timeFormat), timeFormat)

                            // *** condition list

                            const isOnTimeInOut = (punchWiseData.inTime.diff(currentShift.startTime, 'minutes') <= 0) && (punchWiseData.outTime.diff(currentShift.endTime, 'minutes') >= 0)

                            const isInLate = (punchWiseData.inTime.diff(currentShift.startTime, 'minutes') > 0)

                            const isEarlyOut = (punchWiseData.inTime.diff(currentShift.startTime, 'minutes') < 0)

                            // *** condition list end *** 
                            //     punchWiseData.inTime.diff(currentShift.startTime, 'minutes'));

                            if (isOnTimeInOut) {
                                perPersonResult.view.push(punchMarkingList.present)
                            } else if (isInLate) {
                                perPersonResult.view.push(punchMarkingList.lateIn)
                            } else if (isEarlyOut) {
                                perPersonResult.view.push(punchMarkingList.earlyOut)
                            }
                            // last
                            // else if()

                        } else {
                            // shifNot found for the punch ?? code
                            perPersonResult.view.push(punchMarkingList.noShiftPunch)
                        }

                        break
                    } else if (!dayEncountered && punchDetailsOfPerson.length == (punchIndex + 1)) {
                        perPersonResult.view.push(punchMarkingList.absent)
                    }
                }

                // date insertion based on view

                perPersonResult.viewWiseDate.push(dayIndex.format('YYYY-MM-DD'))
                perPersonResult.empCode = item.empCode
            }

            // pushing per person to all person result
            personResult[i] = perPersonResult
        }
    }
    return personResult
}

// calculates based on day-wise multiple punches in a day for LMS

exports.Calculate_Day_Wise_Multiple_Punch_timing = async (PersonData,
    {
        FromDate,       // starting and ending of the date.
        ToDate,         // starting and ending of the date.
        includeSunday = 0,          // count as perent Days if 1 or count as weekoff.
        includeSaturday = 1,        // count as perent Days if 1 or count as weekoff.
    }) => {

    if (!FromDate || !ToDate) {
        throw new Error(`Please send PayPeriod as from-date and to-date!! - provided 'FD-${FromDate}', 'TD-${ToDate}'`)
    }
    if (!PersonData.length) {
        throw new Error(`Please send List of Person details!! data - ${PersonData}`)
    }

    const date_time_format = 'YYYY-MM-DD HH:mm:ss'
    const date_format = 'YYYY-MM-DD'
    const timeFormat = "HH:mm"

    const fromDate = moment(FromDate).format('YYYY-MM-DD')
    const toDate = moment(ToDate).format('YYYY-MM-DD')

    const personResult = []     // result which will be returned. 

    for (let i = 0; i < PersonData.length; i++) {
        const item = PersonData[i]
        const perPersonResult = {
            studentId: item.studentId,
            Name: item.Name,
            timetableCode: item.timetableCode,
            viewWiseDate: [],
        }

        let punchDetailsOfPerson = await model[DataPunchingTable].findAll({
            // logging:console.log,
            where: {
                [Op.and]: [
                    { [PunchFetchByColumnName]: item.personBioCode },
                    { isActive: 1 },
                    { isDeleted: 0 }
                ]
            },
            attributes: [
                'attendanceLogId', 'attendanceDate', `${PunchFetchByColumnName}`,
                'inTime', 'inDeviceId', 'outTime', 'outDeviceId', 'duration', 'PunchRecords'
            ],
            raw: true,
            order: [['id', 'ASC']]
        })



        if (!punchDetailsOfPerson) {
            perPersonResult.punchNotFound.push(item.empCode)
            continue
        }

        punchDetailsOfPerson = punchDetailsOfPerson.reduce((res, acc) => {
            let date = moment(acc.attendanceDate).format('YYYY-MM-DD')

            if (!res[date]) {
                res[date] = []
                res[date].push(acc)
            } else {
                res[date].push(acc)
            }

            return res
        }, {})

        for (let dayIndex = moment(fromDate); dayIndex <= moment(toDate); dayIndex = dayIndex.add(1, 'day')) {  // looping period from-date to to-date.

            const Current_Day = dayIndex.format('ddd')

            const TimeTableForDay = await model.lms_timetable_detail.findAll({
                where: {
                    [Op.and]: [
                        { timetableCode: item.timetableCode },
                        { day: Current_Day },
                        { isActive: 1 },
                        { isDeleted: 0 }
                    ]
                },
                include: [
                    {
                        model: model.lms_application_codes,
                        as: "getSubjectDesc",
                        attributes: []
                    }
                ],
                raw: true,
                attributes: ['day', 'subjectCode', 'tutorCode', 'serialNumber', 'period', 'fromTime', 'toTime',
                    [sequelize.col('getSubjectDesc.applicationCodeDesc'), 'subjectDesc']
                ]
            })

            item.shiftTiming = TimeTableForDay

            const dayWiseNoOfPunch = item.shiftTiming.length
            let viewWiseDate = {}

            let dayEncountered = false

            let punchCount = 1

            viewWiseDate[dayIndex.format(date_format)] = []

            for (const key in punchDetailsOfPerson) {       // looping punch

                const punchDate = moment(key)

                if (moment(punchDate).isSame(dayIndex)) {

                    dayEncountered = true

                    // 1 days process starts
                    for (let NoOfPunch = 0; NoOfPunch < dayWiseNoOfPunch; NoOfPunch++) {

                        // Shift wise timings
                        const currentShift = item.shiftTiming[NoOfPunch]
                        currentShift.fromTime = moment(moment(currentShift.fromTime, timeFormat).format(timeFormat), timeFormat)
                        currentShift.toTime = moment(moment(currentShift.toTime, timeFormat).format(timeFormat), timeFormat)

                        const punchWiseData = punchDetailsOfPerson[key]         // single day punch list [].

                        // single day if punch list found.
                        if (punchWiseData.length) {

                            // Loop Punch to match the shift time and punch time
                            for (let OP = 0; OP < punchWiseData.length; OP++) {
                                // punch timings.
                                const one_punch = punchWiseData[OP]

                                const inTime = moment(moment(one_punch.inTime, timeFormat).format(timeFormat), timeFormat)
                                const outTime = moment(moment(one_punch.outTime, timeFormat).format(timeFormat), timeFormat)

                                // condition if punch timings between the shifts.
                                const punchBetweenShift = (currentShift.fromTime.diff(inTime, "minutes") <= 0 && inTime.diff(currentShift.toTime, "minutes") <= 0);
                                // if punch is between the shift time
                                if (punchBetweenShift) {
                                    viewWiseDate[key].push({
                                        status: punchMarkingList.present,
                                        inTime: inTime.format(timeFormat),
                                        subjectCode: currentShift.subjectCode,
                                        subject: currentShift.subjectDesc,
                                        subjectTiming: currentShift.fromTime.format(timeFormat)
                                    })
                                    break;
                                } else
                                    // if last punch and not matched with the shift time.
                                    if (punchWiseData.length == (OP + 1)) {
                                        viewWiseDate[key].push({
                                            status: punchMarkingList.absent,
                                            subjectCode: currentShift.subjectCode,
                                            subject: currentShift.subjectDesc,
                                            subjectTiming: currentShift.fromTime.format(timeFormat)
                                        })
                                    }

                            }
                            // loop punch end.

                        } else {
                            // single day list punch not found = absent.
                            viewWiseDate[key].push({
                                status: punchMarkingList.absent,
                                subjectCode: currentShift.subjectCode,
                                subject: currentShift.subjectDesc,
                                subjectTiming: currentShift.fromTime.format(timeFormat)
                            })
                        }
                    }

                    // breaking the punch array loop 
                    break;
                } else if ((Object.keys(punchDetailsOfPerson).length == punchCount) && !dayEncountered) {
                    // IF LAST AND NOT PUNCHED = ABSENT

                    for (let NoOfPunch = 0; NoOfPunch < dayWiseNoOfPunch; NoOfPunch++) {

                        const currentShift = item.shiftTiming[NoOfPunch]

                        viewWiseDate[dayIndex.format(date_format)].push({
                            status: punchMarkingList.absent,
                            subjectCode: currentShift.subjectCode,
                            subject: currentShift.subjectDesc,
                            subjectTiming: currentShift.fromTime
                        })
                    }
                }
                punchCount++
            }

            perPersonResult.viewWiseDate = { ...perPersonResult.viewWiseDate, ...viewWiseDate }

        }

        // pushing per person to all person result
        personResult[i] = perPersonResult

    }
    return personResult
}

exports.Calculate_Day_Wise_Multiple_Punch_timing2 = async (PersonData,
    {
        FromDate,       // starting and ending of the date.
        ToDate,         // starting and ending of the date.
        includeSunday = 0,          // count as perent Days if 1 or count as weekoff.
        includeSaturday = 1,        // count as perent Days if 1 or count as weekoff.
    }) => {

    if (!FromDate || !ToDate) {
        throw new Error(`Please send PayPeriod as from-date and to-date!! - provided 'FD-${FromDate}', 'TD-${ToDate}'`)
    }
    if (!PersonData.length) {
        throw new Error(`Please send List of Person details!! data - ${PersonData}`)
    }

    //  console.log(PersonData.length)
    const date_time_format = 'YYYY-MM-DD HH:mm:ss'
    const date_format = 'YYYY-MM-DD'
    const timeFormat = "HH:mm"

    let fromDate = moment(FromDate).format('YYYY-MM-DD')
    let toDate = moment(ToDate).format('YYYY-MM-DD')

    let StartDate = moment(FromDate).format('YYYY-MM-DD')
    let EndDate = moment(ToDate).format('YYYY-MM-DD')

    const personResult = []     // result which will be returned. 
    const item = PersonData[0]

    const perPersonResult = {
        studentId: item.studentId,
        Name: item.Name,
        timetableCode: item.timetableCode,
        viewWiseDate: [],
    }

    let AttendanceStartDate = fromDate
    let AttendanceEndDate = toDate

    fromDate = (AttendanceStartDate && AttendanceEndDate) ? moment(AttendanceStartDate).format('YYYY-MM-DD') : fromDate
    toDate = (AttendanceStartDate && AttendanceEndDate) ? moment(AttendanceEndDate).add('day', 1).format('YYYY-MM-DD') : toDate

    fromDate = fromDate ? sequelize.where(
        sequelize.col('AttendanceLogs.AttendanceDate'),
        '>=',
        fromDate
    ) : undefined
    toDate = toDate ?
        sequelize.where(
            sequelize.col('AttendanceLogs.AttendanceDate'),
            '<=',
            toDate
        ) : undefined

    let punchDetailsOfPerson = await model[DataPunchingTable].findAll({
        where: {
            [Op.and]: [
                { [PunchFetchByColumnName]: item.personBioCode },
                { isActive: 1 },
                { isDeleted: 0 },
                fromDate,
                toDate
            ]
        },
        attributes: [
            'attendanceLogId', 'attendanceDate', `${PunchFetchByColumnName}`,
            'inTime', 'inDeviceId', 'outTime', 'outDeviceId', 'duration', 'PunchRecords'
        ],
        raw: true,
        order: [['id', 'ASC']]
    })

    // Initialize an empty object

    for (let dayIndex = moment(StartDate); dayIndex <= moment(EndDate); dayIndex = dayIndex.add(1, 'day')) {  // looping period from-date to to-date.
        let ListOfPunches = [];
        const Current_Day = dayIndex.format('ddd')
        const TODAY = dayIndex.format(date_format)

        const TimeTableForDay = await model.lms_timetable_detail.findAll({
            where: {
                [Op.and]: [
                    { timetableCode: item.timetableCode },
                    { day: Current_Day },
                    { isActive: 1 },
                    { isDeleted: 0 },
                    {
                        period: {
                            [Op.ne]: "B"
                        }
                    }
                ]
            },
            include: [
                {
                    model: model.lms_application_codes,
                    as: "getSubjectDesc",
                    attributes: []
                }
            ],
            raw: true,
            attributes: ['day', 'subjectCode', 'tutorCode', 'serialNumber', 'period', 'fromTime', 'toTime',
                [sequelize.col('getSubjectDesc.applicationCodeDesc'), 'subjectDesc']
            ],
            order: [
                ["id", "ASC"]
            ]
        })

        item.shiftTiming = TimeTableForDay
        const dayWiseNoOfPunch = item.shiftTiming.length

        let viewWiseDate = {}
        let dayEncountered = false
        let punchCount = 1

        viewWiseDate[dayIndex.format(date_format)] = []

        for (const key of punchDetailsOfPerson) {       // looping punch
            const punchDate = moment(key.attendanceDate)

            if (TODAY == punchDate.format(date_format)) {
                let punchRecords = key.PunchRecords
                const parts = punchRecords.split(',');

                // Iterate over the parts and assign key-value pairs to the object
                parts.forEach(part => {
                    const time = part.split(':').slice(0, 2).join(':'); // Split each part by comma and take only the first part
                    ListOfPunches.push(time);
                });
            } else {
                ListOfPunches = []
            }

            // console.log(ListOfPunches, "ListOfPunches")
            // console.log("qwfqf", ListOfPunches, punchDetailsOfPerson, TODAY == punchDate.format(date_format));

            if (moment(punchDate.format(date_format)).isSame(dayIndex.format(date_format))) {

                dayEncountered = true

                // 1 days process starts
                for (let NoOfPunch = 0; NoOfPunch < item.shiftTiming.length; NoOfPunch++) {

                    // Shift wise timings
                    const currentShift = item.shiftTiming[NoOfPunch]

                    currentShift.fromTime = moment(moment(currentShift.fromTime, timeFormat).format(timeFormat), timeFormat)
                    currentShift.toTime = moment(moment(currentShift.toTime, timeFormat).format(timeFormat), timeFormat)

                    // single day if punch list found.
                    if (ListOfPunches.length) {

                        // Loop Punch to match the shift time and punch time
                        for (let OP = 0; OP < ListOfPunches.length; OP++) {
                            // punch timings.
                            const one_punch = ListOfPunches[OP]

                            const inTime = moment(moment(one_punch, timeFormat).format(timeFormat), timeFormat)
                            // const outTime = moment(moment(one_punch.outTime, timeFormat).format(timeFormat), timeFormat)

                            // condition if punch timings between the shifts.
                            const punchBetweenShift = (currentShift.fromTime.diff(inTime, "minutes") <= 0 && inTime.diff(currentShift.toTime, "minutes") <= 0);
                            // if punch is between the shift time

                            if (punchBetweenShift) {

                                viewWiseDate[TODAY].push({
                                    status: punchMarkingList.present,
                                    inTime: inTime.format(timeFormat),
                                    subjectCode: currentShift.subjectCode,
                                    subject: currentShift.subjectDesc,
                                    subjectTiming: currentShift.fromTime.format(timeFormat)
                                })
                                break;
                            } else

                                // if last punch and not matched with the shift time.
                                if (ListOfPunches.length == (OP + 1)) {
                                    viewWiseDate[TODAY].push({
                                        status: punchMarkingList.absent,
                                        subjectCode: currentShift.subjectCode,
                                        subject: currentShift.subjectDesc,
                                        subjectTiming: currentShift.fromTime.format(timeFormat)
                                    })
                                }

                        }
                        // loop punch end.

                    } else {

                        // single day list punch not found = absent.
                        viewWiseDate[TODAY].push({
                            status: punchMarkingList.absent,
                            subjectCode: currentShift.subjectCode,
                            subject: currentShift.subjectDesc,
                            subjectTiming: currentShift.fromTime.format(timeFormat)
                        })
                    }
                }

                // breaking the punch array loop 
                break;
            } else if ((ListOfPunches.length == punchCount) && !dayEncountered) {
                // IF LAST AND NOT PUNCHED = ABSENT
                for (let NoOfPunch = 0; NoOfPunch < dayWiseNoOfPunch; NoOfPunch++) {

                    const currentShift = item.shiftTiming[NoOfPunch]

                    viewWiseDate[dayIndex.format(date_format)].push({
                        status: punchMarkingList.absent,
                        subjectCode: currentShift.subjectCode,
                        subject: currentShift.subjectDesc,
                        subjectTiming: currentShift.fromTime
                    })
                }
            }
            punchCount++
        }

        perPersonResult.viewWiseDate = { ...perPersonResult.viewWiseDate, ...viewWiseDate }

    }

    // pushing per person to all person result
    personResult[0] = perPersonResult

    //   }
    return personResult
}


exports.Calculate_Day_Wise_Multiple_Punch_timing3 = async (PersonData,
    {
        FromDate,       // starting and ending of the date.
        ToDate,
        month,         // starting and ending of the date.
        includeSunday = 0,          // count as perent Days if 1 or count as weekoff.
        includeSaturday = 1,        // count as perent Days if 1 or count as weekoff.
    }) => {

    if (!FromDate || !ToDate) {
        throw new Error(`Please send PayPeriod as from-date and to-date!! - provided 'FD-${FromDate}', 'TD-${ToDate}'`)
    }
    if (!PersonData.length) {
        throw new Error(`Please send List of Person details!! data - ${PersonData}`)
    }

    const date_time_format = 'YYYY-MM-DD HH:mm:ss'
    const date_format = 'YYYY-MM-DD'
    const timeFormat = "HH:mm"

    const fromDate = moment(FromDate).format('YYYY-MM-DD')
    const toDate = moment(ToDate).format('YYYY-MM-DD')

    const personResult = []     // result which will be returned. 
    //const item = PersonData[0]   // result which will be returned. 

    // for (let i = 0; i < PersonData.length; i++) {
    const item = PersonData[0]
    const perPersonResult = {
        studentId: item.studentId,
        Name: item.Name,
        timetableCode: item.timetableCode,
        viewWiseDate: [],
    }

    let tableName=`DeviceLogs_${month}`

    let list=`SELECT UserId,LogDate FROM ${tableName} where UserId='${item.studentId}' and CAST(LogDate as Date) BETWEEN '${fromDate}' and '${toDate}' order by DeviceLogId ASC`

    const punchDetailsOfPerson = await model.sequelize.query(
        list,
        {
            //replacements: { p_userId : p_userId },
            type: QueryTypes.SELECT,
            logging:console.log
        }
    )

    // console.log(list,"list")
// 
    // let punchDetailsOfPerson = await model[DataPunchingTable].findAll({
    //     // logging:console.log,
    //     where: {
    //         [Op.and]: [
    //             { [PunchFetchByColumnName]: item.studentId },
    //             // { isActive: 1 },
    //             // { isDeleted: 0 }
    //         ]
    //     },
    //     attributes: [
    //         `${PunchFetchByColumnName}`, 'LogDate'

    //     ],
    //     raw: true,
    //     // order: [['id', 'ASC']]
    // })


    //  console.log(punchDetailsOfPerson)


    // if (!punchDetailsOfPerson) {
    //     perPersonResult.punchNotFound.push(item.studentId)
    //     continue
    // }

    // punchDetailsOfPerson = punchDetailsOfPerson.reduce((res, acc) => {
    //     let date = moment(acc.logDate).format('YYYY-MM-DD')

    //     if (!res[date]) {
    //         res[date] = []
    //         res[date].push(acc)
    //     } else {
    //         res[date].push(acc)
    //     }

    //     return res
    // }, {})

    for (let dayIndex = moment(fromDate); dayIndex <= moment(toDate); dayIndex = dayIndex.add(1, 'day')) {  // looping period from-date to to-date.

        // console.log(dayIndex,"dayIndex")
        const Current_Day = dayIndex.format('ddd')
        const TODAY = dayIndex.format(date_format)
        const TimeTableForDay = await model.lms_timetable_detail.findAll({
            where: {
                [Op.and]: [
                    { timetableCode: item.timetableCode },
                    { day: Current_Day },
                    { isActive: 1 },
                    { isDeleted: 0 },
                    {
                        period: {
                            [Op.ne]: "B"
                        }
                    }
                ]
            },
            include: [
                {
                    model: model.lms_application_codes,
                    as: "getSubjectDesc",
                    attributes: []
                }
            ],
            raw: true,
            attributes: ['day', 'subjectCode', 'tutorCode', 'serialNumber', 'period', 'fromTime', 'toTime',
                [sequelize.col('getSubjectDesc.applicationCodeDesc'), 'subjectDesc']
            ]
        })

        item.shiftTiming = TimeTableForDay

        const dayWiseNoOfPunch = item.shiftTiming.length
        let viewWiseDate = {}

        let dayEncountered = false

        let punchCount = 1

        let ListOfPunches=[]

        viewWiseDate[dayIndex.format(date_format)] = []

        // console.log(punchDetailsOfPerson.length,"punchDetailsOfPerson")


        for(let i=0;i<punchDetailsOfPerson.length;i++){
            const timestamp = punchDetailsOfPerson[i].LogDate;
            const time = new Date(timestamp).toLocaleTimeString([], { hour12: false });
            ListOfPunches.push(time);
           
        }

       // for(let i=0;i<punchDetailsOfPerson.length;i++){
       for (const key of punchDetailsOfPerson) {       // looping punch


            const punchDate = moment(key.LogDate).format('YYYY-MM-DD')


            // const timestamp = key.LogDate;
            // const time = new Date(timestamp).toLocaleTimeString([], { hour12: false });
            // ListOfPunches.push(time);

            let date = moment(dayIndex).format('YYYY-MM-DD')


      
            if (moment(punchDate).isSame(date)) {

                // console.log("are you here")
                dayEncountered = true

                // 1 days process starts
                for (let NoOfPunch = 0; NoOfPunch < dayWiseNoOfPunch; NoOfPunch++) {

                    // Shift wise timings
                    const currentShift = item.shiftTiming[NoOfPunch]
                    currentShift.fromTime = moment(moment(currentShift.fromTime, timeFormat).format(timeFormat), timeFormat)
                    currentShift.toTime = moment(moment(currentShift.toTime, timeFormat).format(timeFormat), timeFormat)

                    // console.log(punchDetailsOfPerson[key])
                    // const punchWiseData = punchDetailsOfPerson[key]         // single day punch list [].

                    // console.log(punchWiseData, "punchWiseData")
                    // single day if punch list found.
                    if (ListOfPunches.length) {

                        // Loop Punch to match the shift time and punch time
                        for (let OP = 0; OP < ListOfPunches.length; OP++) {
                            // punch timings.
                            const one_punch = ListOfPunches[OP]

                            const inTime = moment(moment(one_punch, timeFormat).format(timeFormat), timeFormat)
                            // const outTime = moment(moment(one_punch.outTime, timeFormat).format(timeFormat), timeFormat)

                            // condition if punch timings between the shifts.
                            const punchBetweenShift = (currentShift.fromTime.diff(inTime, "minutes") <= 0 && inTime.diff(currentShift.toTime, "minutes") <= 0);
                            // if punch is between the shift time


                            if (punchBetweenShift) {

                                viewWiseDate[TODAY].push({
                                    status: punchMarkingList.present,
                                    inTime: inTime.format(timeFormat),
                                    subjectCode: currentShift.subjectCode,
                                    subject: currentShift.subjectDesc,
                                    subjectTiming: currentShift.fromTime.format(timeFormat)
                                })
                                break;
                            } else

                                // if last punch and not matched with the shift time.
                                if (ListOfPunches.length == (OP + 1)) {
                                    viewWiseDate[TODAY].push({
                                        status: punchMarkingList.absent,
                                        subjectCode: currentShift.subjectCode,
                                        subject: currentShift.subjectDesc,
                                        subjectTiming: currentShift.fromTime.format(timeFormat)
                                    })
                                }

                        }
                        // loop punch end.

                    } else {

                        // single day list punch not found = absent.
                        viewWiseDate[TODAY].push({
                            status: punchMarkingList.absent,
                            subjectCode: currentShift.subjectCode,
                            subject: currentShift.subjectDesc,
                            subjectTiming: currentShift.fromTime.format(timeFormat)
                        })
                    }
                }

                // breaking the punch array loop 
                break;
            } else if ((ListOfPunches.length == punchCount) && !dayEncountered) {
                // IF LAST AND NOT PUNCHED = ABSENT
                for (let NoOfPunch = 0; NoOfPunch < dayWiseNoOfPunch; NoOfPunch++) {

                    const currentShift = item.shiftTiming[NoOfPunch]

                    viewWiseDate[dayIndex.format(date_format)].push({
                        status: punchMarkingList.absent,
                        subjectCode: currentShift.subjectCode,
                        subject: currentShift.subjectDesc,
                        subjectTiming: currentShift.fromTime
                    })
                }
            }
            punchCount++
        }

        perPersonResult.viewWiseDate = { ...perPersonResult.viewWiseDate, ...viewWiseDate }

       

    }

    // pushing per person to all person result
    personResult[0] = perPersonResult

    // }
    return personResult
}



// fetch Leave details
const ToatalLeavesByDates = async (organizationId, groupId, businessId, employeeCode, leavePeriod) => {

    let leaveDetails = await model.hrmleaveapplication.findAll({
        where: {
            [Op.and]: [
                { organizationId },
                { groupId },
                { businessId },
                { isApproved: 1 },
                { employeeCode },
                leavePeriod,
                { isActive: 1 },
                { isDeleted: 0 }
            ]
        },
        attributes: ['employeeCode', 'leaveType', 'fromDate', 'toDate', 'appliedDays',
            'reason', 'isApproved', 'sessionOne', 'sessionTwo'],
        raw: true
    })

    let leaveObj = {}
    let Date_format = 'YYYY-MM-DD'

    for (let i = 0; i < leaveDetails.length; i++) {
        let el = leaveDetails[i]

        let halfDay = .5
        const s2 = 'LVS002'
        const s1 = 'LVS002'

        el.fromDate = moment(el.fromDate, Date_format)
        el.toDate = moment(el.toDate, Date_format)

        const NoLeaveDays = moment(el.toDate).diff(el.fromDate, "days") + 1;

        for (let D = el.fromDate; D <= el.toDate; D = moment(D).add(1, "days")) {

            let key = moment(D, Date_format).format("MMDD")

            if (moment(D).diff(el.toDate) == 0) {     // if from data is to date
                if (el.sessionOne == s2 && el.sessionTwo == s2) {
                    leaveObj[key] = {
                        leaveDays: NoLeaveDays > 1 ? 1 : halfDay,    // ifleave day more than 1 then leave session loginc should apply
                        leaveCode: el.leaveType,
                        halfDay: NoLeaveDays > 1 ? false : true,
                        firstHalf: false
                    }
                } else if (el.sessionOne == s1 && el.sessionTwo == s2) {
                    leaveObj[key] = {
                        leaveDays: 1,
                        leaveCode: el.leaveType,
                        halfDay: false,
                    }
                } else if (el.sessionOne == s1 && el.sessionTwo == s1) {
                    leaveObj[key] = {
                        leaveDays: NoLeaveDays > 1 ? 1 : halfDay,
                        leaveCode: el.leaveType,
                        halfDay: true,
                        firstHalf: true
                    }
                }
            } else {
                if (moment(D).diff(el.fromDate) == 0) {  // if current day is from date
                    if (el.sessionOne == s2) {  // 1st day session 2 
                        leaveObj[key] = {
                            leaveDays: halfDay,
                            leaveCode: el.leaveType,
                            halfDay: true,
                            firstHalf: false
                        }
                    } else if (el.sessionOne == s1 && el.sessionTwo == s2) { // 1st days session 1 & 2
                        leaveObj[key] = {
                            leaveDays: 1,
                            leaveCode: el.leaveType,
                            halfDay: false,
                        }
                    }
                } else {  // if current day is not from date
                    if (el.sessionOne == s2 && el.sessionTwo == s2) {
                        leaveObj[key] = {
                            leaveDays: 1,
                            leaveCode: el.leaveType,
                            halfDay: false,
                        }
                    } else if (el.sessionOne == s1 && el.sessionTwo == s2) {
                        leaveObj[key] = {
                            leaveDays: 1,
                            leaveCode: el.leaveType,
                            halfDay: false,
                        }
                    } else if (el.sessionOne == s1 && el.sessionTwo == s1) {
                        leaveObj[key] = {
                            leaveDays: 1,
                            leaveCode: el.leaveType,
                            halfDay: true,
                            firstHalf: true
                        }
                    }
                }
            }
        }

    }
    return leaveObj
}

// leave end


/* get dates and number of sundays */

function sundaysInMonth(m, y) {
    var days = new Date(y, m, 0).getDate();
    var sundays = [8 - (new Date(m + '/01/' + y).getDay())];
    for (var i = sundays[0] + 7; i <= days; i += 7) {
        sundays.push(i);
    }
    return sundays;
}

/* get dates and number of saturday */

function saturdayInMonth(m, y) {
    var days = new Date(y, m, 0).getDate();
    var saturday = [7 - (new Date(m + '/01/' + y).getDay())];
    for (var i = saturday[0] + 7; i < days; i += 7) {
        saturday.push(i);
    }
    return saturday;
}