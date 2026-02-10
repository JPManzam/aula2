import React, { useState } from 'react';
import { StepWelcome } from './QuizSteps/StepWelcome';
import { StepProfile } from './QuizSteps/StepProfile';
import { StepRoutine } from './QuizSteps/StepRoutine';
import { StepDeadTimes } from './QuizSteps/StepDeadTimes';
import { TitleBar } from './TitleBar';
import { CheckCircle2 } from 'lucide-react';

export const CalibrationWizard: React.FC = () => {
    const [currentStep, setCurrentStep] = useState(0);

    const steps = [
        { id: 'welcome', component: StepWelcome },
        { id: 'profile', component: StepProfile },
        { id: 'routine', component: StepRoutine },
        { id: 'deadtimes', component: StepDeadTimes },
        // Adicionaremos os próximos passos aqui
    ];

    const handleNext = () => {
        if (currentStep < steps.length - 1) {
            setCurrentStep(currentStep + 1);
        }
    };

    const handleBack = () => {
        if (currentStep > 0) {
            setCurrentStep(currentStep - 1);
        }
    };

    const CurrentStepComponent = steps[currentStep].component;

    return (
        <>
            <TitleBar />
            <div className="min-h-[calc(100vh-2.5rem)] bg-slate-50 flex flex-col items-center justify-center p-6">
                <div className="w-full max-w-2xl bg-white rounded-3xl shadow-xl border border-slate-100 p-8 md:p-12 relative overflow-hidden">

                    {/* Barra de Progresso */}
                    <div className="absolute top-0 left-0 w-full h-2 bg-slate-100">
                        <div
                            className="h-full bg-indigo-600 transition-all duration-500"
                            style={{ width: `${((currentStep + 1) / 4) * 100}%` }}
                        />
                    </div>

                    {/* Header do Passo */}
                    <div className="flex justify-between items-center mb-12">
                        <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                            Passo {currentStep + 1} de 4
                        </span>
                        {currentStep > 0 && (
                            <button
                                onClick={handleBack}
                                className="text-sm font-semibold text-slate-400 hover:text-indigo-600 transition-colors"
                            >
                                Voltar
                            </button>
                        )}
                    </div>

                    {/* Conteúdo do Passo */}
                    <CurrentStepComponent onNext={handleNext} />

                </div>

                {/* Frase Motivacional Rodapé */}
                <p className="mt-8 text-slate-400 text-sm flex items-center gap-2">
                    <CheckCircle2 size={16} />
                    Sua calibração é salva automaticamente.
                </p>
            </div>
        </>
    );
};

export default CalibrationWizard;
