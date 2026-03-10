import { browser, expect } from '@wdio/globals';

describe('iOS - Smoke', () => {
  it('launches the app session', async function () {
    if (!browser.isIOS) this.skip();
    expect(browser.isIOS).toBeTruthy();
  });
});

