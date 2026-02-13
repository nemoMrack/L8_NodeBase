const os = require('os');
const path = require('path');

require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

function getOsInfo() {
    const mode = process.env.MODE;
    
    if (mode !== 'admin') {
        console.log(`Доступ ограничен. Текущий режим: ${mode}. Для работы нужен admin.`);
        return;
    }

    const freeGB = (os.freemem() / 1024 / 1024 / 1024).toFixed(2);

    console.log("--- Информация о системе ---");
    console.log(`Платформа: ${os.platform()}`);
    console.log(`Свободная память: ${freeGB} GB`);
    console.log(`Главная директория: ${os.homedir()}`);
    console.log(`Имя хоста: ${os.hostname()}`);
    
    if (Number(freeGB) > 4) {
        console.log("✅ Памяти достаточно (более 4ГБ)");
    } else {
        console.log("⚠️ Маловато памяти (менее 4ГБ)");
    }
}

console.log("-----------------------------------------");
console.log(`🚀 ТЕКУЩИЙ РЕЖИМ: ${process.env.MODE}`);
console.log("-----------------------------------------");

getOsInfo();