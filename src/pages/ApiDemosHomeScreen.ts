import { BaseScreen } from './BaseScreen';

class ApiDemosHomeScreen extends BaseScreen {
  get appMenu() {
    return $('~App');
  }

  async openAppMenu() {
    await this.tap(this.appMenu);
  }
}

export default new ApiDemosHomeScreen();

