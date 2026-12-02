const jwt = require('jsonwebtoken')
const catchAsync = require('../utils/catch-async.js')
const config = require('../../config.json')
const {ApiError} = require('../utils/api-error.js')
const {__error} = require('./logger.js')
const {NewDate} = require('../utils/date.js')
const { Token } = require('../models/tokens.model.js')
const { __t } = require('../utils/i18n.js')

const authenticateRole = catchAsync(async (req ,res ,next) => {
    let token;
    const header = req.headers.Authorization || req.headers.authorization;
    if(header && header.startsWith("Bearer")){
        token = header.split(" ")[1]
        if(!token){
            __error('authentication-middleware-authenticate', 'Unauthorized.')
            throw new ApiError('Unautorized1', 401)
        }
        try{
            const userToken = await Token.findOne({token: token,type: 'ACCESS_TOKEN'}).populate('user')
            if(userToken){
                if(Date.parse(userToken.expires_at) > Date.parse(NewDate())){
                    const decoded = jwt.verify(token,config.jwtSecret)
                    if(decoded.user.id == userToken.user.id){
                        global.__activeUser = userToken.user
                    } else {
                        __error('authentication-middleware-authenticate', 'Unauthorized.')
                        throw new ApiError('Unautorized2', 401)              
                    }
                } else {
                    __error('authentication-middleware-authenticate', (__t('test')))
                        throw new ApiError((__t('test')), 401)     
                }
            } else {
                __error('authentication-middleware-authenticate', 'Unauthorized.')
                throw new ApiError('Unautorized4', 401)              
            }
        }
        catch(err){
            __error('authentication-middleware-authenticate', err.message,err)
            throw  new ApiError(err.message, 401)
        }
    }else{
        __error('authentication-middleware-authenticate', 'Unauthorized.')
        throw new ApiError('Unautorized5', 401)
    }
    next()
})

module.exports = (...roles) => catchAsync(async (req, res, next) => {
    try{
        await new Promise((resolve, reject) => {
            authenticateRole(req, res, (err) => {
                if (err) {
                    reject(err);
                } else {
                    resolve();
                }
            });
        }).catch((err) => {
            throw new ApiError(err.message, 401);
        });
        if(global.__activeUser == null) throw  new ApiError('No active User', 401)
        if(roles){
            if(!roles.includes('ADMIN') && !roles.includes('SUPER_ADMIN')) roles.push('ADMIN')
            if(!roles.includes('SUPER_ADMIN')) roles.push('SUPER_ADMIN')
            if(roles.includes(global.__activeUser.role)){
                next()
            }else{
                throw  new ApiError('Unauthorized.', 401)
            }
        }else{
            next()
        }
    } catch(err){
        __error('authentication-middleware-authenticate', err.message,err)
        throw  new ApiError(err.message, 401)
    }
})