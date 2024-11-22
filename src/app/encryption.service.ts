const VideoEncryptor  = require("video-encryptor")
const videoEncryptor = new VideoEncryptor();


const videoPath = "src/assets/decrypted-video.mp4";
const encryptionKey = "Raksha";
const encryptedFilePath = "encrypted-video";
videoEncryptor.encryptVideo(videoPath, encryptionKey, encryptedFilePath);

const decryptedVideoPath = "decrypted-video";
videoEncryptor.decryptVideo(
  encryptedFilePath,
  encryptionKey,
  decryptedVideoPath
);