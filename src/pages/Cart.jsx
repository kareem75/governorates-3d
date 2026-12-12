/*
  Cart.jsx — Cart and checkout page.
*/
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";
import { getProduct } from "../data.js";
import WordReveal from "../components/WordReveal.jsx";

const FREE_SHIPPING_THRESHOLD = 1500;
const SHIPPING_FEE = 60;

export default function Cart() {
  const { items, setQty, removeItem, subtotal, clearCart } = useCart();
  const { t, pick, formatPrice, isAr } = useLanguage();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", phone: "", address: "", payment: "cash" });
  const [errors, setErrors] = useState({});

  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0 ? 0 : SHIPPING_FEE;
  const total = subtotal + shipping;

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  const handleCheckout = (e) => {
    e.preventDefault();
    const errs = {};
    if (!form.name.trim()) errs.name = t("errName");
    if (!/^01[0-9]{9}$/.test(form.phone.trim())) errs.phone = t("errPhone");
    if (!form.address.trim()) errs.address = t("errAddress");
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    const order = {
      number: `EG-${Math.floor(100000 + Math.random() * 900000)}`,
      items, subtotal, shipping, total, customer: form,
      date: new Date().toLocaleDateString(isAr ? "ar-EG" : "en-GB"),
    };
    clearCart();
    navigate("/order-confirmation", { state: { order } });
  };

  if (items.length === 0) {
    return (
      <section className="max-w-7xl mx-auto px-4 pt-40 pb-20">
        <div className="glass rounded-[2rem] shadow-card text-center py-16 px-6">
          <h3 className="mega-title text-3xl mb-2">{t("cartEmpty")}</h3>
          <p className="text-mist-soft mb-6">{t("cartEmptySub")}</p>
          <Link to="/shop" className="btn btn-primary">{t("browseShop")}</Link>
        </div>
      </section>
    );
  }

  const itemName = (item) => {
    const p = getProduct(item.id);
    return p ? pick(p, "name") : item.name;
  };

  return (
    <section className="max-w-7xl mx-auto px-4 pt-32 pb-20">
      <div className="text-center mb-10">
        <span className="eyebrow">{t("cartEyebrow")}</span>
        <WordReveal text={t("cartTitle")} className="mega-title text-4xl md:text-6xl" />
      </div>
      <div className="grid gap-8 lg:grid-cols-[1fr_420px] items-start">
        <div className="flex flex-col gap-4">
          {items.map((item) => (
            <div key={`${item.id}-${item.note ?? ""}`} className="glass rounded-[1.6rem] shadow-card p-4 flex flex-wrap items-center gap-4">
              <img src={item.image} alt={itemName(item)} className="w-20 h-20 rounded-2xl object-cover" />
              <div className="flex-1 min-w-[160px]">
                <Link to={`/product/${item.id}`} className="font-bold hover:text-gold-light transition block">{itemName(item)}</Link>
                <span className="text-mist-soft text-sm">{formatPrice(item.price)}</span>
                {item.note && <span className="block text-glow-2 text-sm font-semibold mt-0.5">{t("cartNoteName", item.note)}</span>}
              </div>
              <div className="flex items-center gap-2">
                <button className="qty-btn" onClick={() => setQty(item.id, item.qty - 1, item.note)} aria-label={t("decrease")}>−</button>
                <span className="min-w-8 text-center font-bold">{item.qty}</span>
                <button className="qty-btn" onClick={() => setQty(item.id, item.qty + 1, item.note)} aria-label={t("increase")}>+</button>
              </div>
              <span className="gold-text font-black min-w-24 text-end">{formatPrice(item.price * item.qty)}</span>
              <button className="text-red-300 hover:bg-red-400/10 rounded-full w-8 h-8 flex items-center justify-center transition cursor-pointer" onClick={() => removeItem(item.id, item.note)} aria-label={t("remove")}>✕</button>
            </div>
          ))}
          <div className="glass rounded-[1.6rem] shadow-card p-6 space-y-2.5">
            <div className="flex justify-between text-mist-soft"><span>{t("subtotal")}</span><span>{formatPrice(subtotal)}</span></div>
            <div className="flex justify-between text-mist-soft"><span>{t("shipping")}</span><span>{shipping === 0 ? t("freeWithParty") : formatPrice(shipping)}</span></div>
            {shipping > 0 && (
              <p className="text-sm text-gold-light font-semibold glass rounded-xl px-4 py-2.5">{t("freeShippingHint", formatPrice(FREE_SHIPPING_THRESHOLD - subtotal))}</p>
            )}
            <div className="flex justify-between font-bold text-lg border-t border-white/12 pt-3"><span>{t("total")}</span><span className="gold-text">{formatPrice(total)}</span></div>
          </div>
        </div>

        <form className="glass-strong rounded-[1.8rem] shadow-card p-6 space-y-4" onSubmit={handleCheckout} noValidate>
          <h3 className="mega-title text-2xl">{t("checkoutTitle")}</h3>
          <div>
            <label className="field-label" htmlFor="co-name">{t("fullName")}</label>
            <input id="co-name" className="field-input" name="name" value={form.name} onChange={handleChange} placeholder={t("fullNamePlaceholder")} />
            {errors.name && <span className="field-error">{errors.name}</span>}
          </div>
          <div>
            <label className="field-label" htmlFor="co-phone">{t("phone")}</label>
            <input id="co-phone" className="field-input" name="phone" value={form.phone} onChange={handleChange} placeholder="01xxxxxxxxx" dir="ltr" />
            {errors.phone && <span className="field-error">{errors.phone}</span>}
          </div>
          <div>
            <label className="field-label" htmlFor="co-address">{t("address")}</label>
            <textarea id="co-address" className="field-input" name="address" value={form.address} onChange={handleChange} placeholder={t("addressPlaceholder")} rows="3" />
            {errors.address && <span className="field-error">{errors.address}</span>}
          </div>
          <fieldset>
            <legend className="field-label">{t("paymentMethod")}</legend>
            <div className="flex gap-4">
              <label className="flex items-center gap-2 cursor-pointer font-semibold">
                <input type="radio" name="payment" value="cash" checked={form.payment === "cash"} onChange={handleChange} className="accent-[#E8A317]" /> {t("payCash")}
              </label>
              <label className="flex items-center gap-2 cursor-pointer font-semibold">
                <input type="radio" name="payment" value="card" checked={form.payment === "card"} onChange={handleChange} className="accent-[#E8A317]" /> {t("payCard")}
              </label>
            </div>
          </fieldset>
          <button type="submit" className="btn btn-primary btn-block btn-lg">{t("confirmOrder", formatPrice(total))}</button>
        </form>
      </div>
    </section>
  );
}
