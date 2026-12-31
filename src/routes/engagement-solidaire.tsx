import { createFileRoute } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { useState, useRef, useEffect } from "react";
import {
  Heart,
  School,
  Droplets,
  PackageCheck,
  Building2,
  ShieldCheck,
  Mail,
  Phone,
} from "lucide-react";
import { SiteLayout, PageHero } from "@/components/site/Layout";
import { COMPANY_INFO } from "@/components/site/data";

export const Route = createFileRoute("/engagement-solidaire")({
  head: () => ({
    meta: [
      { title: "Engagement Solidaire & Impact Humanitaire — 2HNOUR SARL" },
      {
        name: "description",
        content:
          "Découvrez l'engagement citoyen de 2HNOUR SARL : chantiers solidaires, soutien à l'éducation, 3D hygiène et aide d'urgence au Cameroun.",
      },
      {
        property: "og:title",
        content: "Engagement Solidaire & Impact Humanitaire — 2HNOUR SARL",
      },
      {
        property: "og:description",
        content:
          "Au-delà du BTP, 2HNOUR SARL met son expertise et ses ressources au service des communautés vulnérables.",
      },
    ],
  }),
  component: HumanitarianPage,
});

const PILIERS = [
  {
    key: "p1",
    icon: Building2,
    fallbackTitle: "Chantiers Solidaires & Mécénat de Compétences",
    fallbackDesc: "Mise à disposition gratuite de notre savoir-faire BTP pour réhabiliter des orphelinats, écoles rurales, centres de santé et espaces communautaires vétustes.",
    fallbackBadge: "BTP & Rénovation",
  },
  {
    key: "p2",
    icon: School,
    fallbackTitle: "Dons Matériels & Soutien à l'Éducation",
    fallbackDesc: "Distribution régulière de kits scolaires, équipements informatiques et mobilier ergonomique pour offrir de meilleures conditions d'apprentissage aux enfants.",
    fallbackBadge: "Éducation & Jeunesse",
  },
  {
    key: "p3",
    icon: Droplets,
    fallbackTitle: "Hygiène, Salubrité & Accès à l'Eau (3D Solidaires)",
    fallbackDesc: "Campagnes gratuites de désinfection et dératisation dans les écoles et marchés, associées à la réalisation de points d'eau potable sécurisés.",
    fallbackBadge: "Salubrité & Eau",
  },
  {
    key: "p4",
    icon: PackageCheck,
    fallbackTitle: "Urgence & Assistance Sociale",
    fallbackDesc: "Distribution de vivre, kits d'hygiène et secours matériel d'urgence lors de périodes critiques ou auprès de communautés en situation de précarité extrême.",
    fallbackBadge: "Aide d'Urgence",
  },
];

const PROJETS_SOLIDAIRES = [
  {
    id: 1,
    key: "p1",
    fallbackTitle: "Réhabilitation globale du réfectoire et sanitaires de l'Orphelinat de Yaoundé",
    fallbackLocation: "Yaoundé · Centre",
    fallbackObjective: "Rénovation complète du toit, carrelage, plomberie et peinture d'un dortoir accueillant 45 enfants.",
    fallbackSupport2hnour: "Couverture à 100% de la main-d'œuvre qualifiée et 50% des matériaux.",
    image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 2,
    key: "p2",
    fallbackTitle: "Campagne 3D & Installation d'un forage d'eau potable dans l'École Publique de Mbankomo",
    fallbackLocation: "Mbankomo · Peri-urbain",
    fallbackObjective: "Désinfection intégrale contre les vecteurs et raccordement d'un forage d'eau saine pour 320 élèves.",
    fallbackSupport2hnour: "Prise en charge intégrale des équipes de traitement 3D et études hydrogéologiques.",
    image: "https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 3,
    key: "p3",
    fallbackTitle: "Distribution de 500 Kits Scolaires & Mobilier Ergonomique",
    fallbackLocation: "Zones Rurales · Sud",
    fallbackObjective: "Fourniture de bancs, tables, cartables et manuels pour 3 écoles primaires dépourvues d'équipements.",
    fallbackSupport2hnour: "Financement direct des fournitures et logistique d'acheminement.",
    image: "https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=1200&q=80",
  },
];

function HumanitarianPage() {
  const { t } = useTranslation();
  const terrainRef = useRef<HTMLElement>(null);
  const [terrainParallax, setTerrainParallax] = useState(0);

  useEffect(() => {
    function handleScroll() {
      if (terrainRef.current) {
        const rect = terrainRef.current.getBoundingClientRect();
        const winHeight = window.innerHeight;
        const offsetFromCenter = rect.top + rect.height / 2 - winHeight / 2;
        const maxOffset = 50;
        const speed = 0.15;
        const clampedY = Math.max(-maxOffset, Math.min(maxOffset, offsetFromCenter * speed));
        setTerrainParallax(clampedY);
      }
    }
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <SiteLayout>
      {/* 1. HERO SECTION */}
      <PageHero
        eyebrow={t("solidarity_page.hero_eyebrow")}
        title={t("solidarity_page.hero_title")}
        subtitle={t("solidarity_page.hero_subtitle")}
        image="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1920&q=80"
      />

      {/* 3. LES 4 PILIERS DE L'ACTION HUMANITAIRE */}
      <section className="bg-background py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center rounded-full border border-gold/30 bg-gold px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.2em] text-obsidian shadow-md shadow-gold/20">
              {t("solidarity_page.pillars_eyebrow")}
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold text-slate-ink md:text-5xl">
              {t("solidarity_page.pillars_title")}
            </h2>
            <p className="mt-4 text-base text-muted-foreground">
              {t("solidarity_page.pillars_subtitle")}
            </p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-2">
            {PILIERS.map((pilier, idx) => {
              const IconComponent = pilier.icon;
              const title = t(`solidarity_page.pillars.${pilier.key}_title`, { defaultValue: pilier.fallbackTitle });
              const desc = t(`solidarity_page.pillars.${pilier.key}_desc`, { defaultValue: pilier.fallbackDesc });
              const badge = t(`solidarity_page.pillars.${pilier.key}_badge`, { defaultValue: pilier.fallbackBadge });
              return (
                <div
                  key={idx}
                  className="group relative overflow-hidden rounded-3xl border border-gold/40 bg-gradient-to-r from-[#e5b539] via-[#b87a14] to-[#e5b539] p-8 text-obsidian shadow-xl transition-all duration-300 hover:-translate-y-1.5 hover:bg-gradient-to-br hover:from-[#ffe89c] hover:via-[#e5b539] hover:to-[#b87a14] hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)]"
                >
                  {/* Reflet ambré chaud */}
                  <div className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-1/2 bg-gradient-to-r from-transparent via-[#ffe89c]/30 to-transparent z-0" />
                  
                  <div className="relative z-10 flex flex-col justify-between h-full">
                    <div>
                      <div className="flex items-center justify-between">
                        <div className="grid h-12 w-12 place-items-center rounded-2xl bg-obsidian text-gold border border-obsidian/30 shadow-md">
                          <IconComponent className="h-6 w-6" />
                        </div>
                        <span className="rounded-full bg-obsidian/90 px-3.5 py-1 text-xs font-bold text-gold backdrop-blur-sm border border-gold/30 shadow-sm">
                          {badge}
                        </span>
                      </div>
                      <h3 className="mt-6 font-display text-xl font-extrabold text-obsidian leading-snug">
                        {title}
                      </h3>
                      <p className="mt-3 text-sm font-medium text-obsidian/90 leading-relaxed">
                        {desc}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. APPELS AUX DONS & PROJETS SOLIDAIRES (MODULE CLÉ) */}
      <section ref={terrainRef} className="relative overflow-hidden bg-background py-24 text-obsidian" id="projets-solidaires">
        {/* PARALLAX BACKGROUND MARBRÉ */}
        <div
          className="absolute -top-[20%] -bottom-[20%] left-0 right-0 pointer-events-none will-change-transform"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.65), rgba(255,255,255,0.65)), url('/pics/marbre-clair-or.jpg')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            transform: `translate3d(0, ${terrainParallax}px, 0)`,
          }}
        />

        <div className="relative mx-auto max-w-7xl px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className="inline-flex items-center rounded-full border border-gold/30 bg-gold px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.2em] text-obsidian shadow-md shadow-gold/20">
                {t("solidarity_page.projects_eyebrow")}
              </span>
              <h2 className="mt-4 font-display text-3xl font-bold text-obsidian md:text-4xl">
                {t("solidarity_page.projects_headline")}
              </h2>
            </div>
            <p className="max-w-md text-sm text-obsidian/85">
              {t("solidarity_page.projects_subtitle")}
            </p>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-3">
            {PROJETS_SOLIDAIRES.map((projet) => {
              const title = t(`solidarity_page.projects.${projet.key}_title`, { defaultValue: projet.fallbackTitle });
              const location = t(`solidarity_page.projects.${projet.key}_location`, { defaultValue: projet.fallbackLocation });
              const objective = t(`solidarity_page.projects.${projet.key}_objective`, { defaultValue: projet.fallbackObjective });
              const support = t(`solidarity_page.projects.${projet.key}_support`, { defaultValue: projet.fallbackSupport2hnour });

              return (
                <div
                  key={projet.id}
                  className="overflow-hidden rounded-3xl border border-border bg-white shadow-sm flex flex-col justify-between"
                >
                  <div>
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <img
                        src={projet.image}
                        alt={title}
                        className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                      />
                      <span className="absolute top-4 left-4 rounded-full bg-obsidian/90 px-3 py-1 text-xs font-semibold text-gold backdrop-blur-md">
                        {location}
                      </span>
                    </div>
                    <div className="p-6">
                      <h3 className="font-display text-lg font-bold text-slate-ink line-clamp-2">
                        {title}
                      </h3>
                      <p className="mt-3 text-xs text-muted-foreground leading-relaxed">
                        {objective}
                      </p>

                      <div className="mt-5 rounded-xl bg-gold/10 p-3 text-xs border border-gold/20">
                        <span className="font-semibold text-obsidian">{t("solidarity_page.projects_commitment_label")} </span>
                        <span className="text-slate-700">{support}</span>
                      </div>

                    </div>
                  </div>

                  <div className="p-6 pt-0">
                    <a
                      href="#agir"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-obsidian px-5 py-3 text-xs font-semibold text-gold transition-all hover:bg-gold hover:text-obsidian"
                    >
                      {t("solidarity_page.projects_support_button")} <Heart className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          {/* RASSURANCE TRANSPARENCE */}
          <div className="mt-12 rounded-3xl border border-gold/30 bg-obsidian-marble p-8 text-white shadow-lg">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
              <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gold/20 text-gold">
                <ShieldCheck className="h-8 w-8" />
              </div>
              <div>
                <h4 className="font-display text-xl font-bold text-gold">
                  {t("solidarity_page.transparency_title")}
                </h4>
                <p className="mt-1 text-sm text-white/80 leading-relaxed">
                  {t("solidarity_page.transparency_desc")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. MODALITÉS D'ACTION & FORMULAIRE INTERACTIF */}
      <section className="bg-background py-24" id="agir">
        <div className="mx-auto max-w-5xl px-6">
          <div className="text-center">
            <span className="inline-flex items-center rounded-full border border-gold/30 bg-gold px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.2em] text-obsidian shadow-md shadow-gold/20">
              {t("solidarity_page.act_eyebrow")}
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold text-slate-ink md:text-5xl">
              {t("solidarity_page.act_title")}
            </h2>
            <p className="mt-4 text-base text-muted-foreground">
              {t("solidarity_page.act_subtitle")}
            </p>
          </div>

          <div className="mt-10 flex flex-col items-center gap-4 rounded-3xl border border-border bg-white p-8 text-center shadow-sm md:p-12">
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="inline-flex items-center gap-2 rounded-full bg-gold px-8 py-3.5 text-sm font-semibold text-obsidian shadow-md transition-all hover:-translate-y-0.5"
            >
              <Mail className="h-4 w-4" /> {COMPANY_INFO.email}
            </a>
            <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-medium text-slate-700">
              {COMPANY_INFO.phones.map((phone) => (
                <a
                  key={phone.raw}
                  href={`tel:${phone.raw}`}
                  className="inline-flex items-center gap-2 transition-colors hover:text-gold"
                >
                  <Phone className="h-4 w-4" /> {phone.display}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
