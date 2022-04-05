// RollbarErrorTracking.js
import Rollbar from 'rollbar';

export const RollbarErrorTracking = (() => {
  const RollbarObj = new Rollbar({
    accessToken: `be5567bcd26d4185aaaf359a1bff8064`,
    captureUncaught: true,
    captureUnhandledRejections: true,
    payload: {
      environment: process.env.NODE_ENV,
    },
  });
  const logErroInfo = (info) => {
    RollbarObj.info(info);
  };
  const logErrorInRollbar = (error) => {
    throw new Error(error);
  };
  return { logErroInfo, logErrorInRollbar };
})();
export default RollbarErrorTracking;
