# 🔊 Whistle Counter

**An Android application that automatically detects and counts pressure cooker whistles using microphone input.**

Whistle Counter is designed to make cooking easier by monitoring cooker sounds and automatically keeping track of detected whistles, so users don't have to count them manually.

## 📱 App Preview

<img width="332" height="778" alt="Screenshot 2026-12-19 160408" src="https://github.com/user-attachments/assets/402f2b71-6312-4190-a7da-f3286f224963" />
<img width="349" height="775" alt="Screenshot 2026-12-19 160329" src="https://github.com/user-attachments/assets/5bde71d6-c5b7-4209-9bc1-63c1856985b4" />
<img width="72" height="96" alt="Screenshot 2026-12-19 160317" src="https://github.com/user-attachments/assets/cdddc512-b5c5-476a-982c-a57512dc7bf6" />


\<p align="center">   \<img src="screenshots/home.png" width="250" alt="Whistle Counter home screen"/> \</p>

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

1. Visit the [Releases](../../release) section.
2. Download the latest APK.
3. Install it on your Android device.
4. Grant microphone permission.
5. Open the application and press Start.

### Run the project locally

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
