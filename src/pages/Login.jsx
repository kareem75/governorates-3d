/*
  Login.jsx — Login page (UI only, no real accounts).
*/
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext.jsx";

export default function Login() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errs.email = t("errEmail");
    if (form.password.length < 6) errs.password = t("errPasswordShort");
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    // Demo login (front-end only)
    setSuccess(true);
    setTimeout(() => navigate("/shop"), 1200);
  };

  return (
    <section className="max-w-7xl mx-auto px-4 pt-40 pb-20">
      <div className="max-w-md mx-auto glass-strong rounded-[2rem] shadow-lift p-8">
        <span className="eyebrow">{t("welcomeBack")}</span>
        <h1 className="font-display text-3xl font-bold mb-6">{t("loginTitle")}</h1>

        {success && <div className="form-success">{t("loginSuccess")}</div>}

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div>
            <label className="field-label" htmlFor="li-email">{t("email")}</label>
            <input id="li-email" className="field-input" type="email" name="email" value={form.email} onChange={handleChange} placeholder="name@example.com" dir="ltr" />
            {errors.email && <span className="field-error">{errors.email}</span>}
          </div>

          <div>
            <label className="field-label" htmlFor="li-password">{t("password")}</label>
            <input id="li-password" className="field-input" type="password" name="password" value={form.password} onChange={handleChange} placeholder="••••••" dir="ltr" />
            {errors.password && <span className="field-error">{errors.password}</span>}
          </div>

          <button type="submit" className="btn btn-primary btn-block btn-lg">{t("loginBtn")}</button>
        </form>

        <p className="text-center text-mist-soft text-sm mt-6">
          {t("noAccount")} <Link to="/signup" className="text-gold-light font-bold hover:underline">{t("createAccountLink")}</Link>
        </p>
      </div>
    </section>
  );
}
