const {User,Token} = require('../../models')
const {ApiError} = require('../../utils/api-error.js')
const {__error} = require('../../middlewares/logger.js')
const {createAccessToken} = require('../../utils/create-tokens.js')

exports.getAccess = async(req)=>{
    const {refresh_token, device_id} = req.body
    const token = await Token.findOne({where:{token: refresh_token,type: "REFRESH_TOKEN"}}).catch((err) => {
        __error('refresh-service-getAccess-tokenFind', "unexpected error")
        throw new ApiError('unexpected error', 500)
    })
    if(token){
        const user = await User.findOne({where:{id: token.user_id}}).catch((err) => {
            __error('refresh-service-getAccess-tokenFind', "unexpected error")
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
            __error('refresh-service-getAccess-tokenUser', "Refresh token does not exist.")
            throw new ApiError('User does not exist.', 500)
        }
    } else {
        __error('refresh-service-getAccess-tokenFind', "Refresh token does not exist.")
        throw new ApiError('Refresh token does not exist.', 500)
    }
}

exports.logout = async(req)=>{
    const {refresh_token} = req.body
    const token = await Token.findOne({where:{token: refresh_token,type: "REFRESH_TOKEN"}}).catch((err) => {
        __error('refresh-service-logout-tokenFind', "unexpected error")
        throw new ApiError('unexpected error', 500)
    })
    if(token){
        const user = await User.findOne({where:{id: token.user_id}}).catch((err) => {
            __error('refresh-service-logout-tokenFind', "unexpected error")
            throw new ApiError('unexpected error', 500)
        })
        if(user){
            await Token.destroy({where: {user_id:user.id}}).catch((err) => {
                __error('refresh-service-logout-tokenDelete', err.message,err)
                throw new ApiError('unexpected error', 500)
            })
            return ''
        } else {
            __error('refresh-service-logout-userFind', "User does not exist.")
            throw new ApiError('User does not exist.', 500)
        }
    } else {
        __error('refresh-service-logout-tokenFind', "Token does not exist.")
        throw new ApiError('Token does not exist.', 500)
    }
}