import { 
  Plus, 
  Search, 
  ChevronRight, 
  Clock, 
  CheckCircle2, 
  AlertCircle,
  TrendingUp,
  Filter,
  User,
  Calendar
} from 'lucide-react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { cn } from '../lib/utils';

const patients: any[] = [];

export function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="p-8">
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 flex items-center justify-between"
      >
        <div>
          <h1 className="font-h1 text-on-surface">Клиническая панель</h1>
          <p className="font-body-lg text-on-surface-variant mt-1">
            Статус системы: Оптимальный | Ожидающих задач нет
          </p>
        </div>
        
        <div className="flex gap-3">
          <button className="flex items-center gap-2 rounded-xl border border-surface-container-high bg-white px-4 py-2 font-body-md font-semibold hover:bg-surface-container-low">
            <Filter className="h-4 w-4" />
            Фильтр
          </button>
          <button className="flex items-center gap-2 rounded-xl bg-secondary px-6 py-2 font-body-md font-bold text-white shadow-lg shadow-secondary/20 hover:brightness-110">
            <Plus className="h-4 w-4" />
            Новый пациент
          </button>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Ожидают диагноз', value: '0', icon: Clock, color: 'text-secondary' },
          { label: 'Активные протоколы', value: '0', icon: TrendingUp, color: 'text-tertiary-fixed-dim' },
          { label: 'Завершено сегодня', value: '0', icon: CheckCircle2, color: 'text-green-500' },
          { label: 'Критический пересмотр', value: '0', icon: AlertCircle, color: 'text-error' },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="rounded-2xl border border-surface-container-high bg-white p-5 shadow-sm"
          >
            <div className="mb-3 flex items-center justify-between">
              <div className={cn("p-2 rounded-lg bg-surface-container", stat.color)}>
                <stat.icon className="h-5 w-5" />
              </div>
              <span className="font-data-mono text-gray-400 font-bold">0%</span>
            </div>
            <p className="font-label-caps text-on-surface-variant/60">{stat.label}</p>
            <h3 className="font-h2 mt-1">{stat.value}</h3>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Recent Patients */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between px-2">
            <h2 className="font-h3">Очередь пациентов</h2>
            <button 
              onClick={() => navigate('/patients')}
              className="text-secondary font-body-md font-semibold flex items-center gap-1 hover:underline"
            >
              Смотреть всех <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          <div className="rounded-2xl border border-surface-container-high bg-white overflow-hidden shadow-sm flex flex-col items-center justify-center py-20">
            <User className="h-12 w-12 text-on-surface-variant/20 mb-4" />
            <p className="font-body-lg text-on-surface-variant/60">Нет активных пациентов в очереди</p>
          </div>
        </div>

        {/* Sidebar Info */}
        <div className="space-y-6">
          <h2 className="font-h3 px-2">Диагностика</h2>
          <div className="rounded-2xl border border-secondary/20 bg-secondary/5 p-6 shadow-sm border-dashed">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-white shadow-sm">
              <Plus className="h-6 w-6 text-secondary" />
            </div>
            <h3 className="font-h3 mb-2">Новое AI обследование</h3>
            <p className="font-body-md text-on-surface-variant/80 mb-6">
              Запустите сессию диагностики. AI поможет с анализом симптомов и подбором протоколов лечения.
            </p>
            <button 
              onClick={() => navigate('/diagnostic')}
              className="w-full rounded-xl bg-white border border-secondary/20 py-3 font-body-md font-bold text-secondary hover:bg-secondary hover:text-white transition-all shadow-sm"
            >
              Запустить движок
            </button>
          </div>

          <div className="rounded-2xl border border-surface-container-high bg-white p-6 shadow-sm">
            <h3 className="font-label-caps text-on-surface-variant/60 mb-4">Ближайшие приемы</h3>
            <div className="flex flex-col items-center py-6 text-center">
              <Calendar className="h-8 w-8 text-on-surface-variant/20 mb-2" />
              <p className="text-[12px] text-on-surface-variant/60 font-bold uppercase">Расписание пусто</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
