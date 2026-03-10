# Appium_TS (Mobile GUI Automation - TypeScript)

Automation testing cho **mobile GUI (Android + iOS)** bằng **Appium 2 + WebdriverIO + TypeScript**.

## Yêu cầu môi trường (Windows)

- **Node.js**: khuyến nghị bản LTS
- **Java JDK** (cho Android tooling)
- **Android Studio** + tạo **Android Emulator** (hoặc dùng thiết bị thật)
- Thiết lập biến môi trường Android:
  - `ANDROID_HOME` trỏ tới Android SDK
  - Thêm vào `PATH`: `platform-tools`, `emulator`, `tools` (tuỳ máy)

## Cài đặt

```bash
npm install
```

## Cài driver cho Appium 2 (Android)

```bash
npx appium driver install uiautomator2
```

## Cài driver cho Appium 2 (iOS)

> iOS automation **bắt buộc chạy trên macOS** (cần Xcode, WebDriverAgent).

```bash
npx appium driver install xcuitest
```

## Chuẩn bị app để test

- Đặt file `.apk` vào thư mục `apps/`
- Mặc định project sẽ tự tìm theo thứ tự:
  - `apps/TheApp.apk`
  - `TheApp.apk`
  - `apps/ApiDemos-debug.apk`
- Nếu bạn muốn dùng app mẫu, bạn có thể lấy `ApiDemos-debug.apk` từ repo Appium (thư mục sample apps) và copy vào `apps/`.

Bạn có thể override bằng biến môi trường:

```bash
set APP_PATH=D:\path\to\your-app.apk
```

> Windows lưu ý: nếu đường dẫn có **ký tự có dấu** (Unicode), đôi khi Android tools (apksigner/aapt) sẽ báo không tìm thấy file.
> Cách chắc chắn nhất: đặt APK ở đường dẫn **không dấu**, ví dụ `D:\apk\TheApp.apk`, rồi set `APP_PATH` theo đường dẫn đó.

## Bật emulator / kết nối thiết bị (Android)

- Bật Android Emulator trong Android Studio (hoặc cắm thiết bị thật và bật USB debugging)
- Kiểm tra thiết bị đã thấy bởi ADB:

```bash
adb devices
```

## Chạy Appium server

Mở 1 terminal:

```bash
npm run appium
```

## Chạy test

```bash
npm run test:android
```

Chạy theo platform:

```bash
npm run test:android
npm run test:ios
```

## Tuỳ biến thiết bị (tuỳ chọn)

Bạn có thể set thêm:

```bash
set DEVICE_NAME=Android Emulator
set PLATFORM_VERSION=14
set UDID=emulator-5554
```

## Cấu trúc thư mục

- `wdio.android.conf.ts`: cấu hình Android
- `wdio.ios.conf.ts`: cấu hình iOS
- `src/pages/`: Page Object (screen)
- `src/tests/`: test cases
- `apps/`: chứa file app (Android: `.apk`, iOS: `.app`/`.ipa`)

## Ghi chú iOS (quan trọng)

- **Windows không chạy được iOS automation**. Bạn vẫn có thể viết TS test ở Windows, nhưng để chạy iOS cần copy project sang **macOS**.
- iOS app path thường là:
  - **Simulator**: file `.app`
  - **Real device**: file `.ipa`
- Có thể set biến môi trường khi chạy iOS:

```bash
export APP_PATH="/path/to/TestApp.app"
export DEVICE_NAME="iPhone 15"
export PLATFORM_VERSION="17.2"
export UDID="YOUR_UDID"
export XCODE_ORG_ID="YOUR_TEAM_ID"
export UPDATED_WDA_BUNDLE_ID="com.yourcompany.WebDriverAgentRunner"
```