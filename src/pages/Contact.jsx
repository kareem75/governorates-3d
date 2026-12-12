/*
  Contact.jsx — Contact page (form).
*/
import { useState } from "react";
import { useLanguage } from "../context/LanguageContext.jsx";

export default function Contact() {
  const { t } = useLanguage();
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!form.name.trim()) errs.name = t("errYourName");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errs.email = t("errEmail");
    if (!form.message.trim()) errs.message = t("errMessage");
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    setSent(true);
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <section className="max-w-7xl mx-auto px-4 pt-32 pb-20">
      <div className="text-center mb-10">
        <span className="eyebrow">{t("contactEyebrow")}</span>
        <h2 className="font-display text-4xl font-bold mb-2">{t("contactTitle")}</h2>
        <p className="text-mist-soft">{t("contactSub")}</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[380px_1fr] items-start max-w-5xl mx-auto">
        <div className="glass-strong rounded-[2rem] shadow-lift p-7">
          <h3 className="font-display text-2xl font-bold text-gold-light mb-5">{t("contactInfoTitle")}</h3>
          <ul className="space-y-4 text-sm">
            <li><strong className="text-gold-light block mb-0.5">{t("contactEmail")}:</strong> <span dir="ltr">hello@hekaya-egypt.com</span></li>
            <li><strong className="text-gold-light block mb-0.5">{t("contactPhone")}:</strong> <span dir="ltr">+20 100 000 0000</span></li>
            <li><strong className="text-gold-light block mb-0.5">{t("contactAddress")}:</strong> {t("contactAddressValue")}</li>
            <li><strong className="text-gold-light block mb-0.5">{t("contactHours")}:</strong> {t("contactHoursValue")}</li>
          </ul>
        </div>

        <form className="glass-strong rounded-[2rem] shadow-lift p-7 space-y-4" onSubmit={handleSubmit} noValidate>
          {sent && <div className="form-success">{t("messageSent")}</div>}

          <div>
            <label className="field-label" htmlFor="ct-name">{t("yourName")}</label>
            <input id="ct-name" className="field-input" name="name" value={form.name} onChange={handleChange} placeholder={t("yourNamePlaceholder")} />
            {errors.name && <span className="field-error">{errors.name}</span>}
          </div>

          <div>
            <label className="field-label" htmlFor="ct-email">{t("email")}</label>
            <input id="ct-email" className="field-input" type="email" name="email" value={form.email} onChange={handleChange} placeholder="name@example.com" dir="ltr" />
            {errors.email && <span className="field-error">{errors.email}</span>}
          </div>

          <div>
            <label className="field-label" htmlFor="ct-subject">{t("subject")}</label>
            <input id="ct-subject" className="field-input" name="subject" value={form.subject} onChange={handleChange} placeholder={t("subjectPlaceholder")} />
          </div>

          <div>
            <label className="field-label" htmlFor="ct-message">{t("message")}</label>
            <textarea id="ct-message" className="field-input" name="message" value={form.message} onChange={handleChange} placeholder={t("messagePlaceholder")} rows="5" />
            {errors.message && <span className="field-error">{errors.message}</span>}
          </div>

          <button type="submit" className="btn btn-primary btn-block btn-lg">{t("sendMessage")}</button>
        </form>
      </div>
    </section>
  );
}
