import { browser, expect } from '@wdio/globals';

describe('Android - Smoke', () => {
  it('creates a session and launches the app', async function () {
    if (!browser.isAndroid) this.skip();

    const pkg = (await browser.execute('mobile: getCurrentPackage')) as string;
    const activity = (await browser.execute('mobile: getCurrentActivity')) as string;
    expect(pkg).toBeTruthy();
    expect(activity).toBeTruthy();
  });
});

