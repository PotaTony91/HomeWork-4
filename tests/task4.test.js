const { createUser, createAdmin, getUserInfo } = require('../task4');

describe('Task 4: objects', () => {
    describe('createUser', () => {
        test('should create a user with the given name', () => {
            const user = createUser('Antony');
            expect(user).toEqual({ name: 'Antony' });
        });

        test('should create a user with empty string as name', () => {
            const user = createUser('');
            expect(user).toEqual({ name: '' });
        });

        test('should create a user with age being undefined initially', () => {
            const user = createUser('John');
            expect(user.age).toBeUndefined();
        });
    });

    describe('createAdmin', () => {
        test('should create an admin based on the user', () => {
            const user = createUser('Antony');
            const admin = createAdmin(user);
            
            expect(admin).toHaveProperty('name', 'Antony');
            expect(admin).toHaveProperty('role', 'admin');
        });

        test('should not modify the original user', () => {
            const user = createUser('Antony');
            const admin = createAdmin(user);
            
            expect(user).not.toHaveProperty('role');
            expect(admin).toHaveProperty('role', 'admin');
        });

        test('should create a new object (not the same reference)', () => {
            const user = createUser('Antony');
            const admin = createAdmin(user);
            
            expect(admin).not.toBe(user);
        });
    });

    describe('getUserInfo', () => {
        test('should return formatted user info', () => {
            const user = createUser('Antony');
            user.age = 25;
            const admin = createAdmin(user);
            
            const info = getUserInfo(admin);
            expect(info).toBe('Имя: Antony, Возраст: 25, Роль: admin');
        });

        test('should handle missing age', () => {
            const user = createUser('Antony');
            const admin = createAdmin(user);
            
            const info = getUserInfo(admin);
            expect(info).toBe('Имя: Antony, Возраст: undefined, Роль: admin');
        });
    });
});