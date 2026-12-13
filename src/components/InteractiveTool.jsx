import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Calendar, Check } from 'lucide-react';

const GOALS = [
  {
    id: 'facettes',
    title: 'Éclat & Harmonie du Sourire',
    solution: 'Facettes Céramiques & Blanchiment Clinique',
    visits: '2 à 3 séances',
    steps: [
      'Bilan photographique et simulation esthétique du sourire',
      'Préparation conservatrice et essayage provisoire',
      'Pose définitive en céramique haute translucidité',
    ],
  },
  {
    id: 'implant',
    title: 'Remplacer une ou plusieurs dents',
    solution: 'Implantologie Dentaire Biocompatible',
    visits: 'Planification en 1 bilan',
    steps: [
      'Évaluation clinique et imagerie de précision',
      'Pose de l’implant sous anesthésie locale douce',
      'Réhabilitation prothétique sur mesure',
    ],
  },
  {
    id: 'ortho',
    title: 'Aligner les dents discrètement',
    solution: 'Orthodontie Moderne & Aligneurs',
    visits: 'Suivi mensuel personnalisé',
    steps: [
      'Empreinte et analyse de l’occlusion',
      'Mise en place des aligneurs ou attaches esthétiques',
      'Contention durable pour stabiliser le résultat',
    ],
  },
  {
    id: 'soin',
    title: 'Douleur ou Bilan Préventif',
    solution: 'Soins Conservateurs & Endodontie',
    visits: 'Prise en charge rapide',
    steps: [
      'Diagnostic radiologique ciblé',
      'Traitement indolore et préservation de la dent',
      'Conseils d’hygiène et suivi semestriel',
    ],
  },
];

export default function InteractiveTool({ onBook }) {
  const [selected, setSelected] = useState(GOALS[0]);

  return (
    <section className="py-20 px-6">
      <div className="max-w-7xl mx-auto rounded-[2.5rem] bg-white border border-[#181512]/10 p-8 sm:p-12 shadow-sm">
        <div className="max-w-2xl mb-10">
          <span className="text-xs uppercase tracking-[0.25em] text-[#C6A46C] font-semibold">
            Planificateur de Sourire
          </span>
          <h2 className="font-display text-3xl sm:text-4xl mt-2">
            Quel est votre objectif dentaire ?
          </h2>
          <p className="mt-2 text-sm text-[#5E554B]">
            Découvrez le parcours clinique adapté et le nombre de séances habituellement nécessaire.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-3">
            {GOALS.map((g) => (
              <button
                key={g.id}
                onClick={() => setSelected(g)}
                className={`w-full text-left rounded-2xl p-4 border transition-all ${
                  selected.id === g.id
                    ? 'bg-[#181512] text-[#FAF8F5] border-[#181512]'
                    : 'bg-[#FAF8F5] text-[#181512] border-[#181512]/10 hover:border-[#C6A46C]'
                }`}
              >
                <div className="text-sm font-medium">{g.title}</div>
                <div className="text-xs text-[#C6A46C] mt-1">{g.visits}</div>
              </button>
            ))}
          </div>

          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={selected.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="rounded-3xl bg-[#FAF8F5] border border-[#181512]/10 p-7 sm:p-8"
              >
                <div className="flex items-center justify-between pb-5 border-b border-[#181512]/10">
                  <div>
                    <span className="text-xs uppercase tracking-widest text-[#C6A46C] font-semibold">
                      Protocole Recommandé
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl mt-1">
                      {selected.solution}
                    </h3>
                  </div>
                  <Sparkles className="w-6 h-6 text-[#C6A46C]" />
                </div>

                <div className="mt-6 space-y-3">
                  {selected.steps.map((s) => (
                    <div key={s} className="flex items-start gap-3 text-sm text-[#181512]">
                      <Check className="w-4 h-4 text-[#C6A46C] shrink-0 mt-0.5" />
                      <span>{s}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-7 pt-5 border-t border-[#181512]/10 flex flex-wrap items-center justify-between gap-4">
                  <div className="inline-flex items-center gap-2 text-xs text-[#5E554B]">
                    <Calendar className="w-4 h-4 text-[#C6A46C]" />
                    <span>Durée : {selected.visits}</span>
                  </div>
                  <button
                    onClick={onBook}
                    className="rounded-full bg-[#181512] text-white px-6 py-2.5 text-xs uppercase tracking-wider font-semibold hover:bg-[#C6A46C] hover:text-[#181512] transition-colors"
                  >
                    Demander ce bilan
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
