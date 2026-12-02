const {User} = require('../../models/users.model')
const {Token} = require('../../models/tokens.model')
const {ApiError} = require('../../utils/api-error.js')
const {__error} = require('../../middlewares/logger.js')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const config = require('../../../config.json')
const {NewDate} = require('../../utils/date.js')

const createAccessToken = async(user,device_id)=>{
    return new Promise(async(resolve,reject)=>{
        try{
            const token = await Token.findOne({user: user,type: "ACCESS_TOKEN"})
            if(token != null){
                if(device_id == token.device_id){
                    const jwtToken = await jwt.sign({
                        user:{
                            id: user.id,
                            username: user.username,
                            device_id: device_id
                        }
                    },
                    config.jwtSecret,
                    {expiresIn: config.jwtExpire}
                    )
                    token.expires_at = NewDate(Date.now()+config.jwtExpire)
                    token.token = jwtToken
                    token.save()
                    resolve(jwtToken)
                }else{
                    __error('auth-service-createAccessToken', 'Token belongs to another device.')
                    throw new ApiError('Token belongs to another device.', 500)
                }
            }else{
                const jwtToken = await jwt.sign({
                    user:{
                        id: user.id,
                        username: user.username,
                        device_id: device_id
                    }
                },
                config.jwtSecret,
                {expiresIn: config.jwtExpire}
                )
                await Token.create({token: jwtToken,user: user,device_id: device_id,type: "ACCESS_TOKEN",expires_at: NewDate(Date.now()+config.jwtExpire)})
                resolve(jwtToken)
            }
        }catch(err){
            __error('auth-service-createAccessToken', err.message, err)
            return reject(null)
        }
    })
}

const createRefreshToken = async(user,device_id)=>{
    return new Promise(async(resolve,reject)=>{
        try{
            const token = await Token.findOne({user: user,type: "REFRESH_TOKEN"})
            if(token != null){
                if(device_id == token.device_id){
                    const jwtToken = await jwt.sign({},
                    config.jwtRefreshSecret,
                    {expiresIn: config.jwtRefreshExpire}
                    )
                    token.expires_at = NewDate(Date.now()+config.jwtRefreshExpire)
                    token.token = jwtToken
                    token.save()
                    resolve(jwtToken)
                }else{
                    __error('auth-service-createRefreshToken', 'Token belongs to another device.')
                    throw new ApiError('Token belongs to another device.', 500)
                }
            }else{
                const jwtToken = await jwt.sign({},
                config.jwtRefreshSecret,
                {expiresIn: config.jwtRefreshExpire}
                )
                await Token.create({token: jwtToken,user: user,device_id: device_id,type: "REFRESH_TOKEN",expires_at: NewDate(Date.now()+config.jwtRefreshExpire)})
                resolve(jwtToken)
            }
        }catch(err){
            __error('auth-service-createRefreshToken', err.message, err)
            return reject(null)
        }
    })
}

exports.register = async (req) => {
    const {username , password , role} = req.body
    const user = await User.findOne({username: username})
    if(user != null){
        __error('authentication-service-register', 'username taken')
        throw new ApiError('username taken', 500)
    }
    const hashPassword = await bcrypt.hash(password,8)
    return await User.create({username: username,password: hashPassword, role: role})
}

exports.login = async (req) => {
    const {username , password ,device_id} = req.body
    const user = await User.findOne({username: username})
    if(user != null){
        if(await bcrypt.compare(password,user.password)){
            return {
                user:{
                    id: user.id,
                    username: user.username,
                    device_id: device_id,
                    role: user.role
                },
                accessToken: await createAccessToken(user,device_id),
                refreshToken: await createRefreshToken(user,device_id)
            }
        }else{
            __error('utils-createRefreshToken', 'Password does not match.')
            throw new ApiError('Password does not match.', 500)
        }
    }else{
        __error('authentication-service-login', 'Username does not exist.')
        throw new ApiError('Username does not exist.', 500)
    }
}

exports.refresh = async (req) => {
    const {refresh_token, device_id} = req.body
    const token = await Token.findOne({token: refresh_token,type: "REFRESH_TOKEN"}).catch((err) => {
        __error('auth-service-refresh-tokenFind', "unexpected error")
        throw new ApiError('unexpected error', 500)
    })
    if(token){
        const user = await User.findOne({id: token.user_id}).catch((err) => {
            __error('auth-service-refresh-tokenFind', "unexpected error")
            throw new ApiError('unexpected error', 500)
        })
        if(user){
            return {
                user:{
                    id: user.id,
                    username: user.username,
                    device_id: device_id
                },
                accessToken: await createAccessToken(user,device_id),
            }
        } else {
            __error('auth-service-refresh-tokenUser', "Refresh token does not exist.")
            throw new ApiError('User does not exist.', 500)
        }
    } else {
        __error('auth-service-refresh-tokenFind', "Refresh token does not exist.")
        throw new ApiError('Refresh token does not exist.', 500)
    }
}