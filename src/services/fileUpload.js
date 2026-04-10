
const fs = require('fs');
const path = require('path');
const os = require('os');
const envConfig = require('../../config');

function getFilePath(storagePath, fileName, directory) {
    return path.join(storagePath, directory, fileName);
}



exports.uploadFile = (fileName, directory, file) => {
    
    const storagePath = envConfig.FILE_STORAGE;

   
    // console.log("PATH>>> ", fileName, "  ", directory, " ");
    if (!fileName ||!directory ||!file) {
        throw new Error('Please send fileName, directory and file.');
    }

    if (!fs.existsSync(storagePath)){
        throw new Error('Storage directory does not exist.');
    }

    if (!fs.existsSync(path.join(storagePath, directory))){
        throw new Error('Directory does not exist.');
    }

  
    const writeStream = fs.createWriteStream(storagePath,fileName);

    // Write the Blob data to the file
    writeStream.write(Buffer.from(file, 'binary'));


    // const destinationFilePath = path.join(storagePath, fileName1);
    // const writeStream = fs.createWriteStream(destinationFilePath);

    // console.log(`Video file has been written to ${destinationFilePath}`)
 //   const filePath = getFilePath(storagePath, fileName, directory);
    // const base64Image = file.split(';base64,').pop();
    // const bufferData = Buffer.from(file, 'binary');
    // console.log("FILE PATH>> ", filePath,bufferData);

    // fs.writeFileSync(filePath);
    return "FILE_UPLOADED";
}