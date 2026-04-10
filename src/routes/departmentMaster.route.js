const express = require('express');
const router = express.Router();
const department = require("../controllers/departmentMaster.controller");
const syllabusMaster = require('../controllers/syllabusMaster.controller')
const multer = require('multer')
const { uploadFile } = require('../middlewares/uploadFile')
const path = require('path');
const envConfig = require('../../config');
const { encryptFileContent, decryptFileContent } = require('../middlewares/uploadFile')
const crypto = require('crypto');
const VideoEncryptor = require('../services/videoEncryptor');
const videoEncryptor = new VideoEncryptor();
const FIND_SYLLABUS_CODE = require("../services/findSyllabusCode")
const model = require('../models/index');
//const { sequelize } = require('../../models/index');
const Sequelize = require('sequelize');
const Op = Sequelize.Op;
//const upload = uploadFile();

const fs = require('fs')
const storage = multer.diskStorage({
     destination: (req, file, cb) => {
          // Specify the directory where you want to save the uploaded files
          //const uploadDir = 'D:\lms-backend';
          const uploadDir = envConfig.FILE_STORAGE
          // const uploadDir = path.join('D:', 'lms-backend', 'video')
          fs.mkdirSync(uploadDir, { recursive: true }); // Ensure the directory exists
          cb(null, uploadDir);
     },
     filename: (req, file, cb) => {
          // Use the original filename for the saved file
          cb(null, file.originalname);
     },
});
const upload = multer({ storage: storage })

router.post("/upload-file", upload.single('file'), async (req, res, next) => {
     try {

          // const { fileObj } = req.body


          const fileObj = JSON.parse(req.body.fileObj);
          //  const parsedFileObj = JSON.parse(fileObj);
          console.log("req.body - upload video");
          console.log(req.body);

          let folderCode = await FIND_SYLLABUS_CODE({ fileObj })


          const uploadedFile = req.file;

          const uploadDir = envConfig.FILE_STORAGE
          console.log(envConfig.FILE_STORAGE);
          console.log(req.file.originalname);
          const uploadedFilePath = path.join(uploadDir, req.file.originalname);

          // console.log(uploadedFilePath)

          // const inputFilePath = uploadedFilePath;
          // const outputFilePath = uploadedFilePath;
          // const encryptionKey = "60-E3-2B-EB-3B-F2";
          // const iv="60-E3-2B-EB-3B-F2"
          //const iv = crypto.randomBytes(16);
          console.log(fileObj);
          const videoPath = uploadedFilePath;
          //encryptionKey = encryptionKey;
          const encryptedFilePath = path.join(`${envConfig.FILE_STORAGE}`, `${folderCode}`, `${req.file.originalname}`);
          const filePath = path.join(`${envConfig.FILE_STORAGE}`, `${folderCode}`, `${req.file.originalname}`);

          if (fileObj.contentType == "CNTT0001" || fileObj.contentType == "CNTT0007") {
               console.log(videoPath, fileObj.encryptionKey, encryptedFilePath)
               //let encryptedFile = videoEncryptor.encryptVideo_new(videoPath, fileObj.encryptionKey, encryptedFilePath)
               let encryptedFile = videoEncryptor.encryptVideo_new_chunk(videoPath, fileObj.encryptionKey, encryptedFilePath)
               let removeFilePath = req.file.originalname

               fs.unlink(uploadedFilePath, (err => {
                    if (err) {
                         // console.log('Error deleting file after sending mail', err)
                    }
                    else {
                         // console.log('Successfully deleted file after sending mail')
                    }
               }))
          }

          else {

               fs.renameSync(videoPath, filePath);
          }

          //Delete the original file after encryption




          // Encrypt the uploaded video file
          // let encryptedFile = await encryptFileContent(uploadedFilePath,encryptionKey,encryptedFilePath);
          // if (encryptedFile) {
          //      console.log("file encrypted successfull")
          // }
          // console.log('File uploaded:', uploadedFile);
          // // Respond with a success message  
          res.status(200).json({ message: 'File uploaded successfully' });
     }
     catch (e) {
          console.log(e)
          next(e)
     }
})

router.post("/upload-file-new", upload.single('file'), async (req, res, next) => {
     try {

          // const { fileObj } = req.body

          const fileObj = JSON.parse(req.body.fileObj);
          console.log("req.body - upload video");
          console.log(req.body);

          let folderCode = await FIND_SYLLABUS_CODE({ fileObj })
          console.log(fileObj);
          console.log("foldercode" + folderCode);
          const uploadedFile = req.file;

          const uploadDir = envConfig.FILE_STORAGE
          console.log(envConfig.FILE_STORAGE);
          console.log(req.file.originalname);
          const uploadedFilePath = path.join(uploadDir, req.file.originalname);

          console.log(fileObj);
          const videoPath = uploadedFilePath;
          const encryptedFilePath = path.join(`${envConfig.FILE_STORAGE}`, `${folderCode}`, `${req.file.originalname}`);
          const filePath = path.join(`${envConfig.FILE_STORAGE}`, `${folderCode}`, `${req.file.originalname}`);

          if (fileObj.contentType == "CNTT0001" || fileObj.contentType == "CNTT0007") {
               console.log(videoPath, fileObj.encryptionKey, encryptedFilePath)
               let encryptedFile = videoEncryptor.encryptVideo_new_chunk(videoPath, fileObj.encryptionKey, encryptedFilePath)
               let removeFilePath = req.file.originalname

               fs.unlink(uploadedFilePath, (err => {
                    if (err) {
                         // console.log('Error deleting file after sending mail', err)
                    }
                    else {
                         // console.log('Successfully deleted file after sending mail')
                    }
               }))
          }

          else {

               fs.renameSync(videoPath, filePath);
          }

          //Delete the original file after encryption


          res.status(200).json({ message: 'File uploaded successfully', folderCode: folderCode });
     }
     catch (e) {
          console.log(e)
          next(e)
     }
})

const {
  BlobServiceClient,
  StorageSharedKeyCredential,
  generateBlobSASQueryParameters,
  BlobSASPermissions
} = require("@azure/storage-blob");

const app = express();
app.use(express.json());

// 🔹 Azure Storage details
const accountName = "lmspptstorage";
const accountKey = process.env.AZURE_STORAGE_ACCOUNT_KEY || "";  // <-- Set this in your environment variables
const containerName = "pptfiles";

const sharedKeyCredential = new StorageSharedKeyCredential(accountName, accountKey);
const blobServiceClient = new BlobServiceClient(
  `https://${accountName}.blob.core.windows.net`,
  sharedKeyCredential
);

upload1 = multer({ dest: "uploads/" });

/**
 * Upload PPT and return Office Viewer URL
 */
router.post("/upload-file-ppt", upload1.single("file"), async (req, res) => {
  try {
    const file = req.file;
    console.log("File received:", file);
    if (!file) return res.status(400).json({ error: "No file uploaded" });

    const containerClient = blobServiceClient.getContainerClient(containerName);
    const blobName = file.originalname;
    const blockBlobClient = containerClient.getBlockBlobClient(blobName);

    // Upload file to Azure Blob
    await blockBlobClient.uploadFile(file.path);

    // Generate SAS URL (valid 1 hr)
    const expiresOn = new Date(new Date().valueOf() + 60 * 60 * 1000);
    const permissions = BlobSASPermissions.parse("r");

    const sasToken = generateBlobSASQueryParameters(
      {
        containerName,
        blobName,
        permissions,
        startsOn: new Date(),
        expiresOn,
      },
      sharedKeyCredential
    ).toString();

    const sasUrl = `https://${accountName}.blob.core.windows.net/${containerName}/${blobName}?${sasToken}`;

    // Office viewer embed URL
    const officeViewerUrl = `https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(sasUrl)}`;

    res.json({
      message: "File uploaded successfully XXX",
      fileName: blobName,
      officeViewerUrl
    });

  } catch (err) {
    console.error("Upload+View error:", err);
    res.status(500).json({ error: "Failed to upload or generate viewer link" });
  }
});


router.post('/decrypt-content', upload.single('file'), async (req, res, next) => {
     try {

          let { folderName, filePath, unlink, encryptionKey, } = req.body


          let serverPath = envConfig.FILE_STORAGE
          const uploadDir = path.join(`${serverPath}`, `${folderName}`, `${filePath}`)

          const folderPath = path.join(`${serverPath}`, `${folderName}`)
          console.log(folderPath)
          const encryptedFilePath = uploadDir;
          //encryptionKey = encryptionKey;
          const decryptedVideoPath = uploadDir;

          // let decrypt=await decryptFileContent(uploadDir,encryptionKey,decryptedFilePath)
          console.log("decrypt start");
          videoEncryptor.decryptVideo(
               encryptedFilePath,
               encryptionKey,
               decryptedVideoPath
          )
          console.log("decrypt end");
          function replaceExtension(filePath, newExtension) {
               const directory = path.dirname(filePath);
               const fileName = path.basename(filePath, path.extname(filePath));
               const modifiedPath = path.join(directory, `${fileName}.${newExtension}`);
               return modifiedPath;
          }

          const originalPath = uploadDir;
          const newPath = replaceExtension(originalPath, 'mp4');

          console.log(originalPath)
          console.log(newPath)
          //  let outputPath =replaceExtension(decryptedVideoPath, "mp4");

          const files = fs.readdirSync(folderPath);

          // Get full file paths
          const filePaths = files.map(file => path.join(folderPath, file));
          console.log(filePaths)
          filePaths.forEach(filePath => {
          });
          return res.status(200).json({ error: false, result: newPath, decryptedVideoPath, message: 'File uploaded successfully' });





     } catch (error) {
          console.log(error)
          next(error)
     }

});
function createDynamicDirectory(directoryPath) {
     // Normalize the path to handle different separators and formats
     const normalizedPath = path.normalize(directoryPath);

     // Check if the directory already exists
     if (fs.existsSync(normalizedPath)) {
          // console.log(`Directory "${normalizedPath}" already exists.`);
          return;
     }

     // Create the directory recursively
     fs.mkdirSync(normalizedPath, { recursive: true });
     // console.log(`Directory "${normalizedPath}" created successfully.`);
}


router.post('/decrypt-content-new', upload.single('file'), async (req, res, next) => {
     try {

          let { folderName, filePath, unlink, encryptionKey, encrypt_bin_file, encrypt_index_file } = req.body

          createDynamicDirectory("d:\\lms-content\\temp");

          let serverPath = envConfig.FILE_STORAGE
          console.log("departmentMaster.route  /decrypt-content")
          //console.log("`${filePath}`")
          console.log(filePath)
          console.log(folderName)
          console.log(encrypt_bin_file)
          //console.log(encrypt_index_file)

          const uploadDir = path.join(`${serverPath}`, `${folderName}`, `${filePath}`)
          //fs.writeFileSync("c:\\ChunkIndex.index.json", encrypt_index_file, 'utf-8');
          //fs.writeFileSync("c:\\key.bin", encrypt_bin_file);
          //fs.writeFileSync("c:\\"+filePath+".index.json", encrypt_index_file, 'utf-8');
          //fs.writeFileSync("c:\\"+filePath+".bin", encrypt_bin_file);
          // fs.writeFileSync("d:\\lms-content\\"+folderName+"\\"+filePath+".index.json", encrypt_index_file, 'utf-8');
          // fs.writeFileSync("d:\\lms-content\\"+folderName+"\\"+filePath+".bin", encrypt_bin_file);
          fs.writeFileSync("d:\\lms-content\\temp\\" + filePath + ".index.json", encrypt_index_file, 'utf-8');
          fs.writeFileSync("d:\\lms-content\\temp\\" + filePath + ".bin", encrypt_bin_file);

          const folderPath = path.join(`${serverPath}`, `${folderName}`)
          console.log(folderPath)
          const encryptedFilePath = uploadDir;
          //encryptionKey = encryptionKey;
          const decryptedVideoPath = uploadDir;

          // let decrypt=await decryptFileContent(uploadDir,encryptionKey,decryptedFilePath)
          console.log("decrypt start");
          // videoEncryptor.decryptVideo_new(
          //      encryptedFilePath,
          //      encryptionKey,
          //      decryptedVideoPath
          // )
          const chunkIndex = 0; // You can dynamically choose this based on seek position
          // const key = fs.readFileSync('key.bin');
          // const indexFile = 'D:\\LMS-CONTENT\\ChunkIndex.index.json';
          // videoEncryptor.decryptVideo_new_chunk(
          //      encryptedFilePath,
          //      indexFile, chunkIndex, key);

          console.log("decrypt end");
          function replaceExtension(filePath, newExtension) {
               const directory = path.dirname(filePath);
               const fileName = path.basename(filePath, path.extname(filePath));
               const modifiedPath = path.join(directory, `${fileName}.${newExtension}`);
               return modifiedPath;
          }

          const originalPath = uploadDir;
          const newPath = replaceExtension(originalPath, 'mp4');

          console.log(originalPath)
          console.log(newPath)
          //  let outputPath =replaceExtension(decryptedVideoPath, "mp4");

          const files = fs.readdirSync(folderPath);

          // Get full file paths
          const filePaths = files.map(file => path.join(folderPath, file));
          console.log(filePaths)
          filePaths.forEach(filePath => {
          });
          console.log(newPath + decryptedVideoPath + uploadDir)
          //return res.status(200).json({ error: false, result: newPath, decryptedVideoPath, message: 'File uploaded successfully' });
          return res.status(200).json({
               error: false, result: uploadDir, encrypt_bin_file: encrypt_bin_file,
               encrypt_index_file: encrypt_index_file, filePath: filePath, folderName: folderName, decryptedVideoPath, message: 'File uploaded successfully'
          });





     } catch (error) {
          console.log(error)
          next(error)
     }

});

router
     //Department Master
     .post('/create-department', department.createDepartmentMaster)
     .post('/update-department', department.updateDepartment)
     .post('/list-department', department.departmentsList)
     .post('/department-list-byId', department.departmentlistById)
     .post('/check-exist-deptShortName', department.checkDepartmentCode)

     //Syllabus Master
     .post('/create-syllabus', syllabusMaster.createSyllabus)
     .post('/syllabus-list', syllabusMaster.syllabusList)
     .post('/syllabus-listbyId', syllabusMaster.syllabusListbyId)
     .post('/syllabus-detail-api', department.syllabusDetails)
     .post('/syllabus-subject-detail-api', department.syllabusSubjectDetails)
     // .post('/upload-file',uploadFile(), syllabusMaster.uploadFile)
     .post('/read-file', syllabusMaster.readFile)
     .post('/send-pdf-file', syllabusMaster.sendMail)
     .post('/upload-document-details', syllabusMaster.uploadDocumentDetails)
     .post('/upload-document-details_new', syllabusMaster.uploadDocumentDetails_new)
     //.post('/decrypt-content',syllabusMaster.decryptFile)
     .post('/chapters-list', syllabusMaster.chaptersList)
     .post('/chaptersList_with_encrypt', syllabusMaster.chaptersList_with_encrypt)
     .post('/chapters-list-new', syllabusMaster.chaptersListNew)
     .post('/get-subtopics', syllabusMaster.getVideoSubtopics)
     .post('/unload-videoFile', syllabusMaster.unloadVideoFile)
     .post('/mcq-columns', syllabusMaster.MCQColumns)
     .post('/MCQ-bulk-upload', syllabusMaster.MCQexcelUpload)
     .post('/fetch-topic-wise-MCQ', syllabusMaster.fetchMCQDetails)
     .post('/inActive-perticular-MCQ', syllabusMaster.removePerticularMCQ)
     .post('/inActive-MCQ', syllabusMaster.removeMCQ)
     .post('/subtopics-columns', syllabusMaster.subTopicsColumns)
     .post('/create-subtopics', syllabusMaster.createSubtopics)
     .post('/view-subtopics', syllabusMaster.viewSubtopisDetails)
     .post('/remove-subtopic', syllabusMaster.removeSingleSubtopic)
     .post('/general-repo-details', syllabusMaster.generalRepoDetails)


     //departmentCourseLink

     .post('/create-department-course', department.linkCourseTodepartment)
     .post('/course-list', department.listOfCourses)
     .post('/course-details-api', department.detailsOfCourse)
     .post('/listbyId-course', department.listByIdOfCourse)
     .post('/update-course', department.updateCourse)
     //.post('/video', department.updateVideoStream)
     .get('/video', department.updateVideoStream_new)
     .post('/image', department.updateImageView)
     .post('/get-pdf', department.updatePdfView)
     .post('/upload-pdf', department.updatePdfViewInLocal)



module.exports = router