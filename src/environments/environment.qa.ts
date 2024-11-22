import packageInfo from '../../package.json';

export const environment = {
  production: false,
  qa: true,
  baseURL: '/lms-qa/',
  title: 'This is QA environment',
  apiURL: 'https://test.vykohms.com:5113/',
  appVersion: packageInfo.version,
  socketUrl : ''
};
