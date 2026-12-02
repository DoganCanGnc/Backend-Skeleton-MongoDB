const i18n = require('i18n')

const __locale = () => {
    return i18n.locale
}

const __t = (key, ...options) => {
    return i18n.__(key,{options})
}

module.exports = {__locale,__t}