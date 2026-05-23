// Standard Expo Metro config. Extends Expo's defaults so Metro stays in sync
// with the SDK; customise here later if needed (e.g. extra asset extensions).
const { getDefaultConfig } = require('expo/metro-config');

/** @type {import('expo/metro-config').MetroConfig} */
const config = getDefaultConfig(__dirname);

module.exports = config;
