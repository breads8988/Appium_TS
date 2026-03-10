import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const appFromEnv = process.env.APP_PATH;
const defaultAppCandidates = [
  path.join(process.cwd(), 'apps', 'TheApp.apk'),
  path.join(process.cwd(), 'TheApp.apk'),
  path.join(process.cwd(), 'apps', 'ApiDemos-debug.apk')
];

const rawAppPath =
  appFromEnv ||
  defaultAppCandidates.find((p) => fs.existsSync(p)) ||
  defaultAppCandidates[0];

function ensureAsciiPathForJavaTools(p: string) {
  if (!fs.existsSync(p)) return p;
  const isAsciiOnly = /^[\x00-\x7F]*$/.test(p);
  if (isAsciiOnly) return p;

  const destDir = path.join(os.tmpdir(), 'appium-ts');
  fs.mkdirSync(destDir, { recursive: true });

  const safeName = path.basename(p).replace(/[^\x00-\x7F]/g, '_');
  const destPath = path.join(destDir, safeName);
  fs.copyFileSync(p, destPath);
  return destPath;
}

const appPath = ensureAsciiPathForJavaTools(rawAppPath);

const deviceName = process.env.DEVICE_NAME || 'Android Emulator';
const platformVersion = process.env.PLATFORM_VERSION;
const udid = process.env.UDID;

export const config: WebdriverIO.Config = {
  runner: 'local',
  specs: ['./src/tests/android/**/*.ts'],
  maxInstances: 1,
  logLevel: 'info',
  bail: 0,
  hostname: '127.0.0.1',
  port: 4723,
  path: '/',
  baseUrl: '',
  waitforTimeout: 20000,
  connectionRetryTimeout: 120000,
  connectionRetryCount: 2,

  framework: 'mocha',
  reporters: ['spec'],
  tsConfigPath: './tsconfig.json',

  capabilities: [
    {
      platformName: 'Android',
      'appium:automationName': 'UiAutomator2',
      'appium:deviceName': deviceName,
      ...(platformVersion ? { 'appium:platformVersion': platformVersion } : {}),
      ...(udid ? { 'appium:udid': udid } : {}),
      'appium:app': appPath,
      'appium:newCommandTimeout': 120,
      'appium:noReset': false
    }
  ],

  mochaOpts: {
    ui: 'bdd',
    timeout: 10 * 60 * 1000
  }
};

