const postsController = require('../controllers/postsController');
const postsData = require('../test_data/postsData');

describe('Posts API tests', () => {

    test('Get all posts', async () => {
        const response = await postsController.getAllPosts();

        expect(response.status).toBe(200);
        expect(response.data.length).toBeGreaterThan(0);
    });

    test('Get post by id', async () => {
        const response = await postsController.getPostById(1);

        expect(response.status).toBe(200);
        expect(response.data.id).toBe(1);
    });

    test('Create new post', async () => {
        const response = await postsController.createPost(postsData.newPost);

        expect(response.status).toBe(201);
        expect(response.data.title).toBe(postsData.newPost.title);
    });

});