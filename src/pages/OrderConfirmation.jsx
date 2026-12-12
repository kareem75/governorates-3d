/*
  OrderConfirmation.jsx — Order confirmation page after checkout.
*/
import { Link, useLocation } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext.jsx";
import { getProduct } from "../data.js";

export default function OrderConfirmation() {
  const { state } = useLocation();
  const { t, pick, formatPrice } = useLanguage();
  const order = state?.order;

  if (!order) {
    return (
      <section className="max-w-7xl mx-auto px-4 pt-40 pb-20">
        <div className="glass rounded-[2rem] shadow-card text-center py-16 px-6">
          <h3 className="mega-title text-3xl mb-2">{t("noRecentOrder")}</h3>
          <p className="text-mist-soft mb-6">{t("noRecentOrderSub")}</p>
          <Link to="/shop" className="btn btn-primary">{t("backToShop")}</Link>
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
      <div className="max-w-2xl mx-auto glass-strong rounded-[2rem] shadow-lift p-8 text-center">
        <div className="w-16 h-16 mx-auto rounded-full bg-emerald-400/15 text-emerald-300 border border-emerald-300/40 text-3xl flex items-center justify-center mb-4">✓</div>
        <h1 className="mega-title text-4xl mb-3">{t("orderSuccess")}</h1>
        <p className="text-mist-soft mb-2">{t("orderThanks", order.customer.name, order.customer.phone)}</p>
        <p className="font-semibold mb-7">{t("orderNumber")}: <strong dir="ltr">{order.number}</strong> · {order.date}</p>
        <div className="text-start space-y-3 mb-6">
          {order.items.map((item) => (
            <div key={item.id} className="flex items-center gap-3 glass rounded-2xl p-3">
              <img src={item.image} alt={itemName(item)} className="w-12 h-12 rounded-xl object-cover" />
              <span className="flex-1 font-semibold text-sm">{itemName(item)} × {item.qty}</span>
              <span className="gold-text font-black">{formatPrice(item.price * item.qty)}</span>
            </div>
          ))}
        </div>
        <div className="text-start space-y-2.5 glass rounded-2xl p-5 mb-7">
          <div className="flex justify-between text-mist-soft"><span>{t("subtotal")}</span><span>{formatPrice(order.subtotal)}</span></div>
          <div className="flex justify-between text-mist-soft"><span>{t("shipping")}</span><span>{order.shipping === 0 ? t("free") : formatPrice(order.shipping)}</span></div>
          <div className="flex justify-between font-bold text-lg border-t border-white/12 pt-2.5"><span>{t("total")}</span><span className="gold-text">{formatPrice(order.total)}</span></div>
          <div className="flex justify-between text-mist-soft"><span>{t("paymentMethod")}</span><span>{order.customer.payment === "cash" ? t("payCash") : t("payCard")}</span></div>
          <div className="flex justify-between gap-4 text-mist-soft"><span className="shrink-0">{t("address")}</span><span className="text-end">{order.customer.address}</span></div>
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          <Link to="/shop" className="btn btn-primary">{t("continueShopping")}</Link>
          <Link to="/" className="btn btn-outline">{t("backHome")}</Link>
        </div>
      </div>
    </section>
  );
}
