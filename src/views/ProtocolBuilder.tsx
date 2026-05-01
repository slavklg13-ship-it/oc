import { useState } from 'react';
import { 
  Plus, 
  ArrowLeft, 
  ChevronRight, 
  Stethoscope,
  Activity,
  FileText,
  CheckCircle2,
  Calendar,
  Layers,
  Zap,
  ShieldCheck,
  TrendingUp,
  Info
} from 'lucide-react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { cn } from '../lib/utils';
import { Treatment } from '../types';

const treatments: Treatment[] = [
  { id: '1', category: 'Консервативное', name: 'Интенсивная ЛФК', description: 'Фокус на укреплении квадрицепса и проприоцепции (12 недель)', selected: false },
  { id: '2', category: 'Консервативное', name: 'Ортезирование', description: 'Функциональный ортез ПКС для высоких нагрузок', selected: false },
  { id: '3', category: 'Инъекции', name: 'PRP-терапия', description: 'PRP для стимуляции микросреды заживления', selected: false },
  { id: '4', category: 'Хирургия', name: 'Реконструкция ПКС (сухожилие четырехглавой мышцы)', description: 'Артроскопическая реконструкция с использованием автотрансплантата', selected: false },
  { id: '5', category: 'Хирургия', name: 'Пластика мениска', description: 'Сопутствующее восстановление заднего рога медиального мениска', selected: false },
];

export function ProtocolBuilder() {
  const navigate = useNavigate();
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const toggleTreatment = (id: string) => {
    setSelectedIds(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="mb-8 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate(-1)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-surface-container-high bg-white hover:bg-surface-container-low transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div>
            <h1 className="font-h1">Конструктор протокола лечения</h1>
            <p className="font-body-lg text-on-surface-variant">Настройка плана восстановления пациента</p>
          </div>
        </div>

        <div className="flex gap-3">
          <button className="rounded-xl border border-surface-container-high bg-white px-5 py-2.5 font-body-md font-semibold hover:bg-surface-container-low">
            Шаблоны
          </button>
          <button className="rounded-xl bg-secondary px-6 py-2.5 font-body-md font-bold text-white shadow-lg shadow-secondary/20 hover:brightness-110">
            Опубликовать
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Left: Options */}
        <div className="lg:col-span-1 space-y-6">
          <div className="rounded-3xl border border-surface-container-high bg-white p-6 shadow-sm">
            <h2 className="font-h3 mb-6">Доступные вмешательства</h2>
            
            <div className="space-y-6">
              {['Консервативное', 'Инъекции', 'Хирургия'].map(cat => (
                <div key={cat} className="space-y-3">
                  <h3 className="font-label-caps text-on-surface-variant/40">{cat}</h3>
                  <div className="space-y-2">
                    {treatments.filter(t => t.category === cat).map(t => (
                      <button
                        key={t.id}
                        onClick={() => toggleTreatment(t.id)}
                        className={cn(
                          "w-full flex items-start gap-3 rounded-2xl border p-4 text-left transition-all",
                          selectedIds.includes(t.id) 
                            ? "border-secondary bg-secondary/5 ring-1 ring-secondary/20" 
                            : "border-surface-container-low hover:border-surface-container-high bg-surface-container-low/20"
                        )}
                      >
                        <div className={cn(
                          "mt-1 h-4 w-4 rounded border-2 transition-all flex items-center justify-center",
                          selectedIds.includes(t.id) ? "border-secondary bg-secondary" : "border-surface-container-high"
                        )}>
                          {selectedIds.includes(t.id) && <CheckCircle2 className="h-3 w-3 text-white" />}
                        </div>
                        <div className="flex-1">
                          <span className={cn("font-body-md font-bold block", selectedIds.includes(t.id) ? "text-secondary" : "text-on-surface")}>
                            {t.name}
                          </span>
                          <p className="text-[12px] text-on-surface-variant/70 leading-relaxed">{t.description}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Projection & Timeline */}
        <div className="lg:col-span-2 space-y-8">
          <div className="rounded-3xl bg-primary-container p-8 text-white shadow-lg relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <TrendingUp className="h-40 w-40" />
            </div>
            
            <div className="relative z-10">
              <div className="mb-6 flex items-center gap-3">
                <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-white/10 border border-white/20">
                  <Zap className="h-5 w-5 text-tertiary-fixed-dim" />
                </div>
                <div>
                  <h2 className="font-h2">Прогноз восстановления</h2>
                  <p className="text-white/60 text-sm">AI-моделирование на основе выбранных мер</p>
                </div>
              </div>

              <div className="mb-10 grid grid-cols-2 gap-8 md:grid-cols-4">
                {[
                  { label: 'Возврат в спорт', value: '0', unit: 'Мес', icon: Calendar },
                  { label: 'Вер-ть успеха', value: '0', unit: '%', icon: ShieldCheck },
                  { label: 'Риск рецидива', value: '0', unit: '%', icon: Info },
                  { label: 'Нагрузка', value: '-', unit: '', icon: Layers },
                ].map((stat, i) => (
                  <div key={i} className="space-y-1">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-white/40">{stat.label}</span>
                    <div className="flex items-baseline gap-1">
                      <span className="text-3xl font-bold">{stat.value}</span>
                      <span className="text-sm text-white/60">{stat.unit}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Recovery Curve Visualization (Stylized) */}
              <div className="space-y-4">
                <div className="flex justify-between text-[11px] font-bold uppercase tracking-widest text-white/40">
                  <span>До операции</span>
                  <span>4 Недели</span>
                  <span>3 Месяца</span>
                  <span>6 Месяцев</span>
                  <span>Возврат в спорт</span>
                </div>
                <div className="relative h-24 w-full">
                  <svg className="h-full w-full overflow-visible" preserveAspectRatio="none">
                    <path 
                      d="M0,80 Q25,75 50,40 T100,10" 
                      fill="none" 
                      stroke="rgba(78, 222, 163, 0.4)" 
                      strokeWidth="8" 
                      strokeLinecap="round" 
                      className="w-full"
                    />
                    <path 
                      id="progress-path"
                      d="M0,80 Q25,75 50,40 T100,10" 
                      fill="none" 
                      stroke="#4edea3" 
                      strokeWidth="4" 
                      strokeLinecap="round" 
                      pathLength="100"
                      strokeDasharray="100 100"
                      className="w-full transition-all duration-1000"
                    />
                  </svg>
                  <div className="absolute bottom-0 left-0 h-full w-full flex items-end justify-between px-1 pointer-events-none">
                    {[0, 25, 50, 75, 100].map(dot => (
                      <div key={dot} className="h-2 w-2 rounded-full bg-white/20" />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-surface-container-high bg-white p-8 shadow-sm">
            <h2 className="font-h3 mb-6">Рекомендуемые действия (Фаза 1)</h2>
            <div className="space-y-6">
              {[
                { title: 'Преабилитация', time: '1-3 Недели', task: 'Фокус на контроле отека и нейромышечном контроле.' },
                { title: 'Выбор трансплантата', time: 'Немедленно', task: 'Консультация пациента по типам аутотрансплантатов.' },
                { title: 'График ЛФК', time: 'В процессе', task: 'Предварительная запись на 3 занятия в неделю.' }
              ].map((item, i) => (
                <div key={i} className="flex gap-4 p-4 rounded-2xl bg-surface-container-low/30 hover:bg-surface-container-low transition-colors group cursor-pointer">
                  <div className="h-10 w-10 flex flex-shrink-0 items-center justify-center rounded-xl bg-white shadow-sm border border-surface-container-high text-secondary">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="font-body-md font-bold">{item.title}</h4>
                      <span className="font-data-mono text-[10px] bg-secondary/10 text-secondary px-2 py-0.5 rounded-full uppercase">{item.time}</span>
                    </div>
                    <p className="font-body-md text-on-surface-variant/70">{item.task}</p>
                  </div>
                  <ChevronRight className="h-5 w-5 self-center text-on-surface-variant/20 group-hover:text-secondary" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
