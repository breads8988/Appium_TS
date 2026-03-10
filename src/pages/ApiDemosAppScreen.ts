import { BaseScreen } from './BaseScreen';

class ApiDemosAppScreen extends BaseScreen {
  get alertDialogs() {
    return $('~Alert Dialogs');
  }

  async openAlertDialogs() {
    await this.tap(this.alertDialogs);
  }
}

export default new ApiDemosAppScreen();

