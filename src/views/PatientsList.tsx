import { 
  Plus, 
  Search, 
  Filter, 
  ChevronRight, 
  MoreHorizontal,
  Download,
  Activity,
  Calendar,
  User,
  Users
} from 'lucide-react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { cn } from '../lib/utils';
import { Patient } from '../types';

const mockPatients: Patient[] = [];

export function PatientsList() {
  const navigate = useNavigate();

  const getStatusColor = (status: Patient['status']) => {
    switch (status) {
      case 'В процессе': return 'bg-secondary/10 text-secondary';
      case 'Стабилен': return 'bg-tertiary-fixed-dim/10 text-tertiary-fixed-dim';
      case 'Критический': return 'bg-error/10 text-error';
      case 'Запланировано': return 'bg-surface-container-highest text-on-surface-variant';
      default: return 'bg-surface-container text-on-surface-variant';
    }
  };

  return (
    <div className="p-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="font-h1">Реестр пациентов</h1>
          <p className="font-body-lg text-on-surface-variant mt-1">
            Управление активными ортопедическими случаями
          </p>
        </div>
        
        <div className="flex gap-3">
          <button className="flex items-center gap-2 rounded-xl border border-surface-container-high bg-white px-4 py-2.5 font-body-md font-semibold hover:bg-surface-container-low transition-colors">
            <Download className="h-4 w-4" />
            Экспорт
          </button>
          <button className="flex items-center gap-2 rounded-xl bg-secondary px-6 py-2.5 font-body-md font-bold text-white shadow-lg shadow-secondary/20 hover:brightness-110 transition-all">
            <Plus className="h-4 w-4" />
            Добавить пациента
          </button>
        </div>
      </div>

      <div className="mb-6 flex items-center gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-on-surface-variant/40" />
          <input 
            type="text" 
            placeholder="Поиск по имени, ID или заболеванию..." 
            className="w-full rounded-xl border border-surface-container-high bg-white py-3 pl-10 pr-4 font-body-md outline-none focus:border-secondary focus:ring-1 focus:ring-secondary/20 transition-all"
          />
        </div>
        <button className="flex items-center gap-2 rounded-xl border border-surface-container-high bg-white px-4 py-3 font-body-md font-semibold hover:bg-surface-container-low transition-colors">
          <Filter className="h-4 w-4" />
          Фильтры
        </button>
      </div>

      <div className="rounded-2xl border border-surface-container-high bg-white shadow-sm overflow-hidden">
        {mockPatients.length > 0 ? (
          <table className="w-full text-left">
            <thead className="bg-surface-container-low/50 border-b border-surface-container-high">
              <tr>
                <th className="px-6 py-4 font-label-caps text-on-surface-variant/60">ФИО</th>
                <th className="px-6 py-4 font-label-caps text-on-surface-variant/60">Диагноз</th>
                <th className="px-6 py-4 font-label-caps text-on-surface-variant/60">Статус</th>
                <th className="px-6 py-4 font-label-caps text-on-surface-variant/60">Последний визит</th>
                <th className="px-6 py-4 font-label-caps text-on-surface-variant/60">Данные</th>
                <th className="px-6 py-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-container-high">
              {mockPatients.map((p, i) => (
                <motion.tr 
                  key={p.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => navigate(`/patients/${p.id}`)}
                  className="group hover:bg-surface-container-low/30 cursor-pointer transition-colors"
                >
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-xl bg-surface-container-high flex items-center justify-center font-bold text-secondary group-hover:bg-secondary group-hover:text-white transition-colors uppercase">
                        {p.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <h4 className="font-body-md font-bold text-on-surface">{p.name}</h4>
                        <span className="font-data-mono text-[11px] text-on-surface-variant/60">#OCA-{p.id}</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-2">
                      <Activity className="h-4 w-4 text-on-surface-variant/40" />
                      <span className="font-body-md text-on-surface-variant">{p.condition}</span>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <span className={cn("inline-flex items-center rounded-full px-2.5 py-1 font-status-badge", getStatusColor(p.status))}>
                      {p.status}
                    </span>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-2 font-data-mono text-[12px] text-on-surface-variant">
                      <Calendar className="h-4 w-4" />
                      {p.lastVisit}
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-2 font-data-mono text-[12px] text-on-surface-variant">
                      <User className="h-4 w-4" />
                      {p.age}л. • {p.gender === 'Женский' ? 'Жен' : (p.gender === 'Мужской' ? 'Муж' : 'Др')}
                    </div>
                  </td>
                  <td className="px-6 py-5 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button className="p-2 rounded-lg text-on-surface-variant/30 hover:text-secondary hover:bg-secondary/10 transition-all opacity-0 group-hover:opacity-100">
                        <ChevronRight className="h-5 w-5" />
                      </button>
                      <button className="p-2 rounded-lg text-on-surface-variant/30 hover:text-on-surface hover:bg-surface-container transition-all">
                        <MoreHorizontal className="h-5 w-5" />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="flex flex-col items-center justify-center py-40">
            <Users className="h-16 w-16 text-on-surface-variant/10 mb-4" />
            <p className="font-body-lg text-on-surface-variant/40">Список пациентов пуст</p>
            <button className="mt-6 font-bold text-secondary hover:underline">
              Зарегистрировать первого пациента
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
