exports.ApiError = class ApiError extends Error{
    constructor(message,statusCode=400,errorConst=null,isOperational=true,stack=''){
        super(message)
        this.statusCode = statusCode
        this.errorConst = errorConst
        this.isOperational = isOperational
        this.name = this.constructor.name;
        if(stack){
            this.stack = stack
        }else{
            Error.captureStackTrace(this, this.constructor);
        }
    }
}

