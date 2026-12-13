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
  Star,
  X,
  CheckCircle2,
} from 'lucide-react';
import BrandLogo from './components/BrandLogo';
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
  const [loaded, setLoaded] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 550);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.harmony-arch', {
        y: 32,
        opacity: 0,
        duration: 0.95,
        stagger: 0.1,
        ease: 'power3.out',
        delay: 0.45,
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
    }, 2000);
  };

  return (
    <div ref={rootRef} className="min-h-screen bg-[#FAF8F5] text-[#181512]">
      <AnimatePresence>
        {!loaded && (
          <motion.div
            initial={{ y: 0 }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#181512] text-[#FAF8F5]"
          >
            <span className="font-display italic text-5xl text-[#C6A46C]">Harmony</span>
            <span className="mt-2 text-xs uppercase tracking-[0.35em] text-white/60">Oran</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Centered High-Fashion Header */}
      <header className="sticky top-0 z-40 backdrop-blur-md bg-[#FAF8F5]/90 border-b border-[#181512]/10">
        <div className="max-w-7xl mx-auto px-6 h-20 grid grid-cols-3 items-center">
          <nav className="hidden md:flex items-center gap-6 text-xs uppercase tracking-[0.18em]">
            <a href="#soins" className="hover:text-[#C6A46C]">Disciplines</a>
            <a href="#contact" className="hover:text-[#C6A46C]">Adresse</a>
          </nav>
          <div className="col-span-2 md:col-span-1 flex md:justify-center">
            <a href="#"><BrandLogo /></a>
          </div>
          <div className="flex justify-end">
            <button
              onClick={() => setModalOpen(true)}
              className="rounded-full bg-[#181512] text-[#FAF8F5] px-5 py-2.5 text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#C6A46C] hover:text-[#181512] transition-colors"
            >
              Rendez-vous
            </button>
          </div>
        </div>
      </header>

      {/* Arched Editorial Hero */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto rounded-t-[10rem] rounded-b-[2.5rem] bg-[#181512] text-[#FAF8F5] px-8 sm:px-16 py-20 text-center relative overflow-hidden">
          <div className="harmony-arch inline-flex items-center gap-2 rounded-full border border-[#C6A46C]/40 px-4 py-1.5 text-xs uppercase tracking-[0.22em] text-[#C6A46C] mb-8">
            <Star className="w-3.5 h-3.5 fill-[#C6A46C]" />
            4.5/5 · +150 Avis Patients à Oran
          </div>
          <h1 className="harmony-arch font-display text-5xl sm:text-7xl leading-[1.02]">
            L&apos;architecture d&apos;un sourire{' '}
            <span className="italic text-[#C6A46C]">naturel</span>.
          </h1>
          <p className="harmony-arch mt-6 text-white/70 max-w-xl mx-auto text-base sm:text-lg leading-relaxed">
            Avenue Bouguerri Khelifa (ex. Avenue d&apos;Arcole), Oran. Implantologie, orthodontie
            et esthétique dentaire dans un cadre apaisant.
          </p>
          <div className="harmony-arch mt-10 flex flex-wrap justify-center gap-4">
            <button
              onClick={() => setModalOpen(true)}
              className="rounded-full bg-[#C6A46C] text-[#181512] px-8 py-4 text-sm font-semibold hover:bg-white transition-colors"
            >
              Planifier un bilan
            </button>
            <a
              href="tel:+213557532218"
              className="rounded-full border border-white/25 px-8 py-4 text-sm hover:border-[#C6A46C] transition-colors inline-flex items-center gap-2"
            >
              <Phone className="w-4 h-4 text-[#C6A46C]" />
              0557 53 22 18
            </a>
          </div>
        </div>
      </section>

      {/* Zigzag Alternating Treatment Showcase */}
      <section id="soins" className="py-20 px-6">
        <div className="max-w-6xl mx-auto space-y-6">
          {TREATMENTS.map((item, idx) => {
            const Icon = item.icon;
            const isEven = idx % 2 === 1;
            return (
              <div
                key={item.code}
                className={`rounded-3xl bg-white border border-[#181512]/10 p-8 sm:p-10 grid md:grid-cols-12 gap-6 items-center ${
                  isEven ? 'md:ml-16' : 'md:mr-16'
                }`}
              >
                <div className="md:col-span-2 flex items-center gap-4">
                  <span className="font-display italic text-3xl text-[#C6A46C]">{item.code}</span>
                  <Icon className="w-6 h-6 text-[#181512]/70" />
                </div>
                <div className="md:col-span-4 font-display text-2xl sm:text-3xl">{item.title}</div>
                <div className="md:col-span-5 text-sm text-[#5E554B]">{item.desc}</div>
                <div className="md:col-span-1 flex justify-end">
                  <button
                    onClick={() => setModalOpen(true)}
                    className="w-10 h-10 rounded-full border border-[#181512]/15 flex items-center justify-center hover:bg-[#C6A46C] hover:border-[#C6A46C] transition-colors"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <InteractiveTool onBook={() => setModalOpen(true)} />

      {/* Contact */}
      <section id="contact" className="py-20 px-6">
        <div className="max-w-6xl mx-auto rounded-3xl bg-[#181512] text-[#FAF8F5] p-8 sm:p-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div className="space-y-3">
            <h3 className="font-display text-3xl">Clinique Harmony · Oran</h3>
            <div className="flex items-center gap-2 text-sm text-white/75">
              <MapPin className="w-4 h-4 text-[#C6A46C]" />
              Avenue Bouguerri Khelifa (ex. Avenue d&apos;Arcole), Oran
            </div>
            <div className="flex items-center gap-2 text-sm text-white/75">
              <Clock className="w-4 h-4 text-[#C6A46C]" />
              Samedi – Jeudi : 09:00 – 17:30
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href="tel:+213557532218" className="rounded-full bg-[#C6A46C] text-[#181512] px-6 py-3.5 text-sm font-semibold">
              +213 557 53 22 18
            </a>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Clinique+Dentaire+Harmony+Oran"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/25 px-6 py-3.5 text-sm inline-flex items-center gap-2"
            >
              Google Maps <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      <footer className="py-8 px-6 border-t border-[#181512]/10 text-xs text-[#5E554B] text-center">
        © {new Date().getFullYear()} Clinique Dentaire Spécialisée Harmony — Oran.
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
              className="bg-[#FAF8F5] rounded-3xl max-w-lg w-full p-8 relative"
            >
              <button onClick={() => setModalOpen(false)} className="absolute top-6 right-6 w-9 h-9 rounded-full bg-[#181512]/10 flex items-center justify-center">
                <X className="w-4 h-4" />
              </button>
              {submitted ? (
                <div className="py-10 text-center">
                  <CheckCircle2 className="w-12 h-12 text-[#C6A46C] mx-auto mb-4" />
                  <h3 className="font-display text-3xl">Demande confirmée</h3>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h3 className="font-display text-3xl">Prendre Rendez-vous</h3>
                  <select className="w-full rounded-xl border border-[#181512]/20 bg-white px-4 py-3 text-sm">
                    {TREATMENTS.map((t) => <option key={t.code}>{t.title}</option>)}
                  </select>
                  <input required type="text" placeholder="Nom complet" className="w-full rounded-xl border border-[#181512]/20 bg-white px-4 py-3 text-sm" />
                  <input required type="tel" placeholder="Téléphone" className="w-full rounded-xl border border-[#181512]/20 bg-white px-4 py-3 text-sm" />
                  <button type="submit" className="w-full rounded-full bg-[#181512] text-white py-3.5 text-sm font-semibold">
                    Envoyer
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
