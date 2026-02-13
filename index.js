require('dotenv').config();
console.log(`Студент: ${process.env.NAME} ${process.env.SURNAME}, Группа: ${process.env.GROUP}`);

const myFs = require('./myFs');

myFs.createFolder('test_data');
myFs.writeFile('./test_data/notes.txt', 'HELLO World 123! This IS Node.js 2026');

setTimeout(() => {
    myFs.cleanFileNoise('./test_data/notes.txt');
}, 1000);