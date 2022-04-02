/*
* Due Dilly - Admin Template
* Author: nouthemes
* Homepage: https://themeforest.net/user/nouthemes/portfolio
* Created at: n/a
* Updated at: n/a

* */
const withPlugins = require('next-compose-plugins');
const withImages = require('next-images');

const nextSettings = {
  env: {
    title: 'Due Dilly',
    titleDescription: '',
  },
  serverRuntimeConfig: {
    // Will only be available on the server side
    rollbarServerToken: '27829e4a4eae472b9998473956310ccf',
  },
  publicRuntimeConfig: {
    // Will be available on both server and client
    rollbarClientToken: 'be5567bcd26d4185aaaf359a1bff8064',
  },
};

module.exports = withPlugins([withImages(), nextSettings]);
