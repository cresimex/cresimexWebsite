import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface QuoteOptions {
  projectType: string;
  features: string[];
  timeline: string;
  budget: string;
}

const projectTypes = [
  { id: 'landing', name: 'Landing Page', basePrice: 5000, icon: '📄' },
  { id: 'website', name: 'Sitio Web Completo', basePrice: 15000, icon: '🌐' },
  { id: 'ecommerce', name: 'E-commerce', basePrice: 30000, icon: '🛒' },
  { id: 'app', name: 'Aplicación Web', basePrice: 40000, icon: '⚡' },
  { id: 'custom', name: 'Proyecto Personalizado', basePrice: 0, icon: '✨' },
];

const features = [
  { id: 'responsive', name: 'Diseño Responsive', price: 0 },
  { id: 'seo', name: 'SEO Optimizado', price: 3000 },
  { id: 'cms', name: 'Sistema de Administración', price: 8000 },
  { id: 'auth', name: 'Sistema de Login/Registro', price: 6000 },
  { id: 'payment', name: 'Pasarela de Pagos', price: 10000 },
  { id: 'analytics', name: 'Analytics & Dashboard', price: 5000 },
  { id: 'multilang', name: 'Multi-idioma', price: 4000 },
  { id: 'api', name: 'API REST', price: 7000 },
];

const timelines = [
  { id: 'urgent', name: '1-2 semanas (Urgente)', multiplier: 1.5 },
  { id: 'normal', name: '3-4 semanas (Normal)', multiplier: 1 },
  { id: 'flexible', name: '5+ semanas (Flexible)', multiplier: 0.9 },
];

export default function QuoteCalculator() {
  const [step, setStep] = useState(1);
  const [options, setOptions] = useState<QuoteOptions>({
    projectType: '',
    features: ['responsive'],
    timeline: 'normal',
    budget: '',
  });

  const [showResult, setShowResult] = useState(false);

  const calculatePrice = () => {
    const projectTypeData = projectTypes.find(p => p.id === options.projectType);
    if (!projectTypeData || projectTypeData.id === 'custom') return null;

    let basePrice = projectTypeData.basePrice;
    
    // Add features price
    const featuresPrice = options.features.reduce((total, featureId) => {
      const feature = features.find(f => f.id === featureId);
      return total + (feature?.price || 0);
    }, 0);

    // Apply timeline multiplier
    const timelineData = timelines.find(t => t.id === options.timeline);
    const multiplier = timelineData?.multiplier || 1;

    const totalPrice = (basePrice + featuresPrice) * multiplier;
    return totalPrice;
  };

  const handleProjectTypeSelect = (typeId: string) => {
    setOptions({ ...options, projectType: typeId });
    setStep(2);
  };

  const toggleFeature = (featureId: string) => {
    if (featureId === 'responsive') return; // Always included

    setOptions(prev => ({
      ...prev,
      features: prev.features.includes(featureId)
        ? prev.features.filter(f => f !== featureId)
        : [...prev.features, featureId]
    }));
  };

  const handleContinueToTimeline = () => {
    setStep(3);
  };

  const handleGenerateQuote = () => {
    setShowResult(true);
  };

  const resetCalculator = () => {
    setStep(1);
    setOptions({
      projectType: '',
      features: ['responsive'],
      timeline: 'normal',
      budget: '',
    });
    setShowResult(false);
  };

  const estimatedPrice = calculatePrice();

  return (
    <div className="max-w-4xl mx-auto">
      <AnimatePresence mode="wait">
        {!showResult ? (
          <motion.div
            key="calculator"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="glass-effect rounded-3xl p-8 md:p-12"
          >
            {/* Progress bar */}
            <div className="mb-8">
              <div className="flex justify-between mb-2">
                {[1, 2, 3].map((s) => (
                  <div
                    key={s}
                    className={`text-sm font-semibold ${
                      s <= step ? 'text-primary-400' : 'text-dark-500'
                    }`}
                  >
                    Paso {s}
                  </div>
                ))}
              </div>
              <div className="h-2 bg-dark-800 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-primary-500 to-accent-500"
                  initial={{ width: '0%' }}
                  animate={{ width: `${(step / 3) * 100}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>
            </div>

            {/* Step 1: Project Type */}
            {step === 1 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <h3 className="text-3xl font-bold mb-4 text-white">
                  ¿Qué tipo de proyecto necesitas?
                </h3>
                <p className="text-dark-300 mb-8">
                  Selecciona el que mejor se ajuste a tus necesidades
                </p>

                <div className="grid md:grid-cols-2 gap-4">
                  {projectTypes.map((type) => (
                    <button
                      key={type.id}
                      onClick={() => handleProjectTypeSelect(type.id)}
                      className="text-left p-6 rounded-2xl border-2 border-white/10 hover:border-primary-500/50 
                               bg-white/5 hover:bg-white/10 transition-all duration-300 group"
                    >
                      <div className="text-4xl mb-3">{type.icon}</div>
                      <h4 className="text-xl font-semibold text-white mb-2 group-hover:text-primary-400 transition-colors">
                        {type.name}
                      </h4>
                      {type.basePrice > 0 && (
                        <p className="text-dark-400 text-sm">
                          Desde ${type.basePrice.toLocaleString('es-MX')} MXN
                        </p>
                      )}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Step 2: Features */}
            {step === 2 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <h3 className="text-3xl font-bold mb-4 text-white">
                  ¿Qué funcionalidades necesitas?
                </h3>
                <p className="text-dark-300 mb-8">
                  Selecciona todas las que apliquen
                </p>

                <div className="grid md:grid-cols-2 gap-4 mb-8">
                  {features.map((feature) => {
                    const isSelected = options.features.includes(feature.id);
                    const isRequired = feature.id === 'responsive';

                    return (
                      <button
                        key={feature.id}
                        onClick={() => toggleFeature(feature.id)}
                        disabled={isRequired}
                        className={`text-left p-4 rounded-xl border-2 transition-all duration-300
                          ${isSelected 
                            ? 'border-primary-500 bg-primary-500/10' 
                            : 'border-white/10 bg-white/5 hover:bg-white/10'
                          }
                          ${isRequired ? 'opacity-75 cursor-not-allowed' : 'cursor-pointer'}
                        `}
                      >
                        <div className="flex items-start justify-between mb-2">
                          <h4 className="text-white font-semibold">
                            {feature.name}
                            {isRequired && (
                              <span className="ml-2 text-xs text-primary-400">(Incluido)</span>
                            )}
                          </h4>
                          <div
                            className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0
                              ${isSelected 
                                ? 'border-primary-500 bg-primary-500' 
                                : 'border-white/30'
                              }
                            `}
                          >
                            {isSelected && (
                              <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                              </svg>
                            )}
                          </div>
                        </div>
                        {feature.price > 0 && (
                          <p className="text-dark-400 text-sm">
                            +${feature.price.toLocaleString('es-MX')} MXN
                          </p>
                        )}
                      </button>
                    );
                  })}
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={() => setStep(1)}
                    className="btn-secondary flex-1"
                  >
                    ← Atrás
                  </button>
                  <button
                    onClick={handleContinueToTimeline}
                    className="btn-primary flex-1"
                  >
                    Continuar →
                  </button>
                </div>
              </motion.div>
            )}

            {/* Step 3: Timeline & Budget */}
            {step === 3 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <h3 className="text-3xl font-bold mb-4 text-white">
                  Detalles finales
                </h3>
                <p className="text-dark-300 mb-8">
                  ¿Cuándo necesitas el proyecto listo?
                </p>

                <div className="space-y-4 mb-8">
                  {timelines.map((timeline) => {
                    const isSelected = options.timeline === timeline.id;

                    return (
                      <button
                        key={timeline.id}
                        onClick={() => setOptions({ ...options, timeline: timeline.id })}
                        className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-300
                          ${isSelected 
                            ? 'border-primary-500 bg-primary-500/10' 
                            : 'border-white/10 bg-white/5 hover:bg-white/10'
                          }
                        `}
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="text-white font-semibold mb-1">{timeline.name}</h4>
                            <p className="text-dark-400 text-sm">
                              {timeline.multiplier > 1 
                                ? `+${((timeline.multiplier - 1) * 100).toFixed(0)}% adicional` 
                                : timeline.multiplier < 1
                                ? `${((1 - timeline.multiplier) * 100).toFixed(0)}% descuento`
                                : 'Precio estándar'
                              }
                            </p>
                          </div>
                          <div
                            className={`w-6 h-6 rounded-full border-2 flex items-center justify-center
                              ${isSelected 
                                ? 'border-primary-500 bg-primary-500' 
                                : 'border-white/30'
                              }
                            `}
                          >
                            {isSelected && (
                              <div className="w-3 h-3 bg-white rounded-full" />
                            )}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={() => setStep(2)}
                    className="btn-secondary flex-1"
                  >
                    ← Atrás
                  </button>
                  <button
                    onClick={handleGenerateQuote}
                    className="btn-primary flex-1"
                  >
                    Ver Cotización
                  </button>
                </div>
              </motion.div>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="result"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-effect rounded-3xl p-8 md:p-12 text-center"
          >
            <div className="mb-6">
              <div className="w-20 h-20 bg-gradient-to-br from-primary-500 to-accent-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-3xl font-bold text-white mb-4">
                ¡Tu cotización está lista!
              </h3>
            </div>

            {estimatedPrice !== null ? (
              <>
                <div className="mb-8">
                  <p className="text-dark-400 mb-2">Inversión estimada:</p>
                  <div className="text-5xl md:text-6xl font-bold gradient-text mb-2">
                    ${estimatedPrice.toLocaleString('es-MX')}
                  </div>
                  <p className="text-dark-400 text-sm">MXN (pesos mexicanos)</p>
                </div>

                <div className="glass-effect rounded-2xl p-6 mb-8 text-left">
                  <h4 className="text-white font-semibold mb-4">Resumen de tu proyecto:</h4>
                  <ul className="space-y-2 text-dark-300">
                    <li className="flex items-start">
                      <svg className="w-5 h-5 text-primary-400 mr-2 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      {projectTypes.find(p => p.id === options.projectType)?.name}
                    </li>
                    <li className="flex items-start">
                      <svg className="w-5 h-5 text-primary-400 mr-2 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      {options.features.length} funcionalidades incluidas
                    </li>
                    <li className="flex items-start">
                      <svg className="w-5 h-5 text-primary-400 mr-2 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      {timelines.find(t => t.id === options.timeline)?.name}
                    </li>
                  </ul>
                </div>
              </>
            ) : (
              <div className="mb-8">
                <p className="text-dark-300 mb-4">
                  Has seleccionado un proyecto personalizado. Te contactaré para discutir 
                  los detalles y darte una cotización precisa.
                </p>
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={resetCalculator}
                className="btn-secondary flex-1"
              >
                Nueva Cotización
              </button>
              <a
                href="#contacto"
                className="btn-primary flex-1 inline-block"
              >
                Solicitar Propuesta
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
