const multer = require('multer')
const fs = require('fs');
const crypto = require('crypto');
const path = require('path');




const encryptFileContent = async (uploadedFilePath, encryptionKey, encryptedFilePath) =>{
    const data = fs.readFileSync(uploadedFilePath);
    const cipher = crypto.createCipher('aes-256-cbc', encryptionKey);
    const encryptedData = Buffer.concat([cipher.update(data), cipher.final()]);

    fs.writeFileSync(encryptedFilePath, encryptedData);
}

const decryptFileContent=async (uploadedFilePath, encryptionKey, outputFilePath) =>{
    const data = fs.readFileSync(uploadedFilePath);
    const decipher = crypto.createDecipher('aes-256-cbc', encryptionKey);
    const decryptedData = Buffer.concat([decipher.update(data), decipher.final()]);

    fs.writeFileSync(encryptedFilePath, decryptedData);
}

// const decryptFileContent = async (inputFilePath, outputFilePath, key, iv) => {
//   try {

//     const input = fs.createReadStream(inputFilePath);

//     const output = fs.createWriteStream(outputFilePath, { encoding: 'utf-8' });

//     // Pipe the input stream through the decipher and then to the output stream
//     input.setEncoding('base64');
//     input.pipe(output);

//     output.on('finish', () => {
//       console.log('Decoding complete.');
//     });
//   } catch (error) {
//     console.error('Decryption error:', error);
//     throw error;
//   }
// };






// const encryptFileContent = async (filePath, encryptionKey) => {
//   const algorithm = 'aes-256-cbc';

//   // Generate key and initialization vector (IV) from the passphrase
//   const key = crypto.scryptSync(encryptionKey, 'salt', 32);
//   const iv = Buffer.alloc(16, 0); // Initialization vector

//   // Create the cipher using the key and IV
//   const cipher = crypto.createCipheriv(algorithm, key, iv);

//   if (fs.existsSync(filePath)) {
//     // The file exists, proceed with reading
//   } else {
//     console.error('File does not exist:', filePath);
//     // Handle the error or return an appropriate response
//   }

//   console.log("here")
//   // Read file content
//   //const fileContent = await fs.readFile(filePath,'binary');

//   function readFileContent(filePath, encoding = 'utf-8') {
//     return new Promise((resolve, reject) => {
//       fs.readFile(filePath, encoding, (err, data) => {
//         if (err) {
//           reject(err);
//         } else {
//           resolve(data);
//         }
//       });
//     });
//   }

//   console.log("reading file")
//   const fileContent = await readFileContent(filePath, 'binary');

//   //console.log(fileContent,"fileContent")
//   // Encrypt file content
//   const encryptedContent = Buffer.concat([cipher.update(fileContent), cipher.final()]);

//   console.log(encryptedContent)


//   //console.log(encryptedContent)

//   async function writeToFile(filePath, data) {
//     try {
//       await fs.createWriteStream(filePath, data);
//       console.log('File written successfully:', filePath);
//       return true;
//     } catch (error) {
//       console.error('Error writing file:', error);
//       throw error;
//     }
//   }

//  const finalData= await writeToFile(filePath, encryptedContent);

//  console.log(finalData,"finalData")



// };


// const uploadFile = () => {

//     return async function (req, res, next) {
//         try {


//             const{departmentCode,courseCode,year,semester,section,subjectCode}=req.body
//             const storage = multer.diskStorage({
//                 destination: (req, file, cb) => {
//                     console.log("TEST>> ");

//                     const uploadDir = path.join('D:', 'lms-backend','video')

//                     // Specify the directory where you want to save the uploaded files
//                     // /const uploadDir = path.join(__dirname, 'video'); // Assuming the 'video' directory is in the same directory as this script
//                     fs.mkdirSync(uploadDir, { recursive: true }); // Ensure the directory exists
//                     cb(null, uploadDir);
//                 },
//                 filename: (req, file, cb) => {
//                     console.log("TSET>> fil ", file);

//                     const originalFileName = file.originalname;

//                     encryptFileContent(file.path, originalFileName, (err, encryptedFilePath) => {
//                         if (err) {
//                           return cb(err);
//                         }

//                         cb(null, path.basename(encryptedFilePath));
//                       });
//                     // Use the original filename for the saved file
//                    // cb(null, file.originalname);
//                 },
//             });

//             const upload = multer({ storage: storage });

//             console.log(upload)

//             return upload;
//         } catch (error) {
//             next(error)
//         }

//     }
// };

module.exports = { encryptFileContent,decryptFileContent}