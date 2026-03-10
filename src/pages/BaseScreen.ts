export class BaseScreen {
  async tap(el: ChainablePromiseElement | WebdriverIO.Element) {
    const element = (await el) as WebdriverIO.Element;
    await element.waitForDisplayed({ timeout: 20000 });
    await element.click();
  }

  async isShown(el: ChainablePromiseElement | WebdriverIO.Element) {
    const element = (await el) as WebdriverIO.Element;
    return await element.isDisplayed();
  }
}

