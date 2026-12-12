/*
  Signup.jsx — Sign-up page (UI only, no real accounts).
*/
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext.jsx";

export default function Signup() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = {};
    if (form.name.trim().length < 3) errs.name = t("errNameShort");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errs.email = t("errEmail");
    if (form.password.length < 6) errs.password = t("errPasswordShort");
    if (form.confirm !== form.password) errs.confirm = t("errPasswordMismatch");
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    // Demo sign-up (front-end only)
    setSuccess(true);
    setTimeout(() => navigate("/login"), 1400);
  };

  return (
    <section className="max-w-7xl mx-auto px-4 pt-40 pb-20">
      <div className="max-w-md mx-auto glass-strong rounded-[2rem] shadow-lift p-8">
        <span className="eyebrow">{t("joinUs")}</span>
        <h1 className="font-display text-3xl font-bold mb-6">{t("signupTitle")}</h1>

        {success && <div className="form-success">{t("signupSuccess")}</div>}

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div>
            <label className="field-label" htmlFor="su-name">{t("fullName")}</label>
            <input id="su-name" className="field-input" name="name" value={form.name} onChange={handleChange} placeholder={t("fullNamePlaceholder")} />
            {errors.name && <span className="field-error">{errors.name}</span>}
          </div>

          <div>
            <label className="field-label" htmlFor="su-email">{t("email")}</label>
            <input id="su-email" className="field-input" type="email" name="email" value={form.email} onChange={handleChange} placeholder="name@example.com" dir="ltr" />
            {errors.email && <span className="field-error">{errors.email}</span>}
          </div>

          <div>
            <label className="field-label" htmlFor="su-password">{t("password")}</label>
            <input id="su-password" className="field-input" type="password" name="password" value={form.password} onChange={handleChange} placeholder={t("passwordHint")} dir="ltr" />
            {errors.password && <span className="field-error">{errors.password}</span>}
          </div>

          <div>
            <label className="field-label" htmlFor="su-confirm">{t("confirmPassword")}</label>
            <input id="su-confirm" className="field-input" type="password" name="confirm" value={form.confirm} onChange={handleChange} placeholder={t("confirmPasswordPlaceholder")} dir="ltr" />
            {errors.confirm && <span className="field-error">{errors.confirm}</span>}
          </div>

          <button type="submit" className="btn btn-primary btn-block btn-lg">{t("signupBtn")}</button>
        </form>

        <p className="text-center text-mist-soft text-sm mt-6">
          {t("haveAccount")} <Link to="/login" className="text-gold-light font-bold hover:underline">{t("loginLink")}</Link>
        </p>
      </div>
    </section>
  );
}
