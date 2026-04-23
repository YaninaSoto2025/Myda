'use client';
import React, { useState } from 'react';
import * as XLSX from 'xlsx';

interface DataRow {
  [key: string]: any;
}

const COLORS = ['#06b6d4', '#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b'];

export default function DemoPage() {
  const [data, setData] = useState<DataRow[]>([]);
  const [columns, setColumns] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string>('');
  const [statusMessage, setStatusMessage] = useState<string>('');
  const [statusType, setStatusType] = useState<'success' | 'warning' | 'error' | ''>('');

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsLoading(true);
    setError('');

    try {
      const reader = new FileReader();
      reader.onload = (e) => {
        const data = new Uint8Array(e.target?.result as ArrayBuffer);
        const workbook = XLSX.read(data, { type: 'array' });
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        const jsonData = XLSX.utils.sheet_to_json(worksheet) as DataRow[];

        if (jsonData.length === 0) {
          setError('El archivo está vacío o no contiene datos válidos.');
          setStatusMessage('El archivo no se pudo cargar porque no contiene datos.');
          setStatusType('error');
          setIsLoading(false);
          return;
        }

        const detectedColumns = Object.keys(jsonData[0]);
        const detectedNumericColumns = detectedColumns.filter(col => jsonData.some(row => !Number.isNaN(parseNumericValue(row[col]))));

        setData(jsonData);
        setColumns(detectedColumns);

        if (detectedNumericColumns.length === 0) {
          setStatusMessage('Archivo cargado, pero no se detectaron columnas numéricas válidas para gráficos.');
          setStatusType('warning');
        } else {
          setStatusMessage(`Archivo cargado: ${jsonData.length} filas y ${detectedColumns.length} columnas detectadas.`);
          setStatusType('success');
        }
        setIsLoading(false);
      };
      reader.onerror = () => {
        setError('Error al leer el archivo. Intenta con otro archivo Excel.');
        setStatusMessage('Hubo un problema al leer el archivo. Por favor, prueba con otro archivo o revisa su formato.');
        setStatusType('error');
        setIsLoading(false);
      };
      reader.readAsArrayBuffer(file);
    } catch (err) {
      setError('Error al procesar el archivo. Asegúrate de que sea un archivo Excel válido.');
      setStatusMessage('No se pudo procesar el archivo. Verifica que sea un Excel válido y vuelve a intentarlo.');
      setStatusType('error');
      setIsLoading(false);
    }
  };

  const parseNumericValue = (value: any) => {
    if (typeof value === 'number') return value;
    if (typeof value !== 'string') return NaN;
    const cleaned = value.toString().replace(/\s+/g, '').replace(/,/g, '.').replace(/[^0-9.-]/g, '');
    const parsed = parseFloat(cleaned);
    return Number.isFinite(parsed) ? parsed : NaN;
  };

  const generateChartData = (colX: string, colY: string) => {
    return data.slice(0, 10).map((row, index) => ({
      name: String(row[colX] ?? `Item ${index + 1}`),
      value: parseNumericValue(row[colY]),
    })).filter(item => !Number.isNaN(item.value));
  };

  const getNumericColumns = () => columns.filter(col => data.some(row => !Number.isNaN(parseNumericValue(row[col]))));

  const numericColumns = getNumericColumns();
  const selectedX = columns.find(col => !numericColumns.includes(col)) || columns[0] || '';
  const selectedY = numericColumns[0] || '';
  const chartData = selectedX && selectedY ? generateChartData(selectedX, selectedY) : [];
  const maxValue = chartData.length > 0 ? Math.max(...chartData.map(d => d.value)) : 0;

  const getStatusClass = (type: string) => {
    if (type === 'success') return 'bg-emerald-500/10 border-emerald-400/20 text-emerald-200';
    if (type === 'warning') return 'bg-amber-500/10 border-amber-400/20 text-amber-200';
    if (type === 'error') return 'bg-red-500/10 border-red-400/20 text-red-200';
    return 'hidden';
  };

  const linePoints = chartData.map((item, index) => {
    const width = 320;
    const height = 160;
    const x = chartData.length > 1 ? (index * (width / (chartData.length - 1))) : 0;
    const y = height - (maxValue > 0 ? (item.value / maxValue) * height : 0);
    return `${x},${y}`;
  }).join(' ');

  return (
    <div className="min-h-screen bg-[#080b14] text-white">
      {/* Header */}
      <header className="bg-[#080b14]/90 backdrop-blur-xl border-b border-white/5 py-4">
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 12L8 4L13 12H3Z" fill="white" fillOpacity="0.9"/>
              </svg>
            </div>
            <span className="text-white font-bold text-lg tracking-tight">Myda</span>
          </div>
          <div className="text-sm text-white/50">Demo Gratuito</div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Upload Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-black mb-4">Prueba Myda Gratis</h1>
          <p className="text-white/60 text-lg mb-8">Sube tu archivo Excel y ve cómo transformamos tus datos en insights visuales</p>

          <div className="relative">
            <input
              type="file"
              accept=".xlsx,.xls"
              onChange={handleFileUpload}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              disabled={isLoading}
            />
            <div className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 px-8 py-4 rounded-xl text-white font-bold transition-all duration-300 hover:scale-105 hover:shadow-2xl shadow-cyan-500/25 flex items-center justify-center gap-3 mx-auto max-w-xs">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
              {isLoading ? 'Procesando...' : 'Subir Archivo Excel'}
            </div>
          </div>

          {error && (
            <p className="text-red-400 mt-4">{error}</p>
          )}
          {statusMessage && !error && (
            <div className={`mt-4 rounded-2xl border px-4 py-3 text-sm ${getStatusClass(statusType)}`}>
              {statusMessage}
            </div>
          )}
        </div>

        {data.length > 0 && (
          <div>
            {/* Data Preview */}
            <div className="bg-white/5 rounded-xl p-6 mb-8">
              <div className="flex flex-col gap-3 mb-4">
                <div className="flex items-center gap-2">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <h2 className="text-2xl font-bold">Vista Previa de Datos</h2>
                </div>
                {numericColumns.length === 0 && (
                  <div className="rounded-2xl border border-amber-400/30 bg-amber-500/10 p-4 text-amber-100">
                    <p className="font-semibold">Atención:</p>
                    <p className="text-sm mt-1">Este archivo no contiene columnas numéricas válidas para generar gráficos. Revisa la hoja o usa otra columna con valores numéricos.</p>
                  </div>
                )}
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-white/10">
                      {columns.slice(0, 5).map(col => (
                        <th key={col} className="text-left py-2 px-4 font-semibold">{col}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {data.slice(0, 5).map((row, index) => (
                      <tr key={index} className="border-b border-white/5">
                        {columns.slice(0, 5).map(col => (
                          <td key={col} className="py-2 px-4">{String(row[col] || '')}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Simple Charts */}
            {chartData.length > 0 && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Bar Chart */}
                <div className="bg-white/5 rounded-xl p-6">
                  <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                    Gráfico de Barras
                  </h3>
                  <div className="flex items-end gap-2 h-64">
                    {chartData.map((item, index) => {
                      const height = maxValue > 0 ? (item.value / maxValue) * 100 : 0;
                      return (
                        <div key={index} className="flex-1 flex flex-col items-center">
                          <div
                            className="w-full bg-gradient-to-t from-cyan-500 to-blue-600 rounded-t transition-all duration-500 hover:opacity-80"
                            style={{ height: `${height}%`, minHeight: '12px' }}
                          ></div>
                          <span className="text-xs mt-2 text-center truncate w-full">{item.name}</span>
                        </div>
                      );
                    })}
                  </div>
                  <div className="mt-6 bg-[#111827]/80 rounded-2xl p-4 border border-white/10">
                    <p className="text-sm text-white/70 mb-2">Resumen del gráfico de barras</p>
                    <p className="text-white text-sm leading-relaxed">
                      Muestra la distribución de <span className="font-semibold">{selectedY}</span> para las primeras 10 filas. Las barras comparan rápidamente los valores, y los picos indican los elementos con mayor valor.
                    </p>
                  </div>
                </div>

                {/* Trend Chart */}
                <div className="bg-white/5 rounded-xl p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h4l3 10 4-18 3 10h4" />
                    </svg>
                    <h3 className="text-xl font-bold">Tendencia</h3>
                  </div>
                  <div className="relative h-64 bg-[#0f172a]/80 rounded-2xl p-4">
                    <svg viewBox="0 0 320 160" className="absolute inset-0 w-full h-full">
                      <polyline
                        fill="none"
                        stroke="#38bdf8"
                        strokeWidth="3"
                        points={linePoints}
                      />
                      {chartData.map((item, index) => {
                        const width = 320;
                        const height = 160;
                        const x = chartData.length > 1 ? (index * (width / (chartData.length - 1))) : 0;
                        const y = height - (maxValue > 0 ? (item.value / maxValue) * height : 0);
                        return (
                          <circle key={index} cx={x} cy={y} r="4" fill="#38bdf8" />
                        );
                      })}
                    </svg>
                    <div className="absolute bottom-4 left-4 right-4 text-white/70 text-sm grid grid-cols-2 gap-3">
                      {chartData.map((item, index) => (
                        <div key={index} className="truncate">
                          <span className="font-semibold text-white">{item.name}</span> <br />
                          <span>{item.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="mt-6 bg-[#111827]/80 rounded-2xl p-4 border border-white/10">
                    <p className="text-sm text-white/70 mb-2">Insight de tendencia</p>
                    <p className="text-white text-sm leading-relaxed">
                      El gráfico muestra cómo varía <span className="font-semibold">{selectedY}</span> en las primeras 10 entradas. Una curva ascendente indica crecimiento, mientras que una caída señala disminución en el valor.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {data.length > 0 && numericColumns.length > 0 && chartData.length === 0 && (
              <div className="rounded-2xl border border-amber-400/30 bg-amber-500/10 p-6 mb-8 text-amber-100">
                <h3 className="font-semibold text-lg">No se pueden mostrar gráficos</h3>
                <p className="text-sm mt-2">Aunque se detectaron columnas numéricas, los primeros datos no contienen valores válidos para trazar. Verifica el archivo o ajusta la hoja.</p>
              </div>
            )}

            {/* Stats */}
            <div className="mt-12">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
                Estadísticas Básicas
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {/* Total Rows Stat */}
                <div className="bg-gradient-to-br from-cyan-500/10 to-cyan-600/5 rounded-xl p-6 border border-cyan-400/20 hover:border-cyan-400/40 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10">
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-10 h-10 rounded-lg bg-cyan-500/20 flex items-center justify-center">
                      <svg className="w-5 h-5 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </div>
                    <span className="text-xs font-semibold text-cyan-300 bg-cyan-500/20 px-2 py-1 rounded">Filas</span>
                  </div>
                  <p className="text-sm text-white/60 mb-1">Total de filas</p>
                  <p className="text-3xl font-black text-white">{data.length}</p>
                </div>

                {/* Numeric Columns Stat */}
                <div className="bg-gradient-to-br from-blue-500/10 to-blue-600/5 rounded-xl p-6 border border-blue-400/20 hover:border-blue-400/40 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/10">
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
                      <svg className="w-5 h-5 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <span className="text-xs font-semibold text-blue-300 bg-blue-500/20 px-2 py-1 rounded">Columnas</span>
                  </div>
                  <p className="text-sm text-white/60 mb-1">Columnas numéricas</p>
                  <p className="text-3xl font-black text-white">{numericColumns.length}</p>
                </div>

                {numericColumns.length > 0 && (
                  <>
                    {/* Max Value Stat */}
                    <div className="bg-gradient-to-br from-emerald-500/10 to-emerald-600/5 rounded-xl p-6 border border-emerald-400/20 hover:border-emerald-400/40 transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/10">
                      <div className="flex items-center justify-between mb-3">
                        <div className="w-10 h-10 rounded-lg bg-emerald-500/20 flex items-center justify-center">
                          <svg className="w-5 h-5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7H5v12h12V9m0-2h6m0 0v6m0-6L7 17" />
                          </svg>
                        </div>
                        <span className="text-xs font-semibold text-emerald-300 bg-emerald-500/20 px-2 py-1 rounded">Máximo</span>
                      </div>
                      <p className="text-sm text-white/60 mb-1">Valor máximo ({selectedY})</p>
                      <p className="text-3xl font-black text-white">{Math.max(...data.map(row => parseNumericValue(row[selectedY])))}</p>
                    </div>

                    {/* Min Value Stat */}
                    <div className="bg-gradient-to-br from-amber-500/10 to-amber-600/5 rounded-xl p-6 border border-amber-400/20 hover:border-amber-400/40 transition-all duration-300 hover:shadow-lg hover:shadow-amber-500/10">
                      <div className="flex items-center justify-between mb-3">
                        <div className="w-10 h-10 rounded-lg bg-amber-500/20 flex items-center justify-center">
                          <svg className="w-5 h-5 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 17H5v2h12v-6m0 0l-6-6m6 6L7 5" />
                          </svg>
                        </div>
                        <span className="text-xs font-semibold text-amber-300 bg-amber-500/20 px-2 py-1 rounded">Mínimo</span>
                      </div>
                      <p className="text-sm text-white/60 mb-1">Valor mínimo ({selectedY})</p>
                      <p className="text-3xl font-black text-white">{Math.min(...data.map(row => parseNumericValue(row[selectedY])))}</p>
                    </div>

                    {/* Average Stat */}
                    <div className="bg-gradient-to-br from-purple-500/10 to-purple-600/5 rounded-xl p-6 border border-purple-400/20 hover:border-purple-400/40 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/10">
                      <div className="flex items-center justify-between mb-3">
                        <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center">
                          <svg className="w-5 h-5 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                          </svg>
                        </div>
                        <span className="text-xs font-semibold text-purple-300 bg-purple-500/20 px-2 py-1 rounded">Promedio</span>
                      </div>
                      <p className="text-sm text-white/60 mb-1">Promedio ({selectedY})</p>
                      <p className="text-3xl font-black text-white">{(data.reduce((sum, row) => sum + parseNumericValue(row[selectedY]), 0) / data.length).toFixed(2)}</p>
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Call to Action */}
            <div className="text-center mt-12 p-8 bg-gradient-to-r from-cyan-500/10 to-blue-600/10 rounded-xl border border-cyan-500/20">
              <h3 className="text-2xl font-bold mb-4">¿Te gusta lo que ves?</h3>
              <p className="text-white/60 mb-6">Regístrate para acceder a análisis avanzados, exportación de datos y mucho más.</p>
              <button className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 px-8 py-3 rounded-lg text-white font-bold transition-all duration-300 hover:scale-105">
                Crear Cuenta Gratuita
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}