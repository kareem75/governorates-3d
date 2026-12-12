/*
  About.jsx — About page.
*/
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext.jsx";

export default function About() {
  const { t } = useLanguage();
  const team = t("team");

  return (
    <section className="max-w-7xl mx-auto px-4 pt-32 pb-20">
      <div className="text-center mb-10">
        <span className="eyebrow">{t("aboutEyebrow")}</span>
        <h2 className="font-display text-4xl font-bold">{t("aboutTitle")}</h2>
      </div>

      <div className="max-w-3xl mx-auto text-mist-soft leading-loose space-y-5 text-lg">
        <p>{t("aboutP1")}</p>
        <p>{t("aboutP2")}</p>
      </div>

      <div className="ornament-divider my-10" aria-hidden="true"><span>◆</span></div>

      <div className="text-center mb-10">
        <span className="eyebrow">{t("teamEyebrow")}</span>
        <h2 className="font-display text-4xl font-bold">{t("teamTitle")}</h2>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {team.map((member) => (
          <article key={member.name} className="glass rounded-[1.6rem] shadow-card p-6 text-center hover:shadow-lift hover:-translate-y-1 transition-all duration-300">
            <div className="w-16 h-16 mx-auto rounded-full text-[#FFFFFF] shadow-card font-display text-3xl font-bold flex items-center justify-center mb-4" style={{ background: "linear-gradient(135deg,#E8A317,#E85D8A)" }}>
              {member.name.charAt(0)}
            </div>
            <h3 className="font-display text-xl font-bold mb-1">{member.name}</h3>
            <span className="text-gold font-bold text-sm block mb-2">{member.role}</span>
            <p className="text-mist-soft text-sm leading-relaxed">{member.desc}</p>
          </article>
        ))}
      </div>

      <div className="text-center mt-12">
        <Link to="/map" className="btn btn-primary">{t("startJourney")}</Link>
      </div>
    </section>
  );
}
