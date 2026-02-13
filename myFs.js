const fs = require('fs');
const path = require('path');

const writeFile = (filePath, content) => {
    fs.writeFile(filePath, content, 'utf8', (err) => {
        if (err) throw err;
        console.log(`Файл ${filePath} успешно записан (асинхронно)`);
    });
};

const readFile = (filePath) => {
    try {
        const data = fs.readFileSync(filePath, 'utf8');
        return data;
    } catch (err) {
        console.error("Ошибка чтения:", err.message);
    }
};

const cleanFileNoise = (filePath) => {
    fs.readFile(filePath, 'utf8', (err, data) => {
        if (err) throw err;

        const cleanedData = data.replace(/\d+/g, '').toLowerCase();
        
        fs.writeFile(filePath, cleanedData, (err) => {
            if (err) throw err;
            console.log(`Шум из файла ${filePath} удален`);
        });
    });
};

const createFolder = (dirPath) => {
    if (!fs.existsSync(dirPath)) {
        fs.mkdirSync(dirPath);
        console.log(`Папка ${dirPath} создана`);
    }
};

module.exports = {
    writeFile,
    readFile,
    cleanFileNoise,
    createFolder
};