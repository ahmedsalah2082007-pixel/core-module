const path = require("node:path");
const fs = require("node:fs");

// A
// 1
// function names()
// {
//     console.log({"File" : __filename , "Dir" : __dirname});
// }
// names();

// 2
// function getName(x)
// {
//     return x.split("/").pop();
// } 
// console.log(getName("/user/files/report.pdf"));

// 3
// function build(x)
// {
//     return path.format(x);
// }
// console.log(build({
//   root: 'f:\\',
//   dir: 'f:\\ImportantFile\\Route\\W3\\workshop3',
//   base: 'index.js',
//   ext: '.js',
//   name: 'index'
// }));

// 4
// function getExt(x)
// {
//     return path.extname(x);
// }
// console.log(getExt("/docs/readme.md"));

// 5
// function getExt_Name(x)
// {
//     return {name : path.parse(x).name ,ext : path.parse(x).ext};
// }
// console.log(getExt_Name("/home/app/main.js"));


// 6
// function check(x)
// {
//     return path.isAbsolute(x);
// }
// console.log(check("/home/app/main.js"));

// 7
// function add(...x)
// {
//     return path.join(...x);
// }
// console.log(add("src","components", "App.js"));

// 8
// function conversion(x)
// {
//     return path.resolve(x);
// }
// console.log(conversion("main.js"));

// 9
// function add(...x)
// {
//     return path.join(...x);
// }
// console.log(add("/folder1", "folder2/file.txt"));


// 10
// function remove(x)
// {
//     fs.unlink(x, (err) => {
//     err ? console.log('Error from file', err) : console.log('done');
// });
// }
// remove("txt.txt");

// 11
// function create(x)
// {
//     fs.mkdirSync(x, console.log('Success'))
// }
// create("txt");

const EventEmitter = require("events");

const emitter = new EventEmitter();

// 12
// emitter.on("start", function () {
//     console.log("Welcome event triggered!");
// });

// emitter.emit("start");

// 13
// emitter.on("login", function (username) {
//     console.log(`user logged in: ${username}`);
// });

// emitter.emit("login", "ahmed");

// 14
// function read(file) {
//     const data = fs.readFileSync(file, "utf8");
//     console.log(data);
// }

// read("assignment_2/txt.txt");

// 15
// function write(path, content) {
//     fs.writeFile(path, content, function (err) {
//         if (err) {
//             console.log(err);
//         } else {
//             console.log("done");
//         }
//     });
// }

// write("assignment_2/async.txt", "Async save");


// 16
// function check(x) {
//     return fs.existsSync(x);
// }
// console.log(check("assignment_2"));

const os = require("os");

// 17
// function getInfo() {
//     return {
//         Platform: os.platform(),
//         Arch: os.arch()
//     };
// }
// console.log(getInfo());


// 18
// function read(x) {
//     const stream = fs.createReadStream(x);
//     stream.on("data", function (chunk) {
//         console.log(chunk.toString());
//     });
// }
// read("assignment_2/txt.txt");


// 19
// function copy(x, y) {
//     const readStream = fs.createReadStream(x);
//     const writeStream = fs.createWriteStream(y);

//     readStream.pipe(writeStream);

//     writeStream.on("finish", function () {
//         console.log("done");
//     });
// }

// copy("assignment_2/async.txt", "assignment_2/txt.txt");


// 20
// const zlib = require("zlib");
// const { pipeline } = require("stream");

// function compressFile(source, dest) {
//     pipeline(
//         fs.createReadStream(source),
//         zlib.createGzip(),
//         fs.createWriteStream(dest),
//         function (err) {
//             if (err) {
//                 console.log(err);
//             } else {
//                 console.log("done");
//             }
//         }
//     );
// }

// compressFile("assignment_2/async.txt", "assignment_2/data.txt.gz");
