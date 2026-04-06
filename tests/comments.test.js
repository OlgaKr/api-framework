const commentsController = require('../controllers/commentsController');

describe('Comments API tests', () => {

    test('Get all comments', async () => {
        const response = await commentsController.getAllComments();

        expect(response.status).toBe(200);
        expect(response.data.length).toBeGreaterThan(0);
    });

    test('Get comments by post id', async () => {
        const response = await commentsController.getCommentsByPostId(1);

        expect(response.status).toBe(200);
        expect(response.data[0].postId).toBe(1);
    });

});