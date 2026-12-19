# 🔊 Whistle Counter

**An Android application that automatically detects and counts pressure cooker whistles using microphone input.**

Whistle Counter is designed to make cooking easier by monitoring cooker sounds and automatically keeping track of detected whistles, so users don't have to count them manually.

## 📱 App Preview

<img width="349" height="775" alt="Screenshot 2026-12-19 160329" src="https://github.com/user-attachments/assets/0dd02195-8bcd-4a3c-ab9a-1a2fa63e7c23" />
<img width="72" height="96" alt="Screenshot 2026-12-19 160317" src="https://github.com/user-attachments/assets/8c17012c-8135-474<img width="332" height="778" alt="Screenshot 2026-12-19 160408" src="https://github.com/user-attachments/assets/d16fe74e-bb81-4403-b8ce-65a8b2f58aa8" />
6-95c7-9fc8abfd677a" />


## 📥 Download APK

\<p align="center">   \<a href="[https://github.com/BcaAbhishek/whistleCounter/releases/latest](https://github.com/BcaAbhishek/whistleCounter/releases/latest)">     \<img src="[https://img.shields.io/badge/Download-Android%20APK-brightgreen?style=for-the-badge&logo=android](https://img.shields.io/badge/Download-Android%20APK-brightgreen?style=for-the-badge\&logo=android)" alt="Download Android APK"/>   \</a> \</p>

**Latest Version:** v1.0.0

[⬇️ Download Whistle Counter for Android](https://github.com/BcaAbhishek/whistleCounter/releases/latest)

### APK SHA-256 Checksum

Use this checksum to verify the downloaded APK:

```text
4263c34d9c4e6e86239f9e1b7d2d1c820cbef780f3b08df4d593530b32034540
```

## ✨ Features

- 🎤 Automatic cooker whistle detection
- 🔢 Real-time whistle counting
- 📊 Live audio-level monitoring
- ▶️ Start and stop detection
- 🔄 Reset counter functionality
- 💾 Saves the whistle count locally
- 📱 Android application with microphone access

## 🛠️ Technologies Used

| Technology     | Purpose                           |
| -------------- | --------------------------------- |
| HTML5          | Application structure             |
| CSS3           | User interface and styling        |
| JavaScript     | Detection logic and functionality |
| Web Audio API  | Audio analysis                    |
| Capacitor      | Android integration               |
| Android Studio | Android build and testing         |

## ⚙️ How It Works

1. The application requests microphone permission.
2. It captures audio from the device microphone.
3. JavaScript analyses incoming audio using the Web Audio API.
4. Audio characteristics are evaluated to identify whistle-like sounds.
5. When a sound meets the detection criteria, the counter updates automatically.

*Detection accuracy may vary depending on background noise, microphone quality and cooker sound characteristics.*

## 🚀 Installation

### Android APK

1. Download the APK from the Releases section.
2. Install it on your Android device.
3. Grant microphone permission.
4. Open the application.
5. Press Start to begin detection.

### Run the Project Locally

**Prerequisites:**

- Node.js
- npm
- Android Studio
- Android SDK

Clone the repository:

```bash
git clone https://github.com/BcaAbhishek/whistleCounter.git
```

Navigate into the project:

```bash
cd whistleCounter
```

Install dependencies:

```bash
npm install
```

Sync Android:

```bash
npx cap sync android
```

Open Android Studio:

```bash
npx cap open android
```

Build and run the application using Android Studio.

## 📂 Project Structure

```text
whistleCounter/
│
├── www/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── android/
│
├── capacitor.config.json
├── package.json
├── package-lock.json
└── README.md
```

## 🔮 Future Improvements

- Improve cooker-specific whistle recognition.
- Add adjustable detection sensitivity.
- Add whistle history and statistics.
- Improve detection in noisy environments.
- Add daily cooking session tracking.

## 👨‍💻 Author

**Abhishek Kumar**

- GitHub: [@BcaAbhishek](https://github.com/BcaAbhishek)
- Portfolio: [My Portfolio](https://my-portfolio-abhi90.netlify.app)
- LinkedIn: [Abhishek Kumar](https://linkedin.com/in/abhishek-kumar-50088525b)

---

⭐ If you find this project interesting, consider giving the repository a star!

**Built with curiosity and JavaScript.**
<img width="332" height="778" alt="Screenshot 2026-12-19 160408" src="https://github.com/user-attachments/assets/6d539c70-01ba-463b-a23e-2aedef1c5d0a" />
<img width="349" height="775" alt="Screenshot 2026-12-19 160329" src="https://github.com/user-attachments/assets/3881dd7c-e171-40e1-b021-c093de6d7876" />
<img width="72" height="96" alt="Screenshot 2026-12-19 160317" src="https://github.com/user-attachments/assets/fc55470a-96f7-4cc5-a0a0-42f75fad7b2c" />
