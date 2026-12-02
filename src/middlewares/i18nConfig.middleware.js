const jwt = require('jsonwebtoken')
const catchAsync = require('../utils/catch-async.js')
const i18n = require('i18n');
const path = require('path');

module.exports = catchAsync(async (req, res, next) => {
    i18n.configure({
        locales: ['tr', 'en'],
        directory: path.join(__dirname, '..', 'locales'),
        defaultLocale: 'tr',
        updateFiles: false,
        objectNotation: true,
        keySeparator: '.'
    });
    i18n.init(req, res);
    i18n.setLocale('tr');
    next();
})