import dayjs from 'dayjs'
import React from 'react'

interface DateFormatProps {
    date?: string
    isTime?: boolean
}

const DateFormat: React.FC<DateFormatProps> = ({ date, isTime }) => {
    if (date) {
        const format = isTime ? 'DD/MM/YYYY HH:mm:ss' : 'DD/MM/YYYY'
        const dateFm = dayjs(date).format(format)
        return <>{dateFm}</>
    }
    return null
}

export default DateFormat
