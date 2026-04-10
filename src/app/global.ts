// let APIURL = "http://10.10.63.78:8111/";
let APIURL = "http://127.0.0.1:5111/"

import { ApplicationModule } from '@angular/core';
import { environment } from './../environments/environment';
import { rmSync } from 'fs';
if (environment.production || environment.qa) {
    APIURL = environment.apiURL;
}

let baseURL = "lms-qa";
baseURL = environment.baseURL ? environment.baseURL : "lms-qa";

export const videoPath = "LMS-CONTENT"

export const exportURL = APIURL
export const OriginGlobal = window.location.origin + baseURL;
export const ApplicationName = "Vyko Health Systems";
export const serverStatusURL = {
    isOnline: APIURL + 'server-status'
}

// System Codes APIs

export const SystemCodes = {
    createSystemCode: APIURL + "systemCode-Create",
    updateSystemCode: APIURL + "systemCode-update",
    listSystemCode: APIURL + "systemCode-List",
    detailSystemCode: APIURL + "systemCode-Detail",
    deleteSystemCode: APIURL + "systemCode-Delete",
    checkSystemCode: APIURL + "check-application-code",
    getbyidsystemCode: APIURL + "systemCode-listbyCodeId",
    getsystemCodeId: APIURL + "systemCode-listbySystemCodeId",
    SystemCodesstatus: APIURL + "systemCode-Delete",
    applicationCodevalidation: APIURL + "check-existing-ApplicationCode"
}

// Department Master APIs

export const DepartmentMaster = {
    createDepart: APIURL + "create-department",
    listDepart: APIURL + "list-department",
    getDepartment: APIURL + "department-list-byId",
    updatedepart: APIURL + "update-department",
    checkExistingDepartmentCode: APIURL + "check-exist-deptShortName"
}

// Course Master APIs

export const CourseMaster = {
    createCourse: APIURL + "create-department-course",
    listCourse: APIURL + "course-list",
    getCourseDetails: APIURL + "listbyId-course",
    updateCourse: APIURL + "update-course",
}

// Academic year APIs

export const AcademicYearMaster = {
    createAcademicYear: APIURL + "create-academic-master",
    listAcademicYear: APIURL + "list-academicYear",
    getAcademicDetails: APIURL + "listbyId-academicYear",
    updateAcademicYear: APIURL + "update-academicYear",

}
export const login = {
    submitLogin: APIURL + "user-login",
    otpLogin: APIURL + "otp-login",
    validateOtp: APIURL + "validate-otp",
    resetPassword: APIURL + "reset-password",
    forgotPassword: APIURL + "forgot-password",
}

//Institution API list

export const InstitutionStructure = {
    createInstitutionStructure: APIURL + "create-organizationStructure",
    getPincodeDetails: APIURL + "PinCode-Details-ById",
    listOffAllOrganization: APIURL + "list-organizations",
    listOfAllGroup: APIURL + "list-groups",
    createBranch: APIURL + "create-Lms-Branch-Table",
    listOfAllBranch: APIURL + "list-Of-Branch-Table",
    listOfAllInstitution: APIURL + "list-organizationStructure",
    getInstitutionDetailsById: APIURL + "list-byId-organizationStructure",
    createStatutory: APIURL + "create-Lms-Branch-Statutory",
    listStatutory: APIURL + "list-Of-Branch-Statutory",
    updateStatutory: APIURL + "update-Branch-Statutory",
    getStatutory: APIURL + "get-Branch-Statutory",
    getBrachById: APIURL + "get-Branch-Table",
    updateBrachById: APIURL + "update-Branch-Table",
}

// Syllabus Master APIs

export const SyllabusMaster = {
    createFolder: APIURL + "create-syllabus",
    createSyllabus: APIURL + "upload-document-details",
    createSyllabus_new: APIURL + "upload-document-details_new",
    listSyllabus: APIURL + "syllabus-list",
    getSyllabusDetails: APIURL + "syllabus-listbyId",
    syllabusDetail: APIURL + "syllabus-detail-api",
    syllabusSubjectDetail: APIURL + "syllabus-subject-detail-api",
    courseDetails: APIURL + "course-details-api",
    subjectDetails: APIURL + "syllabus-subject-detail-api",
    getContent: APIURL + "read-file",
    inactivateUploadedFile: APIURL + "unload-videoFile",
    getvideo: APIURL + "decrypt-content",
    contentEncryptData: APIURL + "upload-file",
    contentEncryptData_new: APIURL + "upload-file-new",
    contentEncryptData_ppt: APIURL + "upload-file-ppt",
    sendEmailToStudents: APIURL + "send-pdf-file",
    chapterDetails_with_encrypt: APIURL + "chaptersList_with_encrypt",
    chapterDetails: APIURL + "chapters-list",
    subTopicDetails: APIURL + "get-subtopics",
    onlyChapterDetails: APIURL + "chapters-list-new",
    decreptVideoContent: APIURL + "decrypt-content-new",
    studentCountDetails: APIURL + "students-list-details",
    downloadMCqExcel: APIURL + "mcq-columns",
    uploadMCQFile: APIURL + "MCQ-bulk-upload",
    InActiveAllMCQs: APIURL + "inActive-MCQ",
    inActiveParMCQ: APIURL + "inActive-perticular-MCQ",
    fetchTopicwiseMCQs: APIURL + "fetch-topic-wise-MCQ",
    downloadchapterExcel: APIURL + "subtopics-columns",
    fetchSubtopicDetails: APIURL + "view-subtopics",
    createSubTopics: APIURL + "create-subtopics",
    removeSubTopics: APIURL + "remove-subtopic",
    getVideoStream: APIURL + "video",
    getImageView: APIURL + "image",
    getGeneralRepo: APIURL + "general-repo-details",
    getVideo: APIURL + 'video',
    getPdf: APIURL + 'get-pdf',
    getImage: APIURL + 'image',
}

// Employee Master APIs

export const EmployeeMaster = {
    checkExistingDoc: APIURL + "check-exist-document",
    feePackageUnlink: APIURL + "unlink-feeStructure",
    activateInactivateUser: APIURL + "inActive/active-employee",
    getLocationName: APIURL + "hr/get-business-basedon-groupid",
    getById: APIURL + "list-by-id-employeemaster",
    createEmployee: APIURL + "create-lms-employeemaster",
    createEmpPersonaldetails: APIURL + "create-lms-employeepersonaldetails",
    createhmsempfamilydetails: APIURL + "create-lms-empfamilydetails",
    createhmsempeducation: APIURL + "create-lms-empeducation",
    createhmsepjobdetails: APIURL + "create-lms-epjobdetails",
    createhmsempsuspensionDetails: APIURL + "create-lms-empsuspensionDetails",
    createDoc: APIURL + "uploadDocs",
    createAuthorDetails: APIURL + "create-Auth",
    createCourseDetails: APIURL + "create-course-detail",
    updateEmployeeGen: APIURL + "update-lms-employeemaster",
    updateEmployeePersonal: APIURL + "update-lms-employeepersonaldetails",
    updateEmployeeSuspension: APIURL + "update-lms-empsuspensionDetail",
    updateEmployeeFamily: APIURL + "update-lms-empfamilydetails",
    updateEmployeeEducation: APIURL + "update-lms-empeducation",
    updateEmployeeJob: APIURL + "update-lms-epjobdetails",
    updateAuthorDetails: APIURL + "update-Auth",
    updateCourseDetails: APIURL + "update-course-detail",
    listDoc: APIURL + "list-upload-docs",
    DeleteDocs: APIURL + "deactive-upload-docs",
    verifyDoc: APIURL + "send-otp-to-verify-document",
    submitDocOTP: APIURL + "verify-otp-for-document",
    verifyEmail: APIURL + "hr/verify-user-send-otp",
    verifyOtp: APIURL + "hr/verify-otp",
    checkUserName: APIURL + "check/user/name",
    employeeList: APIURL + "list-lms-employeemaster",
    addApplicationCode: APIURL + "hr/create-applicationcode-codeid",
    checkApplicationCode: APIURL + "hr/check-application-code",
    getSytemcode: APIURL + "hr/hrSystemCode",
    ERMasterList: APIURL + "hr/list-ER",
    listsalarycomponent: APIURL + "hr/list-salary-component",
    getListOFSystemCodes: APIURL + "hr/systemcodes/list",
    deletERDetails: APIURL + "hr/delete-employeeerdetails",
    listOfLeaveMasters: APIURL + "hr/list-leaves",
    getLeavesAll: APIURL + "hr/list-leaves-all",
    downloadSalaryExcel: APIURL + "hr/fetch-salary-upload-columns",
    uploadSalaryExcel: APIURL + "hr/upload-salary-structures",
    resendTempLink: APIURL + "hr/resend-temp-password",
    downloadDoc: APIURL + "get-bulk-upload-employeemaster-columns",
    documentUpload: APIURL + "upload-bulk-lms-employeemaster",
    blockEmp: APIURL + "hr/update-employee-status",
    getTemplate: APIURL + "template-lists",
    sendMailToCandidate: APIURL + "hr/send-mail-to-candidates",
    uploadratecard: APIURL + "material-management/ratecardmaster/add",
    getListByPinCode: APIURL + "fetch-post-office-taluk-district",
    // listOfDepartment: APIURL + "hr/list/departments",
    getEmpSalarycomponent: APIURL + "hr/getEmployeeEr",
    createemployeebankdetails: APIURL + "hr/create-employeebankdetails",
    createemployeemarkettingallowance: APIURL + "hr/create-employeemarkettingallowance",
    createhmsempfixdedction: APIURL + "hr/create-hrmempfixdedction",
    createemployeeerdetails: APIURL + "hr/create-employeeerdetails",
    updateEmployeeBankDetails: APIURL + "hr/update-employeebankdetails",
    updateEmployeeERDetails: APIURL + "hr/update-employeeerdetails",
    updateEmployeeMarketting: APIURL + "hr/update-employeemarkettingallowance",
    updateEmployeeFixed: APIURL + "hr/update-hrmempfixdedction",
    getmeployeeMaster: APIURL + "hr/create-employeepersonaldetails",
    getPackageName: APIURL + "list-feePackage",
    getPackageByDetail: APIURL + "feePackage-listbyId",
    feesLinking: APIURL + "link-feeStructure",
    deactiveFamilyDetails: APIURL + "active/inActive-familyDetails",
    deactiveEducationDetails: APIURL + "active/inActive-eductaionInfo",
    deactiveJobDetails: APIURL + "inActive-emp-job-info",
    deactiveSuspensionDetails: APIURL + "active/inActiveSuspensionEmp",
    deactiveLinkedCourse: APIURL + "unlink-course"

}

export const sideMenu = {
    getDynamicSideMenu: APIURL + "list-User-Pages"
}

export const menuPermission = {
    createMenuPermission: APIURL + "create-Page-Permission",
    updateMenuPermission: APIURL + "update-Page-Permission",
    mainMenuList: APIURL + "list-lms-menu-pagepermission",
    menuList: APIURL + "menu-list",
    getMenuListPermission: APIURL + "list-Of-Lms-Page-Permission",
    // menuListPermission: APIURL + "list-Of-Lms-Page-Permission",
    menuArrayList: APIURL + "list-organizationStructure",
    menuPermission: APIURL + "list-groups",
}


export const menuManagement = {
    createMenuManagement: APIURL + "create-Lms-Menu",
    updateMenuManagement: APIURL + "update-menu",
    menuManagementList: APIURL + "list-Of-Menu",
    getMenu: APIURL + "get-menu",
    mainMenuLists: APIURL + "list-User-Pages",
    subMenuArrayList: APIURL + "list-Of-SubMenu",
    tailmenuArraylist: APIURL + "list-Of-tailMenu",
    menuArrayList: APIURL + "list-Of-Menu",
}

export const feesMaster = {
    createFeesMaster: APIURL + "create-feeMaster",
    listFeesMaster: APIURL + "list-feeMaster",
    detailsFeesMaster: APIURL + "listbyId-feeMaster",
    validShortName: APIURL + "check-exist-data",
    feesReport: APIURL + "fee-receipt"
}

export const timeTable = {
    createTimeTable: APIURL + "create-Time-Table",
    listOfTimeTable: APIURL + "list-Of-Time-Table",
    getTimeTableDetails: APIURL + "get-Time-Table",
    updateTimeTableDetails: APIURL + "update-Time-Table"
}
export const attendanceDetail = {
    studentAttendanceDetail: APIURL + "fetch-processed-attendance",
    syncAttendanceDetail: APIURL + "sync-attendance",
}

export const examResult = {
    createExamResult: APIURL + 'create-student-exam-result',
    listExamResult: APIURL + 'list-student-exam-result',
    getExamResult: APIURL + 'get-student-exam-result',
}

export const feePackage = {
    createFeePackage: APIURL + "create-feePackage",
    updateFeePackage: APIURL + "update-feePackage",
    listFeePackage: APIURL + "list-feePackage",
    getFeePackageDetails: APIURL + "feePackage-listbyId",
    listfeeMaster: APIURL + "list-feeMaster",
    statusUpdate: APIURL + "active-inactive-feePackage",
    inactiveFeeDetails: APIURL + "inActive-feePackage-detail",
}

export const feesCollection = {
    getStudentDetails: APIURL + "fee-details-list",
    getStudentInfo: APIURL + "check-for-student",
    listOfFeesService: APIURL + "list-of-feeServices",
    createFeesCollection: APIURL + "fee-collection",
    feesCollectionList: APIURL + "list-of-fee-collection"
}

export const HeaderValue = {
    'content-type': "application/json",
    // 'token': localStorage.getItem('TOKEN')
}

export const HeaderValue1 = {
    'content-type': "application/json",
    // 'token':""
    // 'token': localStorage.getItem('TOKEN')
}

export const HeaderValues = {
    'content-type': "multipart/form-data"
}

export const gridComponent = {
    "label": "Columns",
    "columns": [
        {
            "components": [],
            "width": 4,
            "offset": 0,
            "push": 0,
            "pull": 0,
            "size": "md"
        },
        {
            "components": [],
            "offset": 0,
            "push": 0,
            "pull": 0,
            "size": "md",
            "width": 4
        },
        {
            "components": [],
            "size": "md",
            "width": 4,
            "offset": 0,
            "push": 0,
            "pull": 0
        }
    ],
    "key": "columns",
    "type": "columns",
    "input": false,
    "tableView": false,
    "placeholder": "",
    "prefix": "",
    "customClass": "",
    "suffix": "",
    "multiple": false,
    "defaultValue": null,
    "protected": false,
    "unique": false,
    "persistent": false,
    "hidden": false,
    "clearOnHide": false,
    "refreshOn": "",
    "redrawOn": "",
    "modalEdit": false,
    "labelPosition": "top",
    "description": "",
    "errorLabel": "",
    "tooltip": "",
    "hideLabel": false,
    "tabindex": "",
    "disabled": false,
    "autofocus": false,
    "dbIndex": false,
    "customDefaultValue": "",
    "calculateValue": "",
    "calculateServer": false,
    "widget": null,
    "attributes": {},
    "validateOn": "change",
    "validate": {
        "required": false,
        "custom": "",
        "customPrivate": false,
        "strictDateValidation": false,
        "multiple": false,
        "unique": false
    },
    "conditional": {
        "show": null,
        "when": null,
        "eq": ""
    },
    "overlay": {
        "style": "",
        "left": "",
        "top": "",
        "width": "",
        "height": ""
    },
    "allowCalculateOverride": false,
    "encrypted": false,
    "showCharCount": false,
    "showWordCount": false,
    "properties": {},
    "allowMultipleMasks": false,
    "tree": false,
    "autoAdjust": false,
    "hideOnChildrenHidden": false,
    "id": "ew2wbjm"
};


/**
 *form control that allows a user to choose one from several related options
 */
export function SelectOptionSingle() {
    return { multiple: false, closeOnSelect: true, width: '200' };
}


/**
 * This function allows rapid selection of multiple items, and the dropdown is not closed after a selection is made.
 */
export function MultipleOptionSingle() {
    return { multiple: true, closeOnSelect: true, width: '200' };
}


/**
 * is a boolean attribute that specifies whether multiple options can be selected at once.
 */
export function SelectOptionMultiple(PlaceHolder: any) {
    return { multiple: true, placeholder: PlaceHolder };
}

/**
 *
 *The usual financial year starts in April. So, this function checks the entered year and month.
 *If the month is before April, then it takes the present year's financial year; if not, it returns the previous financial year.
 */
export function currentFinancialYear() {
    let date = new Date();
    let currentFinancialYear = date.getFullYear();
    let month = date.getMonth() + 1;
    if (month > 12) month = 1;
    if (month <= 3) currentFinancialYear -= 1;

    return currentFinancialYear
}
// get URL
export function URL() {

    let getURL = APIURL

    return getURL
}


/**
 *  The selected date will be provided in the correct format .
 */

export function formatDate(date) {
    var d = new Date(date),
        month = '' + (d.getMonth() + 1),
        day = '' + d.getDate(),
        year = d.getFullYear()
    if (month.length < 2) month = '0' + month;
    if (day.length < 2) day = '0' + day;
    let newDate = [year, month, day].join('-');
    // let time = [hours, minute, seconds].join(':');
    let returnDate = newDate
    return returnDate;
}
/**
 * The selected DateTime will be in the DD-MM-YYYY hh:mm:ss format.
 */

export function formatDateTime(date) {
    var d = new Date(date),
        month = '' + (d.getMonth() + 1),
        day = '' + d.getDate(),
        year = d.getFullYear(),
        hours = d.getHours(),
        minute = d.getMinutes(),
        seconds = d.getSeconds(),
        ampm = hours >= 12 ? 'pm' : 'am'

    if (month.length < 2) month = '0' + month;
    if (day.length < 2) day = '0' + day;
    let newDate = [year, month, day].join('-');
    let time = [hours, minute, seconds].join(':');
    let returnDate = newDate + " " + time

    // var today = new Date();

    // let hours, minutes, seconds, date, month, year;

    // hours = today.getHours();
    // minutes = today.getMinutes();
    // seconds = today.getSeconds();

    // if (hours < 10) {
    //   hours = "0" + hours;
    // }
    // if (minutes < 10) {
    //   minutes = "0" + minutes;
    // }
    // if (seconds < 10) {
    //   seconds = "0" + seconds;
    // }

    // date = today.getDate();
    // month = today.getMonth() + 1;
    // year = today.getFullYear();

    // if (date < 10) {
    //   date = "0" + date;
    // }
    // if (month < 10) {
    //   month = "0" + month;
    // }

    // let time = `${hours}:${minutes}:${seconds}`;
    // let returnDate = `${date}-${month}-${year}  ${time}`
    return returnDate;
}

/**
 * To get user details, this function is used where we fetch data and parse the data from local storage
 */

export function fetchDataFromLocalStore() {
    let data = localStorage.getItem('LMSLOGGEDINUSERDATA');
    data = JSON.parse(data);
    return data;
}

// * To get user details To Perform Add, edit, update , delete, this function is used where we fetch data and parse the data from local storage
export function userPermissionToPerform() {
    let data = localStorage.getItem('userpermisson');
    data = JSON.parse(data);
    return data;
}
/**
 * get the items from sideDetails which already stored in localStorage.
 
 */
export function sideDetails() {
    let data = localStorage.getItem('sideDetails');
    data = JSON.parse(data);
    return data;
}
/**
 *  Logged-in user ID can be detected from this function.
 */
export function getRoleIdFromLocalStore() {
    let data = localStorage.getItem('LMSLOGGEDINUSERDATA');
    data = JSON.parse(data);
    return data['role'];
}
/**
 *  The pan card number contains 10 codes with a combination of five alphabets, four digits, and finally, one alphabet.So, this function arranges data in a unique way.
 */

export function panValidation(panVal: any) {
    var regex = /[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
    return regex.test(panVal);
}
/**
 *  The pf card number contains 22 codes with a combination of 5 alphabets and 17 digits.So, this function arranges data in a unique way.
 */

export function pfValidation(pfVal: any) {
    var regex = /[A-Z]{5}[0-9]{17}$/;
    return regex.test(pfVal);
}
/**
 *  Aadhaar numbers always contain 16 digits; this function validates each quarter of the number in the correct format.
 */
export function aadharValidate(aadharNumber) {
    var regexp = /^[2-9]{1}[0-9]{3}\s{1}[0-9]{4}\s{1}[0-9]{4}$/;
    return regexp.test(aadharNumber);
}
/**
 * accepts only the correct email format.
 */

export function emailValidate(emailAddress) {
    var regexp = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$/;
    return regexp.test(emailAddress)
}
/**
 * validates the nine-code combination of the passport number with only two alphabets and seven digits.
 */
export function passportValidate(passportNumber) {
    var regexp = /[a-zA-Z]{2}[0-9]{7}/;
    return regexp.test(passportNumber);
}
/**
 * Validates the 10-combination of voter number by accepting three of only small and capital alphabets and seven digits.
 *
 */
export function voteridValidate(voteridNumber) {
    var regexp = /^([a-zA-Z]){3}([0-9]){7}?$/g;
    return regexp.test(voteridNumber);
}
/**
 *validates the banking account number with only 20 numeric digits.
 */
export function passbookValidate(passbookNumber) {
    var regexp = /^([0-9]){20}?$/g;
    return regexp.test(passbookNumber);
}

/**
 * validates the input for the time in the format "HH:MM:SS"
 * @param startTime 
 * @returns 
 */
export function timeValidator(TimeFormate) {
    var regexp = /^([01]\d|2[0-3]):([0-5]\d):([0-5]\d)$/g;
    return regexp.test(TimeFormate)
}

const distinctCompare = (a, b) => {
    let t1 = a.text.toUpperCase();
    let t2 = b.text.toUpperCase();
    if (t1 > t2) {
        return 1;
    } else if (t1 < t2) {
        return -1;
    }
    return 0;
}

export { distinctCompare }

/**
 * This function is used to return a string with the
 */
export function hari() {
    return "hi";
}

/**
 * It is possible to open a two-way interactive communication session between the user's browser and a server.
 */

export function paymentAction(amount, TranNumber = null, InvNo = null) {

    return new Promise((resolved, reject) => {
        if ("WebSocket" in window) {
            var ws = new WebSocket("ws://localhost:2012/");
            amount = Number(amount);
            TranNumber = 4001;
            InvNo = 12344;
            var received_msg: any;

            ws.onopen = function () {
                var paymentValue = TranNumber + "," + InvNo + "," + amount + ",,,,,";
                ws.send(paymentValue);
            };
            ws.onmessage = function (evt) {
                received_msg = (evt.data).replace(/"/g, '').split(",");
                resolved(received_msg);

            };
            ws.onclose = function () { };
            window.onbeforeunload = function (event) {
                // reject(event);
            };

        }
        else {
            alert("WebSocket NOT supported by your Browser!");
        }
    })


}
/**
 *The selected date will be provided in the correct format .
 */
export function formatDateNew(date) {
    var d = new Date(date),
        month = '' + (d.getMonth() + 1),
        day = '' + d.getDate(),
        year = d.getFullYear()
    if (month.length < 2) month = '0' + month;
    if (day.length < 2) day = '0' + day;
    let newDate = [day, month, year].join('-');
    // let time = [hours, minute, seconds].join(':');
    let returnDate = newDate
    return returnDate;
}