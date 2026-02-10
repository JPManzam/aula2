import React from 'react';
import { useUserStore } from '../store/useUserStore';
import { Zap, ShieldCheck, Clock, BookOpen, Headphones, Layout } from 'lucide-react';
import { TitleBar } from './TitleBar';
import { StudyPlanType } from '../types/user';
import { generateSchedule } from '../utils/scheduleGenerator';

export const PlanSelection: React.FC = () => {
    const { profile, setPlan, setTasks } = useUserStore();

    const handleSelectPlan = (plan: StudyPlanType) => {
        setPlan(plan);
        // Gerar as tasks baseadas no plano escolhido
        if (plan) {
            const tasks = generateSchedule({ ...profile, selectedPlan: plan });
            setTasks(tasks);
        }
    };

    return (
        <>
            <TitleBar />
            <div className="min-h-[calc(100vh-2.5rem)] bg-slate-50 p-8 flex flex-col items-center animate-in fade-in duration-700">
                <div className="max-w-5xl w-full space-y-8 text-center">
                    <div className="space-y-2">
                        <h1 className="text-4xl font-black text-slate-800 tracking-tight">
                            Olá, <span className="text-indigo-600">{profile.name}</span>!
                        </h1>
                        <p className="text-slate-500 text-lg max-w-2xl mx-auto">
                            Com base na sua rotina de <span className="font-bold">{profile.profileType === 'professional' ? 'Profissional' : profile.profileType === 'student' ? 'Estudante' : 'Evolução'}</span>,
                            identificamos os melhores caminhos para você. Escolha seu ritmo:
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
                        {/* PLANO A - 40H */}
                        <div className="bg-white border-2 border-slate-100 rounded-3xl p-8 flex flex-col gap-6 shadow-sm hover:border-indigo-500 transition-all hover:shadow-xl group relative overflow-hidden">
                            <div className="absolute top-0 right-0 bg-indigo-600 text-white px-4 py-1 rounded-bl-2xl font-bold text-xs uppercase tracking-widest">
                                Imersão Total
                            </div>

                            <div className="flex flex-col items-center gap-4">
                                <div className="bg-indigo-100 text-indigo-600 p-4 rounded-2xl group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                                    <Zap size={40} />
                                </div>
                                <div>
                                    <h2 className="text-3xl font-black text-slate-800">Plano Foguete</h2>
                                    <p className="text-slate-400 font-bold">40 HORAS / SEMANA</p>
                                </div>
                            </div>

                            <div className="space-y-4 text-left border-y border-slate-50 py-6 mt-4">
                                <div className="flex items-start gap-3">
                                    <Clock className="text-indigo-500 mt-1 flex-shrink-0" size={18} />
                                    <p className="text-slate-600 text-sm">Aproveita 100% dos seus <strong>tempos mortos</strong> no trânsito e almoço.</p>
                                </div>
                                <div className="flex items-start gap-3">
                                    <Layout className="text-indigo-500 mt-1 flex-shrink-0" size={18} />
                                    <p className="text-slate-600 text-sm">Ciclos intensos de <strong>90 minutos</strong> focados em prática profunda.</p>
                                </div>
                                <div className="flex items-start gap-3">
                                    <ShieldCheck className="text-indigo-500 mt-1 flex-shrink-0" size={18} />
                                    <p className="text-slate-600 text-sm">Ideal para aceleração máxima de carreira e projetos ambiciosos.</p>
                                </div>
                            </div>

                            <button
                                onClick={() => handleSelectPlan('A')}
                                className="w-full bg-slate-900 hover:bg-indigo-600 text-white font-bold py-4 rounded-2xl transition-all shadow-lg active:scale-95 text-lg"
                            >
                                Escolher Plano A
                            </button>
                        </div>

                        {/* PLANO B - 25H */}
                        <div className="bg-white border-2 border-slate-100 rounded-3xl p-8 flex flex-col gap-6 shadow-sm hover:border-emerald-500 transition-all hover:shadow-xl group relative overflow-hidden">
                            <div className="absolute top-0 right-0 bg-emerald-500 text-white px-4 py-1 rounded-bl-2xl font-bold text-xs uppercase tracking-widest">
                                Equilibrado
                            </div>

                            <div className="flex flex-col items-center gap-4">
                                <div className="bg-emerald-100 text-emerald-600 p-4 rounded-2xl group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                                    <ShieldCheck size={40} />
                                </div>
                                <div>
                                    <h2 className="text-3xl font-black text-slate-800">Plano Constância</h2>
                                    <p className="text-slate-400 font-bold">25 HORAS / SEMANA</p>
                                </div>
                            </div>

                            <div className="space-y-4 text-left border-y border-slate-50 py-6 mt-4">
                                <div className="flex items-start gap-3">
                                    <Clock className="text-emerald-500 mt-1 flex-shrink-0" size={18} />
                                    <p className="text-slate-600 text-sm">Foca nos tempos mortos maiores. Mais leve e sustentável.</p>
                                </div>
                                <div className="flex items-start gap-3">
                                    <BookOpen className="text-emerald-500 mt-1 flex-shrink-0" size={18} />
                                    <p className="text-slate-600 text-sm">Blocos de estudo curtos para evitar o <strong>overstudying</strong>.</p>
                                </div>
                                <div className="flex items-start gap-3">
                                    <Headphones className="text-emerald-500 mt-1 flex-shrink-0" size={18} />
                                    <p className="text-slate-600 text-sm">Perfeito para quem está descobrindo seu ritmo biológico.</p>
                                </div>
                            </div>

                            <button
                                onClick={() => handleSelectPlan('B')}
                                className="w-full bg-slate-900 hover:bg-emerald-500 text-white font-bold py-4 rounded-2xl transition-all shadow-lg active:scale-95 text-lg"
                            >
                                Escolher Plano B
                            </button>
                        </div>
                    </div>

                    <p className="text-slate-400 text-sm italic">
                        * Você poderá mudar de plano ou realizar uma nova calibração a qualquer momento nas configurações.
                    </p>
                </div>
            </div>
        </>
    );
};
