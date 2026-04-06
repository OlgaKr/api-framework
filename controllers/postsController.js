const apiClient = require('../clients/apiClient');

class PostsController {

    async getAllPosts() {
        const response = await apiClient.get('/posts');
        return response;
    }

    async getPostById(id) {
        const response = await apiClient.get(`/posts/${id}`);
        return response;
    }

    async createPost(data) {
        const response = await apiClient.post('/posts', data);
        return response;
    }

}

module.exports = new PostsController();