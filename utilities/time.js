const moment = require('moment');

export const getDifferenceInDays = (date) => {
  return moment.duration(moment(date).diff(moment())).asDays();
};

export const bidStarted = (bidStart) => {
  return !moment(new Date()).isBefore(moment(bidStart));
};
