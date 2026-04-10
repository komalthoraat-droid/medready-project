# 🏥 MedReady Bharat — AI-Powered Healthcare Navigator

> **"Kayak for Healthcare"** — India's decision-intelligence platform that maps clinical intent to treatment pathways, ranks providers with confidence scores, and provides transparent, risk-aware cost estimations.

---

## 🚀 Live Features

| Feature | Description |
|---|---|
| 🔍 **NLP Symptom Search** | Natural language → clinical pathway mapping & hospital ranking |
| 💰 **Comparative Cost Engine** | Multi-factorial pricing across Government, Trust & Corporate hospitals |
| 🚨 **Emergency Resources** | Real-time ICU/Oxygen/Ventilator & blood group availability tracker |
| 🩸 **Blood Bank Locator** | Live blood group search by city with hospital availability |
| 🤖 **AI Health Navigator** | Floating AI chatbot for triage guidance |
| 🌐 **5-Language Support** | English, Hindi, Marathi, Telugu, Tamil |
| 🔐 **Auth (Sign In/Up)** | HIPAA-compliant styled authentication pages |

---

## 🧠 Decision Intelligence Engine

The Cost Estimator goes beyond flat-rate quoting. It:
- Maps free-text queries to clinical procedures via NLP
- Applies **hospital-tier multipliers** (Govt 0.3x → Corporate 1.5x)
- Adjusts for **patient risk factors**: age > 60, known comorbidities (Diabetes, Hypertension)
- Outputs **confidence-scored cost ranges** per hospital with dynamic clinical notes
- Ranks providers by confidence score, distance, and clinical capability

---

## 🛠 Tech Stack

```
React 18 + Vite + TypeScript
TailwindCSS (custom dark-mode design system)
react-router-dom v6
lucide-react (icons)
```

---

## ⚙️ Getting Started

### Prerequisites
- Node.js ≥ 18
- npm ≥ 9

### Installation

```bash
git clone https://github.com/YOUR_USERNAME/medready-bharat.git
cd medready-bharat
npm install
npm run dev
```

App runs at **http://localhost:8080**

### Build for Production

```bash
npm run build
npm run preview
```

---

## 🗂 Project Structure

```
src/
├── components/
│   ├── layout/
│   │   ├── AppLayout.tsx      # Root layout with Navbar + Footer
│   │   └── Navbar.tsx         # Hamburger slide-out menu
│   ├── AIHealthNavigator.tsx  # Floating AI triage chatbot
│   └── ReportModal.tsx        # Printable A4 cost estimation report
├── context/
│   └── LanguageContext.tsx    # Global i18n provider (5 languages)
├── pages/
│   ├── Dashboard.tsx          # Home + Emergency Resources
│   ├── CostEstimator.tsx      # Comparative multi-hospital cost engine
│   ├── BloodBank.tsx          # Blood group locator
│   ├── HospitalResults.tsx    # Provider ranking results
│   ├── HospitalTracker.tsx    # ER tracker (standalone)
│   └── Auth.tsx               # Login / Sign Up
└── index.css                  # Global styles + glassmorphic utilities
```

---

## ⚠️ Responsible AI Disclaimer

> This platform provides **Decision Support Only** at a confidence interval. It does **NOT** provide certified medical diagnosis or definitive treatment advice. If a patient is unstable, proceed to the nearest Emergency Room immediately.

---

## 📄 License

MIT — Free to use, fork, and build upon.

---

*Built for India's Tier 2 & Tier 3 cities — empowering patients and families with transparent, AI-assisted healthcare decision-making.*
