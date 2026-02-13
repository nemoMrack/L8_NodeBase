const { loadUsers } = require('./fetchModule');
const { sortStrings } = require('./sortModule');
const myFs = require('./myFs');

async function main() {
    console.log("Начинаю загрузку пользователей из интернета...");
    
    const response = await loadUsers();

    if (response.error) {
        console.error("❌ Ошибка:", response.error);
        return;
    }

    const names = response.data.map(user => user.name);
    const sortedNames = sortStrings(names);
    const emails = response.data.map(user => user.email);

    myFs.createFolder('users');

    myFs.writeFile('./users/names.txt', sortedNames.join('\n'));
    myFs.writeFile('./users/emails.txt', emails.join('\n'));

    console.log("УСПЕХ!");
    console.log("Папка 'users' создана. Имена отсортированы, почты сохранены.");
}

main();