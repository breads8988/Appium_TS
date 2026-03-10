import { BaseScreen } from './BaseScreen';

class ApiDemosAlertDialogsScreen extends BaseScreen {
  get okCancelLongMessageRow() {
    return $('android=new UiSelector().text("OK Cancel dialog with a long message")');
  }

  get okButton() {
    return $('android=new UiSelector().resourceId("android:id/button1")');
  }

  async openOkCancelLongMessageDialog() {
    await this.tap(this.okCancelLongMessageRow);
  }

  async confirmOk() {
    await this.tap(this.okButton);
  }
}

export default new ApiDemosAlertDialogsScreen();

