const apiClient = require('../clients/apiClient');

class CommentsController {

    async getAllComments() {
        const response = await apiClient.get('/comments');
        return response;
    }

    async getCommentsByPostId(postId) {
        const response = await apiClient.get(`/comments?postId=${postId}`);
        return response;
    }

}

module.exports = new CommentsController();