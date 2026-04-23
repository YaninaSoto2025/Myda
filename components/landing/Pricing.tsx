'use client';
import React from 'react';
import Link from 'next/link';
import { Check } from 'lucide-react';

const pricingData = [
  {
    title: 'Básico',
    price: '$10',
    period: '/mes',
    description: 'Ideal para individuos o equipos pequeños que recién comienzan.',
    features: [
      'Hasta 5 archivos de Excel al mes',
      'Dashboard de análisis básico',
      'Soporte por correo electrónico',
    ],
    isFeatured: false,
    buttonText: 'Empezar gratis',
    buttonLink: '/signup?plan=basico',
  },
  {
    title: 'Profesional',
    price: '$25',
    period: '/mes',
    description: 'La solución perfecta para empresas en crecimiento.',
    features: [
      'Archivos de Excel ilimitados',
      'Dashboard de análisis avanzado',
      'Exportación de datos a CSV',
      'Soporte prioritario 24/7',
    ],
    isFeatured: true,
    buttonText: 'Elegir Profesional',
    buttonLink: '/signup?plan=profesional',
  },
];

export const Pricing = () => {
  return (
    <section id="pricing" className="py-32 bg-[#080b14] relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: 'radial-gradient(ellipse at 50% 0%, rgba(59,130,246,0.1) 0%, transparent 60%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/5 mb-6">
            <span className="text-white/50 text-xs font-semibold tracking-widest uppercase">Precios</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tight">
            Un plan para
            <br />
            <span className="text-white/40">cada necesidad</span>
          </h2>
          <p className="text-white/40 text-lg max-w-xl mx-auto">
            Sin sorpresas. Sin letra chica. Cancelá cuando quieras.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {pricingData.map((plan, index) => (
            <div
              key={index}
              className={`relative p-8 rounded-2xl transition-all duration-300 hover:-translate-y-2 hover:scale-105 ${
                plan.isFeatured
                  ? 'border border-cyan-500/40 bg-gradient-to-b from-cyan-500/10 to-blue-600/5 shadow-2xl shadow-cyan-500/10 animate-glow'
                  : 'border border-white/5 bg-white/[0.02] hover:bg-white/[0.04]'
              }`}
            >
              {plan.isFeatured && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="px-4 py-1 rounded-full text-xs font-bold bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg">
                    MÁS POPULAR
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-white font-bold text-lg mb-1">{plan.title}</h3>
                <p className="text-white/30 text-sm">{plan.description}</p>
              </div>

              <div className="flex items-end gap-1 mb-8">
                <span className="text-5xl font-black text-white">{plan.price}</span>
                <span className="text-white/30 text-sm mb-2">{plan.period}</span>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${
                      plan.isFeatured ? 'bg-cyan-500/20' : 'bg-white/10'
                    }`}>
                      <Check className={`w-3 h-3 ${plan.isFeatured ? 'text-cyan-400' : 'text-white/50'}`} />
                    </div>
                    <span className="text-white/60 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <Link href={plan.buttonLink} className="block">
                <button
                  className={`w-full py-3 rounded-xl font-bold text-sm transition-all duration-300 ${
                    plan.isFeatured
                      ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:-translate-y-0.5'
                      : 'border border-white/10 text-white/70 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {plan.buttonText}
                </button>
              </Link>
              </div>
          ))}
        </div>
      </div>
    </section>
  );
};