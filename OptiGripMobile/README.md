# OptiGrip Mobile — real app source

This is a production-oriented Expo/React Native mobile application foundation for the OptiGrip hardware described in the project brief.

## What is implemented
- Native mobile navigation and accessible UI
- Dashboard with hardware status
- Writing mode with live camera preview, guidance controls and local notebook saving
- Reading mode with native camera permission and OCR API integration point
- Native text-to-speech using Expo Speech
- Device settings and Raspberry Pi connection configuration
- Bluetooth scan/connect foundation for the Raspberry Pi hub
- Caregiver accessibility profile
- Secure-vault UI with a clear warning that real medical storage needs a secure backend

## Run on your laptop
1. Install Node.js LTS.
2. Install dependencies: `npm install`
3. Start: `npx expo start`
4. For Android: `npx expo start --android` or scan the Expo QR with Expo Go.

For a standalone Android/iOS build, use Expo Application Services (EAS) after configuring signing credentials.

## Raspberry Pi integration
Set `extra.apiBaseUrl` in `app.json` to the Raspberry Pi service address. The mobile app expects:
- GET `/api/status`
- POST `/api/reading/ocr` with multipart image field `image`
- POST `/api/writing/strokes` with JSON stroke/session data
- POST `/api/settings` with JSON settings

BLE service UUIDs are intentionally configurable in `src/config.ts` because the exact Pi BLE GATT implementation has not been supplied.

## Important
The mobile app can be real software, but hardware AI behavior cannot be truthfully completed without the Raspberry Pi-side service, camera calibration parameters, BLE GATT UUIDs, and the trained/selected OCR + handwriting models. This project therefore contains the real mobile integration points rather than pretending those unknown hardware interfaces already exist.
