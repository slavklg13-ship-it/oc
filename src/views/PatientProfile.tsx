import { 
  ArrowLeft, 
  MapPin, 
  Stethoscope, 
  History, 
  Activity, 
  FileText,
  Image as ImageIcon,
  MoreVertical,
  Plus,
  AlertCircle
} from 'lucide-react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';

export function PatientProfile() {
  const navigate = useNavigate();

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <motion.div 
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        className="mb-8 flex items-center gap-4"
      >
        <button 
          onClick={() => navigate(-1)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-surface-container-high bg-white hover:bg-surface-container-low transition-colors"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div>
          <div className="flex items-center gap-3">
            <h1 className="font-h1">-</h1>
            <span className="rounded-full bg-secondary/10 px-3 py-1 text-secondary font-status-badge">Новый пациент</span>
          </div>
          <p className="font-body-lg text-on-surface-variant">ID Пациента: - • - • -</p>
        </div>
        <div className="ml-auto flex gap-3">
          <button className="rounded-xl border border-surface-container-high bg-white px-5 py-2.5 font-body-md font-semibold hover:bg-surface-container-low">
            Редактировать
          </button>
          <button 
            onClick={() => navigate('/diagnostic')}
            className="rounded-xl bg-secondary px-6 py-2.5 font-body-md font-bold text-white shadow-lg shadow-secondary/20 hover:brightness-110"
          >
            Начать диагностику
          </button>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Left Column: Vitals and Quick Info */}
        <div className="space-y-6">
          <div className="rounded-2xl border border-surface-container-high bg-white p-6 shadow-sm">
            <h3 className="font-label-caps text-on-surface-variant/60 mb-4">Обзор пациента</h3>
            <div className="space-y-4">
              {[
                { label: 'Основная жалоба', value: '-', icon: AlertCircle },
                { label: 'Уровень боли', value: '-/10', icon: Activity, color: 'text-error' },
                { label: 'Длительность', value: '-', icon: History },
                { label: 'Уровень активности', value: '-', icon: Activity },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <item.icon className={`h-5 w-5 mt-0.5 ${item.color || 'text-secondary'}`} />
                  <div>
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-on-surface-variant/50">{item.label}</span>
                    <p className="font-body-md font-semibold">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-surface-container-high bg-white p-6 shadow-sm">
            <h3 className="font-label-caps text-on-surface-variant/60 mb-4">Диагностические снимки</h3>
            <div className="grid grid-cols-2 gap-3">
              {[].map((img, i) => (
                <div key={i} className="group relative aspect-square rounded-xl bg-surface-container-low border border-surface-container-high flex flex-col items-center justify-center cursor-pointer hover:border-secondary transition-all overflow-hidden">
                  <ImageIcon className="h-8 w-8 text-on-surface-variant/30 mb-2 group-hover:text-secondary group-hover:scale-110 transition-transform" />
                  <span className="text-[10px] font-bold text-on-surface-variant text-center px-2">{img.name}</span>
                  <div className="absolute inset-x-0 bottom-0 bg-secondary/90 py-1 text-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-[10px] text-white font-bold">VIEW</span>
                  </div>
                </div>
              ))}
              <div className="aspect-square rounded-xl border-2 border-dashed border-surface-container-high flex items-center justify-center hover:bg-surface-container-low cursor-pointer">
                <Plus className="h-6 w-6 text-on-surface-variant/40" />
              </div>
            </div>
          </div>
        </div>

        {/* Center/Right Column: Timeline and Detailed Intake */}
        <div className="lg:col-span-2 space-y-6">
          <div className="rounded-2xl border border-surface-container-high bg-white p-6 shadow-sm">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="font-h3">История болезни</h2>
              <div className="flex gap-2">
                <button className="rounded-lg bg-surface-container px-3 py-1 text-[11px] font-bold uppercase tracking-wider">Линия времени</button>
                <button className="rounded-lg px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-on-surface-variant/50">События</button>
              </div>
            </div>

            <div className="space-y-8 relative before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-0.5 before:bg-surface-container-high">
              {[].map((event, i) => (
                <div key={i} className="relative pl-8">
                  <div className={`absolute left-0 top-1.5 h-6 w-6 rounded-full border-4 border-white shadow-sm ring-1 ring-surface-container-high transition-colors ${event.status === 'current' ? 'bg-secondary' : 'bg-surface-container-highest'}`} />
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-data-mono text-[11px] text-on-surface-variant/50">{event.date}</span>
                    <button className="text-on-surface-variant/30 hover:text-on-surface"><MoreVertical className="h-4 w-4" /></button>
                  </div>
                  <h4 className="font-body-md font-bold text-on-surface">{event.title}</h4>
                  <p className="font-body-md text-on-surface-variant/70 mt-1">{event.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-primary-container p-8 text-white shadow-lg relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 flex flex-col items-end opacity-20">
              <Stethoscope className="h-24 w-24" />
            </div>
            
            <div className="relative z-10 w-2/3">
              <h2 className="font-h2 mb-4">Рекомендуемый следующий шаг</h2>
              <p className="text-white/80 font-body-lg mb-8 leading-relaxed">
                На основе клинических данных рекомендуется воспользоваться **Конструктором протокола лечения** для оценки вариантов вмешательства и сроков восстановления.
              </p>
              <div className="flex gap-4">
                <button 
                  onClick={() => navigate('/protocol')}
                  className="rounded-xl bg-white px-6 py-3 font-body-md font-bold text-primary-container shadow-sm hover:bg-surface-container-low transition-colors"
                >
                  Открыть конструктор протокола
                </button>
                <button className="rounded-xl bg-white/10 px-6 py-3 font-body-md font-bold text-white border border-white/20 hover:bg-white/20 transition-colors">
                  Ручной обзор
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
