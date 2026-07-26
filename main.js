// q1
// const path = require("node:path");

// function logFileInfo() {
//   console.log({
//     File: __filename,
//     Dir: __dirname,
//   });
// }

// logFileInfo();

// q2
// const path = require("node:path");

// function getFileName(filePath) {
//   return path.basename(filePath);
// }

// console.log(getFileName("/user/files/report.pdf"));

// q3
// const path = require("node:path");

// function buildPath(file) {
//     return path.posix.format(file);
// }

// console.log(
//     buildPath({
//         dir: "/folder",
//         name: "app",
//         ext: ".js",
//     })
// );

// q4
// const path = require("node:path");

// function getFileExtension(filePath) {
//   return path.extname(filePath);
// }

// console.log(getFileExtension("/docs/readme.md"));

// q5
// const path = require("node:path");

// function getFileInfo(filePath) {
//   const parsed = path.parse(filePath);

//   return {
//     Name: parsed.name,
//     Ext: parsed.ext,
//   };
// }

// console.log(getFileInfo("/home/app/main.js"));

// q6
// const path = require("node:path");

// function isAbsolutePath(filePath) {
//   return path.isAbsolute(filePath);
// }

// console.log(isAbsolutePath("/home/user/file.txt"));

// q7
// const path = require("node:path");

// function joinPath(...segments) {
//   return path.join(...segments);
// }

// console.log(joinPath("src", "components", "App.js"));



// q8
// const path = require("node:path");

// function resolvePath(relativePath) {
//   return path.resolve(relativePath);
// }

// console.log(resolvePath("./index.js"));

// q9
// const path = require("node:path");

// function joinTwoPaths(path1, path2) {
//   return path.join(path1, path2);
// }

// console.log(joinTwoPaths("/folder1", "folder2/file.txt"));

// q10
// const fs = require("node:fs");

// function deleteFile(filePath) {
//   fs.unlink(filePath, (err) => {
//     if (err) {
//       console.error("Error:", err.message);
//       return;
//     }

//     console.log(`${filePath} is deleted.`);
//   });
// }

// deleteFile("Assignment2.pdf");

// q11
// const fs = require("node:fs");

// function createFolder(folderName) {
//   fs.mkdirSync(folderName);
//   console.log("Success");
// }

// createFolder("myFolder");

// q12
// const EventEmitter = require("node:events");

// const emitter = new EventEmitter();

// emitter.on("start", () => {
//   console.log("Welcome event triggered!");
// });

// emitter.emit("start");

// q13
// const EventEmitter = require("node:events");

// const emitter = new EventEmitter();

// emitter.on("login", (username) => {
//   console.log(`User logged in: ${username}`);
// });

// emitter.emit("login", "Ahmed");

// q14
// const fs = require("node:fs");

// function readFile(filePath) {
//     const data = fs.readFileSync(filePath, "utf8");
//     console.log(`The file content => "${data}"`);
// }

// readFile("./notes.txt");
// q15
// const fs = require("node:fs");

// function writeFileAsync(filePath, content) {
//   fs.writeFile(filePath, content, (err) => {
//     if (err) {
//       console.error(err);
//       return;
//     }

//     console.log("File written successfully.");
//   });
// }

// writeFileAsync("./async.txt", "Async save");

// q16
// const fs = require("node:fs");

// function checkExists(filePath) {
//   return fs.existsSync(filePath);
// }

// console.log(checkExists("./notes.txt"));

// q17
// const os = require("node:os");

// function getSystemInfo() {
//   return {
//     Platform: os.platform(),
//     Arch: os.arch(),
//   };
// }

// console.log(getSystemInfo());

// q18
// const fs = require("node:fs");

// function readFileChunks(filePath) {
//   const stream = fs.createReadStream(filePath, {
//     encoding: "utf8",
//   });

//   stream.on("data", (chunk) => {
//     console.log(chunk);
//   });
// }

// readFileChunks("./notes.txt");

// q19
// const fs = require("node:fs");

// function copyFile(source, destination) {
//   const readStream = fs.createReadStream(source);
//   const writeStream = fs.createWriteStream(destination);

//   readStream.pipe(writeStream);

//   writeStream.on("finish", () => {
//     console.log("File copied using streams");
//   });
// }

// copyFile("./notes.txt", "./dest.txt");

// q20
// const fs = require("node:fs");
// const zlib = require("node:zlib");
// const { pipeline } = require("node:stream");

// function compressFile(source, destination) {
//   const readStream = fs.createReadStream(source);
//   const gzip = zlib.createGzip();
//   const writeStream = fs.createWriteStream(destination);

//   pipeline(readStream, gzip, writeStream, (err) => {
//     if (err) {
//       console.error(err);
//       return;
//     }

//     console.log("File compressed successfully.");
//   });
// }

// compressFile("./notes.txt", "./dest.txt");
