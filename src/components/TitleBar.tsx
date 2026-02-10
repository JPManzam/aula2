import React, { useEffect, useState } from 'react';
import { Minus, Square, X, Copy } from 'lucide-react';

export const TitleBar: React.FC = () => {
    const [isMaximized, setIsMaximized] = useState(false);

    useEffect(() => {
        // @ts-ignore - Estaremos usando a API exposta pelo preload
        window.ipcRenderer.onMaximized((value: boolean) => {
            setIsMaximized(value);
        });
    }, []);

    const handleMinimize = () => {
        // @ts-ignore
        window.ipcRenderer.minimize();
    };

    const handleMaximize = () => {
        // @ts-ignore
        window.ipcRenderer.maximize();
    };

    const handleClose = () => {
        // @ts-ignore
        window.ipcRenderer.close();
    };

    return (
        <div className="h-10 bg-white border-b border-slate-200 flex items-center justify-between select-none drag sticky top-0 z-[100]">
            <div className="flex items-center gap-2 px-4 pointer-events-none">
                <div className="bg-indigo-600 p-1 rounded shadow-sm">
                    <div className="w-2 h-2 bg-white rounded-full" />
                </div>
                <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">HabitFlow</span>
            </div>

            <div className="flex items-center h-full no-drag">
                <button
                    onClick={handleMinimize}
                    className="px-4 h-full hover:bg-slate-100 text-slate-500 transition-colors"
                >
                    <Minus size={16} />
                </button>

                <button
                    onClick={handleMaximize}
                    className="px-4 h-full hover:bg-slate-100 text-slate-500 transition-colors"
                >
                    {isMaximized ? <Copy size={14} /> : <Square size={14} />}
                </button>

                <button
                    onClick={handleClose}
                    className="px-4 h-full hover:bg-red-500 hover:text-white text-slate-500 transition-colors"
                >
                    <X size={16} />
                </button>
            </div>
        </div>
    );
};
