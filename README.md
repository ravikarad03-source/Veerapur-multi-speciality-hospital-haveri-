# Dr. Ravi Karad — Consultant Gynecologist & Laparoscopic Surgeon, Haveri

Mobile-first bilingual (English/Kannada) consultation booking website for Dr. Ravi Karad.

## Features

- Hospital and online consultation booking
- 10-minute shared time slots
- 8:00–9:00 AM and 7:00–9:00 PM availability
- Consultation fees: ANC ₹300, Infertility ₹500, Endometriosis ₹500, High-risk pregnancy ₹600
- Razorpay payment integration
- Local booking confirmation for frontend preview

## Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Add `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET` to `.env.local`. Never expose the secret key in browser code.
