import React from 'react';
import { useUserStore } from '../../store/useUserStore';
import { GraduationCap, Briefcase, RefreshCcw } from 'lucide-react';
import { UserProfileType } from '../../types/user';

interface StepProps {
    onNext: () => void;
}

export const StepProfile: React.FC<StepProps> = ({ onNext }) => {
    const { profile, setProfileType } = useUserStore();

    const profiles: { id: UserProfileType; label: string; icon: React.ReactNode; description: string }[] = [
        {
            id: 'student',
            label: 'Estudante',
            icon: <GraduationCap size={32} />,
            description: 'Focado em faculdade, cursos ou concursos.'
        },
        {
            id: 'professional',
            label: 'Profissional',
            icon: <Briefcase size={32} />,
            description: 'Conciliando trabalho e aperfeiçoamento.'
        },
        {
            id: 'other',
            label: 'Transição',
            icon: <RefreshCcw size={32} />,
            description: 'Mudando de área e buscando novos horizontes.'
        }
    ];

    const handleSelect = (type: UserProfileType) => {
        setProfileType(type);
        onNext();
    };

    return (
        <div className="flex flex-col items-center gap-8 animate-in fade-in slide-in-from-right-4 duration-500">
            <div className="text-center space-y-2">
                <h2 className="text-3xl font-bold text-slate-800">Qual o seu perfil?</h2>
                <p className="text-slate-500 text-lg">Isso nos ajuda a sugerir a melhor carga horária.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
                {profiles.map((p) => (
                    <button
                        key={p.id}
                        onClick={() => handleSelect(p.id)}
                        className={`flex flex-col items-center gap-4 p-6 rounded-2xl border-2 transition-all text-center group ${profile.profileType === p.id
                                ? 'border-indigo-600 bg-indigo-50 shadow-md'
                                : 'border-slate-100 hover:border-indigo-200 hover:bg-slate-50'
                            }`}
                    >
                        <div className={`p-4 rounded-xl transition-colors ${profile.profileType === p.id
                                ? 'bg-indigo-600 text-white'
                                : 'bg-slate-100 text-slate-500 group-hover:bg-indigo-100 group-hover:text-indigo-600'
                            }`}>
                            {p.icon}
                        </div>
                        <div>
                            <h3 className="font-bold text-slate-800 text-lg">{p.label}</h3>
                            <p className="text-sm text-slate-500 mt-1">{p.description}</p>
                        </div>
                    </button>
                ))}
            </div>
        </div>
    );
};
