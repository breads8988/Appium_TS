import path from 'node:path';

const appPath =
  process.env.APP_PATH || path.join(process.cwd(), 'apps', 'ApiDemos-debug.apk');

const deviceName = process.env.DEVICE_NAME || 'Android Emulator';
const platformVersion = process.env.PLATFORM_VERSION;
const udid = process.env.UDID;

export const config: WebdriverIO.Config = {
  runner: 'local',
  specs: ['./src/tests/**/*.ts'],
  maxInstances: 1,
  logLevel: 'info',
  bail: 0,
  baseUrl: '',
  waitforTimeout: 20000,
  connectionRetryTimeout: 120000,
  connectionRetryCount: 2,

  services: [
    [
      'appium',
      {
        logPath: './logs',
        args: {
          address: '127.0.0.1',
          port: 4723
        }
      }
    ]
  ],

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

