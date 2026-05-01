import { useState, useEffect } from 'react';
import { 
  Plus, 
  Search, 
  ArrowLeft, 
  ChevronRight, 
  ArrowRight,
  Stethoscope,
  Activity,
  AlertCircle,
  FileText,
  CheckCircle2,
  Brain,
  Zap,
  RotateCcw
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { cn } from '../lib/utils';

type Step = 'intake' | 'tests' | 'analysis' | 'result';

export function DiagnosticEngine() {
  const navigate = useNavigate();
  const [step, setStep] = useState<Step>('intake');
  const [symptoms, setSymptoms] = useState<string[]>([]);
  const [testResults, setTestResults] = useState<{ [key: string]: 'pos' | 'neg' | 'none' }>({
    'Лахман-тест': 'none',
    'Передний выдвижной ящик': 'none',
    'Pivot Shift тест': 'none',
    'МакМаррей текст': 'none'
  });

  const availableSymptoms = ['Боль', 'Блокировка сустава', 'Нестабильность', 'Отек', 'Ограничение движений', 'Слабость', 'Звук хлопка/треска'];

  const toggleSymptom = (s: string) => {
    setSymptoms(prev => prev.includes(s) ? prev.filter(item => item !== s) : [...prev, s]);
  };

  const handleNext = () => {
    if (step === 'intake') setStep('tests');
    else if (step === 'tests') setStep('analysis');
  };

  useEffect(() => {
    if (step === 'analysis') {
      const timer = setTimeout(() => setStep('result'), 3500);
      return () => clearTimeout(timer);
    }
  }, [step]);

  return (
    <div className="min-h-full bg-surface-container-low/30">
      <div className="mx-auto max-w-4xl p-8">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => navigate(-1)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-surface-container-high bg-white hover:bg-surface-container-low transition-colors"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <div>
              <h1 className="font-h2">AI Клинический опрос</h1>
              <p className="font-body-md text-on-surface-variant">Диагностика пациента</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {['intake', 'tests', 'analysis', 'result'].map((s, i) => (
              <div key={s} className="flex items-center">
                <div 
                  className={cn(
                    "h-2 w-12 rounded-full transition-all duration-500",
                    step === s ? "bg-secondary w-16" : (['intake', 'tests', 'analysis', 'result'].indexOf(step) > i ? "bg-secondary/40" : "bg-surface-container-highest")
                  )} 
                />
                {i < 3 && <div className="mx-1 h-0.5 w-2 bg-on-surface-variant/10" />}
              </div>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {step === 'intake' && (
            <motion.div
              key="intake"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="space-y-8"
            >
              <div className="rounded-3xl border border-surface-container-high bg-white p-8 shadow-sm">
                <h2 className="font-h3 mb-6 flex items-center gap-2">
                  <Activity className="h-5 w-5 text-secondary" />
                  Карта основных симптомов
                </h2>
                
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {availableSymptoms.map(s => (
                    <button
                      key={s}
                      onClick={() => toggleSymptom(s)}
                      className={cn(
                        "flex items-center gap-3 rounded-2xl border p-4 px-5 text-left transition-all duration-200",
                        symptoms.includes(s) 
                          ? "border-secondary bg-secondary/5 text-secondary shadow-sm ring-1 ring-secondary/20" 
                          : "border-surface-container-high hover:border-surface-container-highest hover:bg-surface-container-low"
                      )}
                    >
                      <div className={cn(
                        "h-4 w-4 rounded-full border-2 transition-all",
                        symptoms.includes(s) ? "border-secondary bg-secondary" : "border-surface-container-high"
                      )} />
                      <span className="font-body-md font-bold">{s}</span>
                    </button>
                  ))}
                </div>

                <div className="mt-8 space-y-4">
                  <h3 className="font-label-caps text-on-surface-variant/60">Интенсивность боли (шкала ВАШ)</h3>
                  <div className="flex items-center gap-4">
                    <span className="font-data-mono font-bold text-secondary">0</span>
                    <input type="range" className="h-2 flex-1 accent-secondary" min="0" max="10" defaultValue="7" />
                    <span className="font-data-mono font-bold text-error">10</span>
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-3">
                <button className="rounded-xl px-6 py-3 font-body-md font-bold text-on-surface-variant hover:bg-surface-container-low">Сохранить черновик</button>
                <button 
                  onClick={handleNext}
                  className="flex items-center gap-2 rounded-xl bg-secondary px-8 py-3 font-body-md font-bold text-white shadow-lg shadow-secondary/20 hover:brightness-110"
                >
                  Подтвердить симптомы <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          )}

          {step === 'tests' && (
            <motion.div
              key="tests"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="rounded-3xl border border-surface-container-high bg-white p-8 shadow-sm">
                <h2 className="font-h3 mb-6 flex items-center gap-2">
                  <Stethoscope className="h-5 w-5 text-secondary" />
                  Физикальные тесты
                </h2>
                
                <div className="space-y-4">
                  {Object.keys(testResults).map(test => (
                    <div key={test} className="flex items-center justify-between rounded-2xl border border-surface-container-low bg-surface-container-low/20 p-5">
                      <div className="flex flex-col">
                        <span className="font-body-md font-bold text-on-surface">{test}</span>
                        <span className="text-[11px] text-on-surface-variant/60 uppercase font-bold tracking-wider">Клинический индикатор</span>
                      </div>
                      <div className="flex bg-white rounded-xl p-1 shadow-sm border border-surface-container-high">
                        <button 
                          onClick={() => setTestResults(prev => ({...prev, [test]: 'pos'}))}
                          className={cn(
                            "px-5 py-2 rounded-lg font-data-mono font-bold transition-all",
                            testResults[test] === 'pos' ? "bg-error text-white" : "text-on-surface-variant/40 hover:bg-surface-container-low"
                          )}
                        >
                          Положит.
                        </button>
                        <button 
                          onClick={() => setTestResults(prev => ({...prev, [test]: 'neg'}))}
                          className={cn(
                            "px-5 py-2 rounded-lg font-data-mono font-bold transition-all",
                            testResults[test] === 'neg' ? "bg-tertiary-fixed-dim text-white" : "text-on-surface-variant/40 hover:bg-surface-container-low"
                          )}
                        >
                          Отрицат.
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-between items-center">
                <button onClick={() => setStep('intake')} className="text-secondary font-body-md font-bold hover:underline">Вернуться к симптомам</button>
                <div className="flex gap-3">
                  <button 
                    onClick={handleNext}
                    className="flex items-center gap-2 rounded-xl bg-secondary px-8 py-3 font-body-md font-bold text-white shadow-lg shadow-secondary/20 hover:brightness-110"
                  >
                    Запустить AI синтез <Brain className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {step === 'analysis' && (
            <motion.div
              key="analysis"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center p-12 text-center"
            >
              <div className="relative mb-10 h-32 w-32">
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                  className="absolute inset-0 rounded-full border-4 border-secondary/10 border-t-secondary"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Brain className="h-10 w-10 text-secondary animate-pulse" />
                </div>
              </div>
              <h2 className="font-h2 mb-4">Анализ клинических данных</h2>
              <div className="max-w-md space-y-3">
                <p className="font-body-lg text-on-surface-variant">Сверка симптомов с результатами тестов и паттернами МРТ...</p>
                <div className="h-1.5 w-full bg-surface-container-highest rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: '100%' }}
                    transition={{ duration: 3.5 }}
                    className="h-full bg-secondary"
                  />
                </div>
                <div className="flex justify-between font-data-mono text-[11px] text-on-surface-variant/60 uppercase">
                  <span>Сканирование базы знаний</span>
                  <span>94% Точность совпадения</span>
                </div>
              </div>
            </motion.div>
          )}

          {step === 'result' && (
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <div className="rounded-3xl border border-secondary/20 bg-secondary/5 p-8 shadow-sm backdrop-blur-sm">
                <div className="mb-8 flex items-start justify-between">
                  <div>
                    <div className="mb-2 flex items-center gap-2 rounded-full bg-secondary/10 px-3 py-1 text-secondary font-status-badge">
                      <Zap className="h-3 w-3" /> AI АНАЛИЗ ЗАВЕРШЕН
                    </div>
                    <h2 className="font-h1 text-secondary">Полный разрыв ПКС</h2>
                    <p className="font-body-lg text-on-surface-variant mt-2 max-w-xl">
                      Сильная клиническая корреляция между положительным тестом Лахмана, сообщаемой нестабильностью и результатами МРТ.
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="block font-label-caps text-on-surface-variant/60">Уровень уверенности</span>
                    <span className="font-h1 text-tertiary-fixed-dim">98.4%</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h3 className="font-label-caps text-on-surface-variant/60">Цепочка рассуждений</h3>
                    <div className="space-y-3">
                      {[
                        'Положительный Лахман указывает на смещение 6мм+',
                        'МРТ подтверждает прерывистость волокон',
                        'Симптомы "проваливания" соответствуют мех. нестабильности',
                        'Паттерн ушиба кости соответствует Pivot Shift'
                      ].map((reason, i) => (
                        <div key={i} className="flex gap-3 text-on-surface">
                          <CheckCircle2 className="h-5 w-5 text-secondary flex-shrink-0" />
                          <span className="font-body-md">{reason}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <h3 className="font-label-caps text-on-surface-variant/60">Дифференциальный диагноз</h3>
                    <div className="space-y-2">
                      {[
                        { name: 'Частичный разрыв ПКС', prob: 1.2 },
                        { name: 'Растяжение МКС II степени', prob: 0.4 }
                      ].map((diff, i) => (
                        <div key={i} className="flex items-center justify-between rounded-xl bg-white p-3 border border-surface-container-high">
                          <span className="font-body-md font-bold">{diff.name}</span>
                          <span className="font-data-mono text-on-surface-variant/60">{diff.prob}% вероятность</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-8 border-t border-secondary/10 pt-6 flex items-center gap-4">
                  <AlertCircle className="h-6 w-6 text-error" />
                  <div>
                    <h4 className="font-body-md font-bold text-error">Критические замечания</h4>
                    <p className="text-[13px] text-error/80">Следите за сосудистыми нарушениями. Срочный осмотр при блокировке сустава.</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <button onClick={() => setStep('intake')} className="flex items-center gap-2 text-on-surface-variant font-body-md font-bold hover:text-on-surface">
                  <RotateCcw className="h-4 w-4" /> Сбросить анализ
                </button>
                <div className="flex gap-3">
                  <button className="rounded-xl border border-surface-container-high bg-white px-6 py-3 font-body-md font-bold text-on-surface hover:bg-surface-container-low">Скачать отчет</button>
                  <button 
                    onClick={() => navigate('/protocol')}
                    className="flex items-center gap-2 rounded-xl bg-secondary px-8 py-4 font-body-md font-bold text-white shadow-xl shadow-secondary/30 hover:brightness-110 transform transition active:scale-95"
                  >
                    Создать протокол лечения <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
