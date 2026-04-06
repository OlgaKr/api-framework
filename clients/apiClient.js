const axios = require('axios');
const config = require('../config/config');

const apiClient = axios.create({
    baseURL: config.baseURL,
    headers: {
        'Content-Type': 'application/json'
    }
});

module.exports = apiClient;