'use client';
import React from 'react';
import { UploadCloud, BarChart2, ShieldCheck } from 'lucide-react';

const featureData = [
  {
    icon: UploadCloud,
    title: 'Carga Inteligente',
    description: 'Arrastrá y soltá tus archivos de Excel. El sistema procesa y estructura los datos automáticamente en segundos.',
    gradient: 'from-cyan-500 to-blue-500',
    glow: 'shadow-cyan-500/20',
    border: 'hover:border-cyan-500/30',
  },
  {
    icon: BarChart2,
    title: 'Visualización Avanzada',
    description: 'Gráficos interactivos y dashboards en tiempo real. Identificá tendencias, picos y oportunidades de venta al instante.',
    gradient: 'from-blue-500 to-indigo-500',
    glow: 'shadow-blue-500/20',
    border: 'hover:border-blue-500/30',
  },
  {
    icon: ShieldCheck,
    title: 'Seguridad Enterprise',
    description: 'Encriptación end-to-end y autenticación robusta. Tus datos nunca están expuestos, garantizado.',
    gradient: 'from-indigo-500 to-purple-500',
    glow: 'shadow-indigo-500/20',
    border: 'hover:border-indigo-500/30',
  },
];

export const Features = () => {
  return (
    <section id="features" className="py-32 bg-[#080b14] relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: 'radial-gradient(ellipse at 50% 50%, rgba(6,182,212,0.05) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/5 mb-6">
            <span className="text-white/50 text-xs font-semibold tracking-widest uppercase">
              Funcionalidades
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tight">
            Todo lo que necesitás,
            <br />
            <span className="text-white/40">en un solo lugar</span>
          </h2>
          <p className="text-white/40 text-lg max-w-xl mx-auto">
            Diseñado para equipos que toman decisiones basadas en datos, no en suposiciones.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featureData.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className={`group relative p-8 rounded-2xl border border-white/5 bg-white/[0.02] ${feature.border} hover:bg-white/[0.04] transition-all duration-500 hover:-translate-y-2 hover:scale-105 hover:shadow-2xl ${feature.glow} hover:rotate-1`}
              >
                {/* Icon */}
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-6 shadow-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-white text-xl font-bold mb-3 tracking-tight">
                  {feature.title}
                </h3>
                <p className="text-white/40 text-sm leading-relaxed">
                  {feature.description}
                </p>

                {/* Hover accent line */}
                <div className={`absolute bottom-0 left-8 right-8 h-px bg-gradient-to-r ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};