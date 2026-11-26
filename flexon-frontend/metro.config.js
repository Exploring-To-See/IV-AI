const path = require('node:path');

const { getDefaultConfig } = require('expo/metro-config');
const { withNativeWind } = require('nativewind/metro');

const config = getDefaultConfig(__dirname);

// Keep Metro out of folders that are not source: the built export, test output
// and the read-only reference material. Nothing in the bundle may come from them.
const escape = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const ignored = ['dist', 'test-results', 'playwright-report', 'reference', 'docs'].map(
  (folder) => new RegExp(`^${escape(path.join(__dirname, folder))}${escape(path.sep)}.*`),
);
const existing = config.resolver.blockList;
config.resolver.blockList = [
  ...(Array.isArray(existing) ? existing : [existing]),
  ...ignored,
].filter(Boolean);

module.exports = withNativeWind(config, { input: './global.css' });
