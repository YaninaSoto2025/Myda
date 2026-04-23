'use client';
import React from 'react';
import Link from 'next/link';

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#080b14]">
      {/* Animated grid background */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `
            linear-gradient(rgba(6, 182, 212, 0.15) 1px, transparent 1px),
            linear-gradient(90deg, rgba(6, 182, 212, 0.15) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Glow blobs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none animate-float" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none animate-float-delayed" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-600/5 rounded-full blur-3xl pointer-events-none animate-float-slow" />

      <div
        className="relative z-10 max-w-5xl mx-auto px-6 text-center"
      >
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
          <span className="text-cyan-400 text-xs font-semibold tracking-widest uppercase">
            Análisis en tiempo real
          </span>
        </div>

        {/* Headline */}
        <h1 className="text-5xl md:text-7xl font-black text-white leading-[1.05] mb-6 tracking-tight">
          Transforma tus datos
          <br />
          <span
            className="text-transparent bg-clip-text"
            style={{
              backgroundImage: 'linear-gradient(135deg, #22d3ee 0%, #3b82f6 50%, #818cf8 100%)',
            }}
          >
            en decisiones
          </span>
        </h1>

        <p className="text-white/50 text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed">
          Sube tus archivos de Excel y obtén análisis visuales al instante.
          <br className="hidden md:block" />
          Simple, rápido y extraordinariamente poderoso.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link href="/demo">
            <button
              className="group relative px-8 py-4 rounded-xl text-white font-bold text-base overflow-hidden shadow-2xl shadow-cyan-500/25 hover:shadow-cyan-500/40 transition-all duration-300 hover:-translate-y-0.5 animate-glow"
              style={{
                background: 'linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%)',
              }}
            >
              <span className="relative z-10 flex items-center gap-2">
                Probar Demo Gratis
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </span>
            </button>
          </Link>
          <Link href="#features">
            <button className="px-8 py-4 rounded-xl text-white/70 hover:text-white font-semibold text-base border border-white/10 hover:border-white/20 bg-white/5 hover:bg-white/10 transition-all duration-300">
              Ver cómo funciona
            </button>
          </Link>
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-2xl mx-auto">
          {[
            { value: '10x', label: 'Más rápido', icon: '⚡', color: 'from-cyan-500/20 to-cyan-600/10 border-cyan-400/30 hover:border-cyan-400/60 hover:shadow-cyan-500/20' },
            { value: '99%', label: 'Precisión', icon: '🎯', color: 'from-blue-500/20 to-blue-600/10 border-blue-400/30 hover:border-blue-400/60 hover:shadow-blue-500/20' },
            { value: '500+', label: 'Empresas', icon: '🏢', color: 'from-purple-500/20 to-purple-600/10 border-purple-400/30 hover:border-purple-400/60 hover:shadow-purple-500/20' },
          ].map((stat) => (
            <div
              key={stat.label}
              className={`bg-gradient-to-br ${stat.color} rounded-xl p-6 border backdrop-blur-sm transition-all duration-300 hover:scale-105 shadow-lg`}
            >
              <div className="text-3xl mb-3">{stat.icon}</div>
              <div className="text-3xl font-black text-white mb-2">{stat.value}</div>
              <div className="text-white/50 text-sm font-medium tracking-wide uppercase">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#080b14] to-transparent pointer-events-none" />
    </section>
  );
};