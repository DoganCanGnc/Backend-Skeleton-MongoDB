const moment = require('moment-timezone')

exports.NewDate = (date = null) => {
    const newDate = date ? moment(date) : moment()
    return new Date(Date.UTC(newDate.year(), newDate.month(), newDate.date(), newDate.hour(), newDate.minute(), newDate.second(), newDate.millisecond()));
}