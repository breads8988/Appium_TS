import path from 'node:path';

/**
 * iOS chỉ chạy được trên macOS (cần Xcode).
 * APP_PATH cho iOS thường là đường dẫn tới .app (Simulator) hoặc .ipa (real device).
 */
const appPath =
  process.env.APP_PATH || path.join(process.cwd(), 'apps', 'TestApp.app');

const deviceName = process.env.DEVICE_NAME || 'iPhone 15';
const platformVersion = process.env.PLATFORM_VERSION; // ví dụ: 17.2
const udid = process.env.UDID; // simulator UDID hoặc device UDID

/**
 * Các biến môi trường hay dùng khi chạy real device:
 * - XCODE_ORG_ID: Apple Team ID
 * - UPDATED_WDA_BUNDLE_ID: ví dụ com.yourcompany.WebDriverAgentRunner
 */
const xcodeOrgId = process.env.XCODE_ORG_ID;
const updatedWDABundleId = process.env.UPDATED_WDA_BUNDLE_ID;

export const config: WebdriverIO.Config = {
  runner: 'local',
  specs: ['./src/tests/ios/**/*.ts'],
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
      platformName: 'iOS',
      'appium:automationName': 'XCUITest',
      'appium:deviceName': deviceName,
      ...(platformVersion ? { 'appium:platformVersion': platformVersion } : {}),
      ...(udid ? { 'appium:udid': udid } : {}),
      'appium:app': appPath,
      'appium:newCommandTimeout': 120,
      'appium:noReset': false,
      ...(xcodeOrgId ? { 'appium:xcodeOrgId': xcodeOrgId } : {}),
      ...(updatedWDABundleId
        ? { 'appium:updatedWDABundleId': updatedWDABundleId }
        : {})
    }
  ],

  mochaOpts: {
    ui: 'bdd',
    timeout: 10 * 60 * 1000
  }
};

