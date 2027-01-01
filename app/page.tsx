"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";

type Locale = "en" | "kn";
type VisitType = "hospital" | "online";

const copy = {
  en: {
    navServices: "Services", navAbout: "About", navBooking: "Book appointment",
    badge: "Trusted women's healthcare in Haveri", title: "Specialist care for every stage",
    subtitle: "Consultant obstetrician & gynecologist with expertise in laparoscopic surgery.",
    hospital: "Hospital consultation", online: "Online consultation",
    book: "Book appointment", call: "Call now", doctor: "Dr. Ravi Karad",
    specialty: "Consultant Obstetrician, Gynecologist & Laparoscopic Surgeon",
    kmc: "KMC Registration 95040", address: "Guttal Road, Haveri - 581110",
    hours: "Consultation hours", morning: "Morning", evening: "Evening",
    services: "How can we help you?", choose: "Choose a service",
    booking: "Book your consultation", visit: "Visit type", service: "Service",
    date: "Date", time: "Time", name: "Patient name", phone: "Phone number",
    pay: "Proceed to pay", slot: "4 patient capacity per 10-minute slot",
    anc: "ANC check-up / obstetric care", infertility: "Infertility",
    endometriosis: "Endometriosis", risk: "High-risk pregnancy",
    success: "Booking confirmed", successText: "Your appointment request is confirmed.",
    emergency: "For a medical emergency, call 112 or visit the nearest emergency department.",
  },
  kn: {
    navServices: "ಸೇವೆಗಳು", navAbout: "ಮಾಹಿತಿ", navBooking: "ಅಪಾಯಿಂಟ್ಮೆಂಟ್ ಬುಕ್ ಮಾಡಿ",
    badge: "ಹಾವೇರಿಯ ವಿಶ್ವಾಸಾರ್ಹ ಮಹಿಳಾ ಆರೋಗ್ಯ ಸೇವೆ", title: "ಪ್ರತಿ ಹಂತಕ್ಕೂ ತಜ್ಞರ ಚಿಕಿತ್ಸೆ",
    subtitle: "ಲೆಪರೊಸ್ಕೊಪಿಕ್ ಶಸ್ತ್ರಚಿಕಿತ್ಸಾ ಪರಿಣತಿ ಹೊಂದಿದ ಪ್ರಸೂತಿ ಮತ್ತು ಸ್ತ್ರೀರೋಗ ತಜ್ಞ.",
    hospital: "ಆಸ್ಪತ್ರೆ ಸಮಾಲೋಚನೆ", online: "ಆನ್‌ಲೈನ್ ಸಮಾಲೋಚನೆ",
    book: "ಅಪಾಯಿಂಟ್ಮೆಂಟ್ ಬುಕ್ ಮಾಡಿ", call: "ಈಗ ಕರೆ ಮಾಡಿ", doctor: "ಡಾ. ರವಿ ಕರಾಡ",
    specialty: "ಪ್ರಸೂತಿ ಮತ್ತು ಸ್ತ್ರೀರೋಗ ತಜ್ಞ, ಲೆಪರೊಸ್ಕೊಪಿಕ್ ಶಸ್ತ್ರಚಿಕಿತ್ಸಕ",
    kmc: "ಕೆಎಂಕಿ ನೋಂದಣಿ 95040", address: "ಗುಟ್ಟಲ್ ರಸ್ತೆ, ಹಾವೇರಿ - 581110",
    hours: "ಸಮಾಲೋಚನಾ ಸಮಯ", morning: "ಬೆಳಗ್ಗೆ", evening: "ಸಂಜೆ",
    services: "ನಾವು ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು?", choose: "ಸೇವೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ",
    booking: "ನಿಮ್ಮ ಸಮಾಲೋಚನೆಯನ್ನು ಬುಕ್ ಮಾಡಿ", visit: "ಭೇಟಿ ಪ್ರಕಾರ", service: "ಸೇವೆ",
    date: "ದಿನಾಂಕ", time: "ಸಮಯ", name: "ರೋಗಿಯ ಹೆಸರು", phone: "ದೂರವಾಣಿ ಸಂಖ್ಯೆ",
    pay: "ಪಾವತಿಗೆ ಮುಂದುವರಿಯಿರಿ", slot: "ಪ್ರತಿ 10 ನಿಮಿಷದ ಸ್ಲಾಟ್‌ಗೆ ಗರಿಷ್ಠ 4 ರೋಗಿಗಳು",
    anc: "ANC ತಪಾಸಣೆ / ಪ್ರಸೂತಿ ಚಿಕಿತ್ಸೆ", infertility: "ವಂಧ್ಯತ್ವ ಚಿಕಿತ್ಸೆ",
    endometriosis: "ಎಂಡೊಮೆಟ್ರಿಯೋಸಿಸ್", risk: "ಅಧಿಕ ಅಪಾಯದ ಗರ್ಭಾವಸ್ಥೆ",
    success: "ಬುಕಿಂಗ್ ದೃಢಗೊಂಡಿದೆ", successText: "ನಿಮ್ಮ ಅಪಾಯಿಂಟ್ಮೆಂಟ್ ವಿನಂತಿ ದೃಢಗೊಂಡಿದೆ.",
    emergency: "ವೈದ್ಯಕೀಯ ತುರ್ತು ಸಂದರ್ಭದಲ್ಲಿ 112 ಗೆ ಕರೆ ಮಾಡಿ ಅಥವಾ ಹತ್ತಿರದ ತುರ್ತು ವಿಭಾಗಕ್ಕೆ ಹೋಗಿ.",
  },
};

const services = [
  { id: "anc", en: "ANC check-up / obstetric care", kn: "ANC ತಪಾಸಣೆ / ಪ್ರಸೂತಿ ಚಿಕಿತ್ಸೆ", price: 300, icon: "pregnancy" },
  { id: "infertility", en: "Infertility", kn: "ವಂಧ್ಯತ್ವ ಚಿಕಿತ್ಸೆ", price: 500, icon: "care" },
  { id: "endometriosis", en: "Endometriosis", kn: "ಎಂಡೊಮೆಟ್ರಿಯೋಸಿಸ್", price: 500, icon: "health" },
  { id: "risk", en: "High-risk pregnancy", kn: "ಅಧಿಕ ಅಪಾಯದ ಗರ್ಭಾವಸ್ಥೆ", price: 600, icon: "shield" },
];

function generateTimes() {
  const ranges = [["08:00", "09:00"], ["19:00", "21:00"]];
  const result: string[] = [];
  ranges.forEach(([start, end]) => {
    const [sh, sm] = start.split(":").map(Number);
    const [eh, em] = end.split(":").map(Number);
    for (let t = sh * 60 + sm; t < eh * 60 + em; t += 10) {
      const h = Math.floor(t / 60);
      const m = t % 60;
      result.push(`${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`);
    }
  });
  return result;
}

declare global {
  interface Window { Razorpay: new (options: Record<string, unknown>) => { open: () => void }; }
}

export default function Home() {
  const [locale, setLocale] = useState<Locale>("en");
  const [visit, setVisit] = useState<VisitType>("hospital");
  const [serviceId, setServiceId] = useState("anc");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [paymentError, setPaymentError] = useState("");
  const t = copy[locale];

  useEffect(() => {
    document.documentElement.lang = locale === "kn" ? "kn" : "en";
  }, [locale]);

  const selectedService = useMemo(() => services.find((item) => item.id === serviceId)!, [serviceId]);
  const times = useMemo(generateTimes, []);
  const today = new Date().toISOString().split("T")[0];

  async function submitBooking(event: FormEvent) {
    event.preventDefault();
    if (!date || !time || !name.trim() || !/^[6-9]\d{9}$/.test(phone)) return;
    setProcessing(true);

    const booking = {
      id: `VK${Date.now().toString().slice(-7)}`,
      patient: name.trim(),
      phone,
      service: selectedService.id,
      visit,
      date,
      time,
      amount: selectedService.price,
      status: "Payment pending",
      createdAt: new Date().toISOString(),
    };

    try {
      const scriptLoaded = await new Promise<boolean>((resolve) => {
        if (window.Razorpay) return resolve(true);
        const script = document.createElement("script");
        script.src = "https://checkout.razorpay.com/v1/checkout.js";
        script.onload = () => resolve(true);
        script.onerror = () => resolve(false);
        document.body.appendChild(script);
      });

      if (!scriptLoaded) throw new Error("Payment service unavailable");

      const orderResponse = await fetch("/api/razorpay/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: selectedService.price }),
      });
      const order = await orderResponse.json();
      if (!orderResponse.ok) throw new Error(order.error || "Could not create payment");

      const razorpay = new window.Razorpay({
        key: order.key_id,
        amount: order.amount,
        currency: "INR",
        name: "Dr. Ravi Karad",
        description: locale === "kn" ? selectedService.kn : selectedService.en,
        order_id: order.id,
        prefill: { name, contact: phone },
        theme: { color: "#1458a3" },
        handler: async (payment: Record<string, string>) => {
          try {
            const verifyResponse = await fetch("/api/razorpay/verify", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                ...payment,
                booking,
              }),
            });
            const verification = await verifyResponse.json();
            if (!verifyResponse.ok || !verification.verified) {
              throw new Error(verification.error || "Payment verification failed");
            }
            const existing = JSON.parse(localStorage.getItem("veerapur-bookings") || "[]");
            localStorage.setItem("veerapur-bookings", JSON.stringify([{ ...booking, status: "Confirmed", paymentId: payment.razorpay_payment_id }, ...existing]));
            setConfirmed(true);
          } catch (error) {
            setPaymentError(error instanceof Error ? error.message : "Payment could not be verified");
          } finally {
            setProcessing(false);
          }
        },
        modal: {
          ondismiss: () => setProcessing(false),
        },
      });
      razorpay.open();
    } catch (error) {
      setPaymentError(error instanceof Error ? error.message : "Payment could not be started");
      setProcessing(false);
    }
  }

  return (
    <main>
      <header className="nav">
        <a className="brand" href="#" aria-label="Dr. Ravi Karad, Haveri">
          <span className="brandMark">RK</span>
          <span><strong>Dr. Ravi Karad</strong><small>{locale === "kn" ? "ಸ್ತ್ರೀರೋಗ ತಜ್ಞ ಮತ್ತು ಲ್ಯಾಪರೊಸ್ಕೋಪಿಕ್ ಶಸ್ತ್ರಚಿಕಿತ್ಸಕ · ಹಾವೇರಿ" : "Consultant Gynecologist & Laparoscopic Surgeon · Haveri"}</small></span>
        </a>
        <nav><a href="#services">{t.navServices}</a><a href="#about">{t.navAbout}</a></nav>
        <div className="headerActions">
          <button className="lang" onClick={() => setLocale(locale === "en" ? "kn" : "en")} aria-label="Change language">
            {locale === "en" ? "ಕನ್ನಡ" : "English"}
          </button>
          <a className="primary small" href="#booking">{t.navBooking}</a>
        </div>
      </header>

      <section className="hero">
        <div className="heroCopy">
          <div className="eyebrow"><span>✦</span>{t.badge}</div>
          <h1>{t.title}</h1>
          <p>{t.subtitle}</p>
          <div className="heroButtons">
            <a className="primary" href="#booking">{t.book}</a>
            <a className="secondary" href="tel:+919663482851"><span>☎</span>{t.call}</a>
          </div>
        </div>
        <div className="doctorCard" id="about">
          <div className="doctorPortrait"><span>DR</span></div>
          <div>
            <p className="overline">Women's Health Specialist</p>
            <h2>{t.doctor}</h2>
            <p>{t.specialty}</p>
            <div className="credentials"><span>✓ {t.kmc}</span></div>
          </div>
        </div>
      </section>

      <section className="trustStrip">
        <div><strong>20+</strong><span>Years of experience</span></div>
        <div><strong>2</strong><span>Consultation options</span></div>
        <div><strong>10 min</strong><span>Appointment slots</span></div>
      </section>

      <section className="servicesSection" id="services">
        <div className="sectionHeading"><p>{t.choose}</p><h2>{t.services}</h2></div>
        <div className="serviceGrid">
          {services.map((service) => (
            <button key={service.id} className={`serviceCard ${serviceId === service.id ? "active" : ""}`} onClick={() => setServiceId(service.id)}>
              <span className="serviceIcon">{service.icon === "pregnancy" ? "♡" : service.icon === "care" ? "+" : service.icon === "shield" ? "◆" : "✦"}</span>
              <strong>{locale === "kn" ? service.kn : service.en}</strong>
              <small>₹{service.price}</small>
            </button>
          ))}
        </div>
      </section>

      <section className="bookingSection" id="booking">
        <div className="bookingInfo">
          <p className="overline">Easy & secure booking</p>
          <h2>{t.booking}</h2>
          <div className="infoList">
            <div><span>◷</span><p><strong>{t.hours}</strong><br />{t.morning}: 8:00–9:00 AM<br />{t.evening}: 7:00–9:00 PM</p></div>
            <div><span>⌖</span><p><strong>{t.address}</strong></p></div>
            <div><span>☎</span><p><strong>9663482851</strong></p></div>
          </div>
        </div>

        {confirmed ? (
          <div className="confirmation">
            <span className="check">✓</span>
            <h3>{t.success}</h3>
            <p>{t.successText}</p>
            <button className="secondary" onClick={() => setConfirmed(false)}>Book another</button>
          </div>
        ) : (
          <form className="bookingCard" onSubmit={submitBooking}>
            <fieldset>
              <legend>{t.visit}</legend>
              <div className="segmented">
                <button type="button" className={visit === "hospital" ? "selected" : ""} onClick={() => setVisit("hospital")}>⌖ {t.hospital}</button>
                <button type="button" className={visit === "online" ? "selected" : ""} onClick={() => setVisit("online")}>◉ {t.online}</button>
              </div>
            </fieldset>
            <label>{t.service}<select value={serviceId} onChange={(event) => setServiceId(event.target.value)}>
              {services.map((service) => <option key={service.id} value={service.id}>{locale === "kn" ? service.kn : service.en} — ₹{service.price}</option>)}
            </select></label>
            <div className="fieldRow">
              <label>{t.date}<input type="date" min={today} value={date} onChange={(event) => setDate(event.target.value)} required /></label>
              <label>{t.time}<select value={time} onChange={(event) => setTime(event.target.value)} required><option value="">Select</option>{times.map((slot) => <option key={slot} value={slot}>{slot}</option>)}</select></label>
            </div>
            <label>{t.name}<input value={name} onChange={(event) => setName(event.target.value)} placeholder={locale === "kn" ? "ರೋಗಿಯ ಹೆಸರು" : "Full name"} required /></label>
            <label>{t.phone}<input type="tel" inputMode="numeric" maxLength={10} value={phone} onChange={(event) => event.target.value = event.target.value.replace(/\D/g, "").slice(0, 10)} placeholder="10-digit mobile number" required /></label>
            <p className="slotNote">◷ {t.slot}</p>
            {paymentError && <p className="paymentError" role="alert">⚠ {paymentError}</p>}
            <button className="primary pay" type="submit" disabled={processing || !date || !time || !name || phone.length !== 10}>
              {processing ? "Please wait…" : `${t.pay} — ₹${selectedService.price}`}
            </button>
          </form>
        )}
      </section>

      <footer>
        <div><strong>Dr. Ravi Karad — Consultant Gynecologist & Laparoscopic Surgeon</strong><span>{t.address}</span></div>
        <p>{t.emergency}</p>
      </footer>
    </main>
  );
}
