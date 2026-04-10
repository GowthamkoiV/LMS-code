const fs = require("fs");
const crypto = require("crypto");
const path = require("path");
class VideoEncryptor {
  constructor() { }
  encryptVideo(videoPath, encryptionKey, outputPath) {
    if (!fs.existsSync(videoPath)) {
      throw new Error(`Video file does not exist at ${videoPath}`);
    }
    const videoBytes = fs.readFileSync(videoPath);
    const cipher = crypto.createCipher("aes-256-cbc", encryptionKey);
    let encryptedBytes = Buffer.concat([
      cipher.update(videoBytes),
      cipher.final(),
    ]);
    outputPath = this.replaceExtension(outputPath, "encrypted");
    console.log("outputPath " + outputPath);
    fs.writeFileSync(outputPath, encryptedBytes);
    return `Video encrypted and saved as ${outputPath}`;
  }

  // Saves as a single file 
  encryptVideo_new(videoPath, encryptionKey, outputPath) {
    if (!fs.existsSync(videoPath)) {
      throw new Error(`Video file does not exist at ${videoPath}`);
    }
    try {
      outputPath = this.replaceExtension(outputPath, "encrypted");

      encryptionKey = crypto.randomBytes(32); // Save this securely
      fs.writeFileSync('key.bin', encryptionKey);

      const chunkSize = 1024 * 1024;
      const input = fs.openSync(videoPath, 'r');
      const output = fs.openSync(outputPath, 'w');

      const buffer = Buffer.alloc(chunkSize);
      const fileStat = fs.statSync(videoPath);

      let bytesRead = 0;
      let totalBytes = fileStat.size;
      console.log(videoPath);
      console.log(encryptionKey);
      console.log(outputPath);
      console.log(fileStat.size);

      while (bytesRead < totalBytes) {
        const toRead = Math.min(chunkSize, totalBytes - bytesRead);
        const read = fs.readSync(input, buffer, 0, toRead, bytesRead);
        const chunk = buffer.slice(0, read);
        //console.log(chunk);
        const iv = crypto.randomBytes(16);
        const cipher = crypto.createCipheriv('aes-256-cbc', encryptionKey, iv);
        const encrypted = Buffer.concat([cipher.update(chunk), cipher.final()]);

        fs.writeSync(output, iv);         // Write IV (16 bytes)
        fs.writeSync(output, encrypted);  // Write encrypted chunk

        bytesRead += read;
        console.log(bytesRead);
      }
      fs.closeSync(input);
      fs.closeSync(output);
      console.log('encryption completed');

    } catch (err) {
      console.log(err);
    }


    // outputPath = this.replaceExtension(outputPath, "encrypted");
    // console.log("outputPath " + outputPath);
    // fs.writeFileSync(outputPath, encryptedBytes);
    return `Video encrypted and saved as ${outputPath}`;
  }

  decryptVideo(encryptedVideoPath, decryptionKey, outputPath) {
    if (!fs.existsSync(encryptedVideoPath)) {
      throw new Error(
        `Encrypted video file does not exist at ${encryptedVideoPath}`
      );
    }
    const encryptedBytes = fs.readFileSync(encryptedVideoPath);

    const decipher = crypto.createDecipher("aes-256-cbc", decryptionKey);
    let decryptedBytes = Buffer.concat([
      decipher.update(encryptedBytes),
      decipher.final(),
    ]);

    outputPath = this.replaceExtension(outputPath, "mp4");

    fs.writeFileSync(outputPath, decryptedBytes);

    return `Video decrypted and saved as ${outputPath}`;
  }
  replaceExtension(filePath, newExtension) {
    const { dir, name } = path.parse(filePath);
    return path.join(dir, `${name}.${newExtension}`);
  }
  decryptVideo_new(encryptedVideoPath, decryptionKey, encryptedPath) {
    if (!fs.existsSync(encryptedVideoPath)) {
      throw new Error(
        `Encrypted video file does not exist at ${encryptedVideoPath}`
      );
    }
    let outputPath = "";
    try {
      outputPath = this.replaceExtension(encryptedVideoPath, "mp4");
      const input = fs.openSync(encryptedPath, 'r');
      const output = fs.openSync(outputPath, 'w');
      const chunkSize = 1024 * 1024;
      decryptionKey = fs.readFileSync('key.bin');

      console.log(encryptedVideoPath);
      console.log(encryptedPath);
      console.log(outputPath);


      const fileStat = fs.statSync(encryptedPath);
      let bytesRead = 0;

      while (bytesRead < fileStat.size) {
        const iv = Buffer.alloc(16);
        fs.readSync(input, iv, 0, 16, bytesRead);
        bytesRead += 16;

        const encryptedChunk = Buffer.alloc(chunkSize + 32); // allow overhead
        let nextIVIndex = fileStat.size;

        // Estimate chunk length by finding next IV or EOF
        if (bytesRead + chunkSize + 16 <= fileStat.size) {
          nextIVIndex = bytesRead + chunkSize + 16;
        }

        const readLen = nextIVIndex - bytesRead;
        const actualRead = fs.readSync(input, encryptedChunk, 0, readLen, bytesRead);

        const decipher = crypto.createDecipheriv('aes-256-cbc', decryptionKey, iv);
        const decrypted = Buffer.concat([
          decipher.update(encryptedChunk.slice(0, actualRead)),
          decipher.final(),
        ]);

        fs.writeSync(output, decrypted);
        bytesRead += actualRead;
      }

      fs.closeSync(input);
      fs.closeSync(output);

    } catch (err) {
      console.log(err);
    }
    console.log('Chunked decryption complete.');
    return `Video decrypted and saved as ${outputPath}`;

  }
  replaceExtension(filePath, newExtension) {
    const { dir, name } = path.parse(filePath);
    return path.join(dir, `${name}.${newExtension}`);
  }
  replaceFileExtension(file, newExtension) {
    const { name } = path.parse(file);
    return `${name}.${newExtension}`;
  }

  getFileName(filePath) {
    const { dir, base } = path.parse(filePath);
    return base;
  }

  // Saves as a single file But adds a chunk index file 
  encryptVideo_new_chunk(inputPath, encryptionKey, outputPath) {
    console.log("encryptVideo_new_chunk");
    this.createDynamicDirectory("d:\\lms-content\\temp");
    console.log(inputPath);
    console.log(this.getFileName(outputPath));
    console.log(outputPath);
    let sFileName = this.getFileName(outputPath);
    let outputPath_BIN_INDEX = "d:\\lms-content\\temp\\" + sFileName;
    console.log(this.replaceFileExtension(sFileName, "encrypted"));
    if (!fs.existsSync(inputPath)) {
      throw new Error(`Video file does not exist at ${inputPath}`);
    }
    try {
      outputPath = this.replaceExtension(outputPath, "encrypted");
      const chunkSize = 1024 * 1024;
      //let keyoutputPath = this.replaceExtension(outputPath, "bin");
      encryptionKey = crypto.randomBytes(32); // Save this securely
      let encryptionPath = this.replaceExtension(outputPath_BIN_INDEX, "bin");
      fs.writeFileSync(encryptionPath, encryptionKey);

      //      fs.writeFileSync('key.bin', encryptionKey);

      const input = fs.openSync(inputPath, 'r');
      const output = fs.openSync(outputPath, 'w');
      const buffer = Buffer.alloc(chunkSize);

      const stat = fs.statSync(inputPath);
      let bytesRead = 0;
      const totalOriginalSize = stat.size;
      const chunks = [];

      console.log(inputPath);
      console.log(encryptionKey);
      console.log(outputPath);
      console.log(stat.size);
      console.log(`Encrypting ${inputPath} into ${outputPath} (${totalOriginalSize} bytes)`);

      while (bytesRead < totalOriginalSize) {
        const toRead = Math.min(chunkSize, totalOriginalSize - bytesRead);
        const read = fs.readSync(input, buffer, 0, toRead, bytesRead);

        const chunk = buffer.slice(0, read);
        const iv = crypto.randomBytes(16);
        const cipher = crypto.createCipheriv('aes-256-cbc', encryptionKey, iv);
        const encrypted = Buffer.concat([cipher.update(chunk), cipher.final()]);

        const currentOffset = fs.statSync(outputPath).size;
        fs.writeSync(output, iv);        // Write 16-byte IV
        fs.writeSync(output, encrypted); // Write encrypted chunk

        chunks.push({
          start: currentOffset,
          iv: iv.toString('hex'),
          encryptedSize: encrypted.length,
          originalSize: read
        });

        bytesRead += read;
      }


      const indexData = {
        totalOriginalSize,
        chunkSize,
        chunks
      };
      console.log('encryption completed');
      // Save index file for fast decryption later
      //fs.writeFileSync('d:\\lms-content\\ChunkIndex.index.json', JSON.stringify(indexData, null, 2));
      let indexPath = this.replaceExtension(outputPath_BIN_INDEX, "index.json");
      fs.writeFileSync(indexPath, JSON.stringify(indexData, null, 2));

      fs.closeSync(input);
      fs.closeSync(output);

      //console.log(`📄 Index saved to ${indexPath}`);

    } catch (err) {
      console.log(err);
    }


    // outputPath = this.replaceExtension(outputPath, "encrypted");
    // console.log("outputPath " + outputPath);
    // fs.writeFileSync(outputPath, encryptedBytes);
    return `Video encrypted and saved as ${outputPath}`;
  }

  // chunk decryption _ Using index file 
  /**
 * Decrypt a specific chunk from an encrypted video file using index metadata.
 * @param {string} encryptedPath - Path to the encrypted video (e.g., video.enc)
 * @param {string} indexPath - Path to the index file (e.g., video.enc.index.json)
 * @param {number} chunkIndex - The chunk number you want to decrypt
 * @param {Buffer} key - The AES-256 key (32 bytes)
 * @returns {Buffer} Decrypted video chunk
 */
  decryptVideo_new_chunk(encryptedVideoPath, indexPath, chunkIndex, key) {
    if (!fs.existsSync(encryptedVideoPath)) {
      throw new Error(
        `Encrypted video file does not exist at ${encryptedVideoPath}`
      );
    }
    let outputPath = "";
    try {
      console.log("encryptedVideoPath");
      console.log(encryptedVideoPath);
      outputPath = this.replaceExtension(encryptedVideoPath, "mp4");
      //indexPath = this.replaceExtension(encryptedVideoPath, "index.json");
      const index = JSON.parse(fs.readFileSync(indexPath));
      const chunkMeta = index[chunkIndex];

      console.log(outputPath);
      console.log(indexPath);

      const input = fs.openSync(encryptedVideoPath, 'r');
      const output = fs.openSync(outputPath, 'w');
      const chunkSize = 1024 * 1024;
      const decryptionKey = fs.readFileSync('key.bin');

      console.log(encryptedVideoPath);
      //console.log(encryptedPath);
      console.log(outputPath);


      const fileStat = fs.statSync(encryptedVideoPath);
      let bytesRead = 0;

      while (bytesRead < fileStat.size) {
        const iv = Buffer.alloc(16);
        fs.readSync(input, iv, 0, 16, bytesRead);
        bytesRead += 16;

        const encryptedChunk = Buffer.alloc(chunkSize + 32); // allow overhead
        let nextIVIndex = fileStat.size;

        // Estimate chunk length by finding next IV or EOF
        if (bytesRead + chunkSize + 16 <= fileStat.size) {
          nextIVIndex = bytesRead + chunkSize + 16;
        }

        const readLen = nextIVIndex - bytesRead;
        const actualRead = fs.readSync(input, encryptedChunk, 0, readLen, bytesRead);

        const decipher = crypto.createDecipheriv('aes-256-cbc', decryptionKey, iv);
        const decrypted = Buffer.concat([
          decipher.update(encryptedChunk.slice(0, actualRead)),
          decipher.final(),
        ]);

        fs.writeSync(output, decrypted);
        bytesRead += actualRead;
      }

      fs.closeSync(input);
      fs.closeSync(output);

    } catch (err) {
      console.log(err);
    }
    console.log('Chunked decryption complete.');
    return `Video decrypted and saved as ${outputPath}`;

  }
  changeExtension(filePath, newExtension) {
    const { dir, name } = path.parse(filePath);
    return path.join(dir, `${name}.${newExtension}`);
  }

  createDynamicDirectory(directoryPath) {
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

}
module.exports = VideoEncryptor;
fs.rmSync
