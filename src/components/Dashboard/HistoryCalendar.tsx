import React from 'react';
import { useUserStore } from '../../store/useUserStore';

export const HistoryCalendar: React.FC = () => {
    const { profile } = useUserStore();

    // Mock de dados para visualização inicial (caso o histórico esteja vazio)
    const mockHistory = [
        { date: '2026-02-01', completionRate: 100 },
        { date: '2026-02-02', completionRate: 80 },
        { date: '2026-02-03', completionRate: 40 },
        { date: '2026-02-04', completionRate: 0 },
        { date: '2026-02-05', completionRate: 90 },
        { date: '2026-02-06', completionRate: 100 },
        { date: '2026-02-07', completionRate: 20 },
        { date: '2026-02-08', completionRate: 75 },
        { date: '2026-02-09', completionRate: 0 },
    ];

    const historyToDisplay = profile.history.length > 0 ? profile.history : mockHistory;

    const getColor = (rate: number) => {
        if (rate === 0) return 'bg-slate-100';
        if (rate < 30) return 'bg-emerald-200';
        if (rate < 60) return 'bg-emerald-400';
        if (rate < 90) return 'bg-emerald-600';
        return 'bg-emerald-700';
    };

    return (
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h3 className="font-bold text-slate-800 text-lg">Consistência</h3>
                    <p className="text-xs text-slate-400 font-medium uppercase tracking-tighter">Últimos 15 dias</p>
                </div>
                <div className="flex gap-1">
                    {[0, 30, 60, 90].map(r => (
                        <div key={r} className={`w-3 h-3 rounded-sm ${getColor(r)}`} />
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-7 gap-2">
                {/* Renderiza 21 espaços (3 semanas) */}
                {Array.from({ length: 21 }).map((_, i) => {
                    const dayData = historyToDisplay[i];
                    return (
                        <div
                            key={i}
                            className={`aspect-square rounded-lg transition-all hover:scale-110 cursor-help relative group ${dayData ? getColor(dayData.completionRate) : 'bg-slate-50'
                                }`}
                        >
                            {dayData && (
                                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block z-20">
                                    <div className="bg-slate-900 text-white text-[10px] font-bold py-1 px-2 rounded whitespace-nowrap">
                                        {dayData.completionRate}% Concluído
                                    </div>
                                    <div className="w-2 h-2 bg-slate-900 rotate-45 mx-auto -mt-1" />
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>

            <div className="mt-6 p-4 bg-indigo-50 rounded-2xl border border-indigo-100">
                <p className="text-xs text-indigo-700 leading-snug">
                    <strong>Análise do Mentor:</strong> Sua constância está em 64%. Mantenha o ritmo por mais 6 dias para a primeira recalibragem inteligente.
                </p>
            </div>
        </div>
    );
};
