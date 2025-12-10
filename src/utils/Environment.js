import { string } from 'prop-types';

const getAllSettings = () => {
  return {
    ENV: getConfig('ENV'),
    API_URL: getConfig('API_URL'),
    VERSION: getConfig('VERSION'),
    VERSION_DATE: getConfig('VERSION_DATE')
  };
};

const getConfig = (key) => {
  if (!process.env.REACT_APP_ENV) {
    return null;
  }

  let envKey = 'REACT_APP_' + key;
  let envKeyByProfile = 'REACT_APP_' + process.env.REACT_APP_ENV.toUpperCase() + '_' + key;
  if (process.env[envKey]) {
    return process.env[envKey];
  } else if(process.env[envKeyByProfile]) {
    return process.env[envKeyByProfile];
  } else {
    return null;
  }
};

export default Object.freeze({
  ENV: 'ENV',
  API_URL:'API_URL',
  VERSION: 'VERSION',
  VERSION_DATE: 'VERSION_DATE',
  ADDRESS_KEY:"ADDRESS_KEY",
  VENDOR_API_URL:"VENDOR_API_URL",
  getAllSettings,
  getConfig
});
