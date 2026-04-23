import React from 'react';
import Link from 'next/link';

export const Footer = () => {
  return (
    <footer className="bg-[#080b14] border-t border-white/5 py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-16">
          {/* Brand */}
          <div className="max-w-xs">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 12L8 4L13 12H3Z" fill="white" fillOpacity="0.9"/>
                </svg>
              </div>
              <span className="text-white font-bold text-lg tracking-tight">
                Myda
              </span>
            </div>
            <p className="text-white/30 text-sm leading-relaxed">
              Transforma tus datos de ventas en decisiones inteligentes con análisis en tiempo real.
            </p>
          </div>

          {/* Links */}
          <div className="grid grid-cols-2 gap-12">
            <div>
              <h4 className="text-white/50 text-xs font-semibold tracking-widest uppercase mb-4">Producto</h4>
              <ul className="space-y-3">
                {['Funcionalidades', 'Precios', 'Seguridad'].map((item) => (
                  <li key={item}>
                    <Link href="#" className="text-white/30 hover:text-white text-sm transition-colors">
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-white/50 text-xs font-semibold tracking-widest uppercase mb-4">Empresa</h4>
              <ul className="space-y-3">
                {['Sobre nosotros', 'Blog', 'Contacto'].map((item) => (
                  <li key={item}>
                    <Link href="#" className="text-white/30 hover:text-white text-sm transition-colors">
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/20 text-xs">
            © 2026 Myda. Todos los derechos reservados.
          </p>
          <div className="flex gap-6">
            {['Privacidad', 'Términos'].map((item) => (
              <Link key={item} href="#" className="text-white/20 hover:text-white/50 text-xs transition-colors">
                {item}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};