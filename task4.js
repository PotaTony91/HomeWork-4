// Задача 1: создание пользователя
function createUser(name) {
    return { name };
}

// Задача 2: создание администратора на основе пользователя
function createAdmin(user) {
    const admin = Object.assign({}, user);
    admin.role = 'admin';
    return admin;
}

// Задача 3: деструктуризация объекта
function getUserInfo(admin) {
    const { name, age, role } = admin;
    return `Имя: ${name}, Возраст: ${age}, Роль: ${role}`;
}

module.exports = { createUser, createAdmin, getUserInfo };