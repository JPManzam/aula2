import React from 'react';
import { useUserStore } from '../../store/useUserStore';
import { Car, Bus, Plus, Minus, Info } from 'lucide-react';

interface StepProps {
    onNext: () => void;
}

export const StepDeadTimes: React.FC<StepProps> = ({ onNext }) => {
    const { profile, setDeadTimes, completeCalibration } = useUserStore();

    const handleAdjust = (field: 'commuteToWork' | 'commuteToHome', amount: number) => {
        const currentValue = profile.deadTimes[field];
        const newValue = Math.max(0, currentValue + amount);
        setDeadTimes({ [field]: newValue });
    };

    const handleFinish = () => {
        completeCalibration();
        // onNext não é estritamente necessário aqui pois o App.tsx já vai trocar de tela
        // ao detectar isCalibrated = true, mas chamamos por consistência.
        onNext();
    };

    return (
        <div className="flex flex-col items-center gap-8 animate-in fade-in slide-in-from-right-4 duration-500 w-full max-w-lg mx-auto">
            <div className="text-center space-y-2">
                <h2 className="text-3xl font-bold text-slate-800">Tempos Mortos</h2>
                <p className="text-slate-500">Quanto tempo você gasta se deslocando por dia?</p>
            </div>

            <div className="w-full space-y-6">
                {/* Ir para o Trabalho/Estudo */}
                <div className="bg-white border border-slate-100 p-6 rounded-3xl shadow-sm space-y-4">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
                            <Car size={20} />
                        </div>
                        <span className="font-bold text-slate-700">Ida ao Trabalho / Estudos</span>
                    </div>

                    <div className="flex items-center justify-between bg-slate-50 p-2 rounded-2xl">
                        <button
                            onClick={() => handleAdjust('commuteToWork', -5)}
                            className="w-12 h-12 flex items-center justify-center bg-white rounded-xl shadow-sm hover:text-red-500 transition-colors"
                        >
                            <Minus size={20} />
                        </button>
                        <div className="text-center">
                            <span className="text-3xl font-black text-slate-800">{profile.deadTimes.commuteToWork}</span>
                            <span className="text-xs font-bold text-slate-400 block uppercase">Minutos</span>
                        </div>
                        <button
                            onClick={() => handleAdjust('commuteToWork', 5)}
                            className="w-12 h-12 flex items-center justify-center bg-white rounded-xl shadow-sm hover:text-emerald-500 transition-colors"
                        >
                            <Plus size={20} />
                        </button>
                    </div>
                </div>

                {/* Volta para Casa */}
                <div className="bg-white border border-slate-100 p-6 rounded-3xl shadow-sm space-y-4">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-indigo-100 text-indigo-600 rounded-lg">
                            <Bus size={20} />
                        </div>
                        <span className="font-bold text-slate-700">Volta para Casa</span>
                    </div>

                    <div className="flex items-center justify-between bg-slate-50 p-2 rounded-2xl">
                        <button
                            onClick={() => handleAdjust('commuteToHome', -5)}
                            className="w-12 h-12 flex items-center justify-center bg-white rounded-xl shadow-sm hover:text-red-500 transition-colors"
                        >
                            <Minus size={20} />
                        </button>
                        <div className="text-center">
                            <span className="text-3xl font-black text-slate-800">{profile.deadTimes.commuteToHome}</span>
                            <span className="text-xs font-bold text-slate-400 block uppercase">Minutos</span>
                        </div>
                        <button
                            onClick={() => handleAdjust('commuteToHome', 5)}
                            className="w-12 h-12 flex items-center justify-center bg-white rounded-xl shadow-sm hover:text-emerald-500 transition-colors"
                        >
                            <Plus size={20} />
                        </button>
                    </div>
                </div>
            </div>

            <div className="bg-amber-50 border border-amber-100 p-4 rounded-2xl flex gap-3 text-amber-700 text-sm">
                <Info className="flex-shrink-0" size={20} />
                <p>
                    <strong>Dica:</strong> No seu plano personalizado, usaremos esse tempo para sugerir atividades como Podcasts e Leituras rápidas.
                </p>
            </div>

            <button
                onClick={handleFinish}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-4 rounded-xl transition-all shadow-lg active:scale-95"
            >
                Finalizar Calibragem
            </button>
        </div>
    );
};
