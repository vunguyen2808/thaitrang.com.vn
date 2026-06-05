import dayjs from 'dayjs';
import React from 'react';

const DateFormat = ({date, isTime}) => {
  if (date) {
    const format = isTime ? 'DD/MM/YYYY HH:mm:ss Z' : 'DD/MM/YYYY';
    const dateFm = dayjs(date).format(format);
    return <>{dateFm}</>;
  }
  return null;
};

export default DateFormat;
