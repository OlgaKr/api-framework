const apiClient = require('../clients/apiClient');

class UsersController {

    async getAllUsers() {
        const response = await apiClient.get('/users');
        return response;
    }

    async getUserById(id) {
        const response = await apiClient.get(`/users/${id}`);
        return response;
    }

}

module.exports = new UsersController();