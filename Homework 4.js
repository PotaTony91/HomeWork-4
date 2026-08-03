//Задача 1
const user = {
name: 'Antony'
};

let ageInput = prompt ("Введите свой возраст");

user.age = Number(ageInput);

console.log (user);

//Задача 2

const admin = Object.assign({}, user);

admin.role = 'admin';

console.log (admin);

//Задача 3

const {name, age, role} = admin;

console.log("Имя:", name);
console.log("Возраст:", age);
console.log("Роль:", role);