import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Phone,
  MapPin,
  Clock,
  ArrowUpRight,
  Sparkles,
  Smile,
  Shield,
  Layers,
  X,
  CheckCircle2,
} from 'lucide-react';
import InteractiveTool from './components/InteractiveTool';

gsap.registerPlugin(ScrollTrigger);

const TREATMENTS = [
  {
    code: 'I',
    title: 'Esthétique du Sourire & Facettes',
    desc: 'Facettes en céramique ultra-fines, blanchiment clinique haute tolérance et harmonisation sur mesure.',
    icon: Sparkles,
  },
  {
    code: 'II',
    title: 'Implantologie Dentaire',
    desc: 'Remplacement durable et biocompatible des dents manquantes avec planification numérique.',
    icon: Shield,
  },
  {
    code: 'III',
    title: 'Orthodontie & Alignement',
    desc: 'Correction fonctionnelle et esthétique pour adolescents et adultes par aligneurs transparents ou attaches.',
    icon: Layers,
  },
  {
    code: 'IV',
    title: 'Soins Conservateurs & Chirurgie',
    desc: 'Endodontie de précision, parodontologie et chirurgie buccale dans un cadre apaisant.',
    icon: Smile,
  },
];

export default function App() {
  const rootRef = useRef(null);
  const scrollProgress = useRef(0);
  const [loaded, setLoaded] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 600);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: rootRef.current,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => {
          scrollProgress.current = self.progress;
        },
      });

      gsap.from('.harmony-hero', {
        y: 38,
        opacity: 0,
        duration: 1,
        stagger: 0.12,
        ease: 'power3.out',
        delay: 0.5,
      });

      gsap.utils.toArray('.treatment-card').forEach((card, i) => {
        gsap.from(card, {
          y: 36,
          opacity: 0,
          duration: 0.85,
          delay: i * 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 86%',
            once: true,
          },
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setModalOpen(false);
    }, 2200);
  };

  return (
    <div ref={rootRef} className="min-h-screen bg-[#FAF8F5] text-[#181512]">
      <AnimatePresence>
        {!loaded && (
          <motion.div
            initial={{ y: 0 }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#181512] text-[#FAF8F5]"
          >
            <span className="font-display italic text-4xl sm:text-5xl text-[#C6A46C]">
              Harmony
            </span>
            <span className="mt-3 text-[11px] uppercase tracking-[0.35em] text-white/70">
              Clinique Dentaire Spécialisée · Oran
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <header className="sticky top-0 z-40 backdrop-blur-md bg-[#FAF8F5]/85 border-b border-[#181512]/10">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <a href="#" className="flex flex-col">
            <span className="font-display text-2xl font-semibold tracking-tight">
              Clinique Harmony
            </span>
            <span className="text-[10px] uppercase tracking-[0.26em] text-[#C6A46C] font-semibold">
              Oran · Dentisterie Spécialisée
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-8 text-sm text-[#181512]/75">
            <a href="#soins" className="hover:text-[#C6A46C] transition-colors">
              Soins &amp; Esthétique
            </a>
            <a href="#atelier" className="hover:text-[#C6A46C] transition-colors">
              La Clinique
            </a>
            <a href="#contact" className="hover:text-[#C6A46C] transition-colors">
              Contact
            </a>
          </nav>

          <button
            onClick={() => setModalOpen(true)}
            className="rounded-full bg-[#181512] text-[#FAF8F5] px-6 py-2.5 text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#C6A46C] hover:text-[#181512] transition-colors"
          >
            Rendez-vous
          </button>
        </div>
      </header>

      {/* Hero */}
      <section className="relative min-h-[88vh] flex items-center overflow-hidden">
        <div className="max-w-7xl mx-auto w-full px-6 py-16 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 z-10">
            <div className="harmony-hero inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#C6A46C] font-semibold mb-6">
              <span className="w-8 h-[1px] bg-[#C6A46C]" />
              Avenue Bouguerri Khelifa · Oran
            </div>

            <h1 className="harmony-hero font-display text-5xl sm:text-6xl lg:text-[4.6rem] leading-[1.03] text-[#181512]">
              L&apos;architecture d&apos;un sourire{' '}
              <span className="italic font-normal text-[#C6A46C]">naturel</span>.
            </h1>

            <p className="harmony-hero mt-6 text-base sm:text-lg text-[#5E554B] max-w-lg leading-relaxed">
              La Clinique Dentaire Spécialisée Harmony associe haute technicité implantaire,
              orthodontie moderne et esthétique dentaire au cœur d&apos;Oran.
            </p>

            <div className="harmony-hero mt-10 flex flex-wrap gap-4">
              <button
                onClick={() => setModalOpen(true)}
                className="rounded-full bg-[#181512] text-[#FAF8F5] px-8 py-4 text-sm font-medium hover:bg-[#C6A46C] hover:text-[#181512] transition-colors"
              >
                Planifier une consultation
              </button>
              <a
                href="tel:+213557532218"
                className="rounded-full border border-[#181512]/25 px-8 py-4 text-sm font-medium hover:border-[#C6A46C] transition-colors flex items-center gap-2"
              >
                <Phone className="w-4 h-4 text-[#C6A46C]" />
                +213 557 53 22 18
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 relative harmony-hero">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-[2.5rem] bg-[#181512] text-[#FAF8F5] p-8 sm:p-12 border border-[#C6A46C]/30 shadow-2xl relative overflow-hidden"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-6">
                <div>
                  <span className="text-[11px] uppercase tracking-[0.24em] text-[#C6A46C]">
                    Oran · Centre-Ville
                  </span>
                  <div className="font-display italic text-3xl mt-1 text-white">
                    Smile Architecture
                  </div>
                </div>
                <Sparkles className="w-7 h-7 text-[#C6A46C]" />
              </div>

              <div className="mt-7 grid sm:grid-cols-2 gap-4">
                {[
                  { k: 'Esthétique', v: 'Facettes & Blanchiment' },
                  { k: 'Implantologie', v: 'Planification Numérique' },
                  { k: 'Orthodontie', v: 'Alignement Discret' },
                  { k: 'Horaires', v: 'Sam – Jeu · 09:00–17:30' },
                ].map((box) => (
                  <div key={box.k} className="rounded-2xl bg-white/5 border border-white/10 p-4">
                    <div className="text-[10px] uppercase tracking-[0.2em] text-[#C6A46C]">
                      {box.k}
                    </div>
                    <div className="mt-1 text-sm font-medium text-white">{box.v}</div>
                  </div>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between text-xs text-white/60">
                <span>Avenue Bouguerri Khelifa, Oran</span>
                <a href="tel:+213557532218" className="text-[#C6A46C] font-semibold hover:text-white">
                  0557 53 22 18 →
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Treatments */}
      <section id="soins" className="py-24 px-6 border-t border-[#181512]/10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <span className="text-xs uppercase tracking-[0.25em] text-[#C6A46C] font-semibold">
                Disciplines
              </span>
              <h2 className="font-display text-4xl sm:text-5xl mt-3">
                Soins Dentaires Spécialisés
              </h2>
            </div>
            <p className="text-sm text-[#5E554B] max-w-sm">
              Protocoles doux, matériaux céramiques de haute qualité et hygiène rigoureuse.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {TREATMENTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.code}
                  className="treatment-card rounded-3xl bg-white border border-[#181512]/10 p-8 sm:p-10 hover:border-[#C6A46C] transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-8">
                      <span className="font-display italic text-2xl text-[#C6A46C]">
                        {item.code}
                      </span>
                      <Icon className="w-6 h-6 text-[#181512]/60" />
                    </div>
                    <h3 className="font-display text-3xl mb-3">{item.title}</h3>
                    <p className="text-sm text-[#5E554B] leading-relaxed">{item.desc}</p>
                  </div>
                  <button
                    onClick={() => setModalOpen(true)}
                    className="mt-8 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-[#181512] hover:text-[#C6A46C] transition-colors"
                  >
                    <span>Consulter</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Atelier / Clinic Philosophy */}
      <section id="atelier" className="py-24 px-6 bg-[#181512] text-[#FAF8F5]">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <span className="text-xs uppercase tracking-[0.25em] text-[#C6A46C]">
              Expérience Patient
            </span>
            <h2 className="font-display text-4xl sm:text-5xl mt-3 leading-tight">
              Précision clinique &amp; sérénité au centre d&apos;Oran.
            </h2>
            <p className="mt-6 text-white/70 max-w-2xl leading-relaxed">
              Située sur l&apos;Avenue Bouguerri Khelifa (ex. Avenue d&apos;Arcole), la Clinique
              Harmony vous accueille du samedi au jeudi pour des bilans complets et plans de
              traitement personnalisés.
            </p>
          </div>
          <div className="lg:col-span-5 rounded-3xl border border-white/15 bg-white/5 p-8 space-y-5">
            <div className="flex items-center gap-3 text-sm">
              <Clock className="w-5 h-5 text-[#C6A46C]" />
              <span>Samedi – Jeudi : 09:00 – 17:30</span>
            </div>
            <div className="flex items-start gap-3 text-sm">
              <MapPin className="w-5 h-5 text-[#C6A46C] shrink-0 mt-0.5" />
              <span>Avenue Bouguerri Khelifa (ex. Avenue d&apos;Arcole), Oran</span>
            </div>
            <a
              href="tel:+213557532218"
              className="flex items-center gap-3 text-sm hover:text-[#C6A46C] transition-colors"
            >
              <Phone className="w-5 h-5 text-[#C6A46C]" />
              <span>+213 557 53 22 18</span>
            </a>
          </div>
        </div>
      </section>

      <InteractiveTool onBook={() => setModalOpen(true)} />

      {/* Contact Banner */}
      <section id="contact" className="py-20 px-6">
        <div className="max-w-7xl mx-auto rounded-3xl border border-[#181512]/15 bg-white p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="text-xs uppercase tracking-[0.22em] text-[#C6A46C] font-semibold">
              Localisation Oran
            </div>
            <h3 className="font-display text-3xl mt-2">
              Clinique Dentaire Spécialisée Harmony
            </h3>
            <p className="text-sm text-[#5E554B] mt-1">
              Avenue Bouguerri Khelifa (ex. Avenue d&apos;Arcole), Oran
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href="tel:+213557532218"
              className="rounded-full bg-[#181512] text-white px-6 py-3.5 text-sm font-medium hover:bg-[#C6A46C] hover:text-[#181512] transition-colors"
            >
              Appeler : 0557 53 22 18
            </a>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Clinique+Dentaire+Harmony+Oran"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-[#181512]/20 px-6 py-3.5 text-sm font-medium hover:border-[#C6A46C] transition-colors inline-flex items-center gap-2"
            >
              Google Maps <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      <footer className="py-8 px-6 border-t border-[#181512]/10 text-xs text-[#5E554B]">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between gap-4">
          <span>© {new Date().getFullYear()} Clinique Dentaire Spécialisée Harmony — Oran.</span>
          <span>+213 557 53 22 18</span>
        </div>
      </footer>

      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#181512]/70 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-[#FAF8F5] rounded-3xl max-w-lg w-full p-8 relative shadow-2xl"
            >
              <button
                onClick={() => setModalOpen(false)}
                className="absolute top-6 right-6 w-9 h-9 rounded-full bg-[#181512]/10 flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
              {submitted ? (
                <div className="py-10 text-center">
                  <CheckCircle2 className="w-12 h-12 text-[#C6A46C] mx-auto mb-4" />
                  <h3 className="font-display text-3xl">Demande confirmée</h3>
                  <p className="mt-2 text-sm text-[#5E554B]">
                    Notre équipe vous contactera pour fixer votre rendez-vous à Oran.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h3 className="font-display text-3xl">Prendre Rendez-vous</h3>
                  <select className="w-full rounded-xl border border-[#181512]/20 bg-white px-4 py-3 text-sm">
                    {TREATMENTS.map((t) => (
                      <option key={t.code}>{t.title}</option>
                    ))}
                  </select>
                  <input
                    required
                    type="text"
                    placeholder="Nom complet"
                    className="w-full rounded-xl border border-[#181512]/20 bg-white px-4 py-3 text-sm"
                  />
                  <input
                    required
                    type="tel"
                    placeholder="Téléphone"
                    className="w-full rounded-xl border border-[#181512]/20 bg-white px-4 py-3 text-sm"
                  />
                  <button
                    type="submit"
                    className="w-full rounded-full bg-[#181512] text-white py-3.5 text-sm font-semibold hover:bg-[#C6A46C] hover:text-[#181512] transition-colors"
                  >
                    Envoyer la demande
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
