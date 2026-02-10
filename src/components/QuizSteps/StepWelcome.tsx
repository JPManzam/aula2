import React from 'react';
import { useUserStore } from '../../store/useUserStore';
import { UserCircle } from 'lucide-react';

interface StepProps {
    onNext: () => void;
}

export const StepWelcome: React.FC<StepProps> = ({ onNext }) => {
    const { profile, setName } = useUserStore();

    return (
        <div className="flex flex-col items-center gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-indigo-100 p-4 rounded-full text-indigo-600">
                <UserCircle size={64} />
            </div>

            <div className="text-center space-y-2">
                <h2 className="text-3xl font-bold text-slate-800">Boas-vindas!</h2>
                <p className="text-slate-500">Para calibrarmos seu plano, primeiro nos diga: qual o seu nome?</p>
            </div>

            <div className="w-full max-w-sm">
                <input
                    type="text"
                    value={profile.name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Seu nome ou apelido"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all text-center text-lg"
                />
            </div>

            <button
                onClick={onNext}
                disabled={!profile.name.trim()}
                className="w-full max-w-sm bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-4 rounded-xl transition-all shadow-lg active:scale-95"
            >
                Continuar
            </button>
        </div>
    );
};
