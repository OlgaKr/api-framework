const usersController = require('../controllers/usersController');

describe('Users API tests', () => {

    test('Get all users', async () => {
        const response = await usersController.getAllUsers();

        expect(response.status).toBe(200);
        expect(response.data.length).toBeGreaterThan(0);
    });

    test('Get user by id', async () => {
        const response = await usersController.getUserById(1);

        expect(response.status).toBe(200);
        expect(response.data.id).toBe(1);
        expect(response.data).toHaveProperty('email');
    });

});