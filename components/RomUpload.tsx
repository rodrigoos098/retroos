import React, { useCallback } from 'react';
import { Upload, Gamepad2, AlertCircle } from 'lucide-react';

interface RomUploadProps {
    onRomSelected: (file: File) => void;
}

export const RomUpload: React.FC<RomUploadProps> = ({ onRomSelected }) => {
    const handleDrop = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            onRomSelected(e.dataTransfer.files[0]);
        }
    }, [onRomSelected]);

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            onRomSelected(e.target.files[0]);
        }
    };

    return (
        <div className="flex flex-col items-center justify-center h-full min-h-[400px] w-full max-w-2xl mx-auto p-6">
            <div className="text-center mb-8">
                <h1 className="text-5xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-500 mb-2">
                    RetroOS
                </h1>
                <p className="text-zinc-400">Pure gaming experience, straight from your browser.</p>
            </div>

            <label 
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                className="w-full aspect-video border-2 border-dashed border-zinc-700 rounded-2xl flex flex-col items-center justify-center gap-4 cursor-pointer hover:border-orange-500 hover:bg-zinc-900/50 transition-all group relative overflow-hidden bg-zinc-900/20"
            >
                <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-red-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                
                <div className="p-4 bg-zinc-800 rounded-full group-hover:scale-110 transition-transform shadow-xl">
                    <Gamepad2 className="w-12 h-12 text-orange-500" />
                </div>
                
                <div className="text-center z-10 px-4">
                    <p className="text-lg font-medium text-zinc-200">
                        Arraste sua ROM aqui
                    </p>
                    <p className="text-sm text-zinc-500 mt-1">
                        Formatos: .sfc, .smc ou .zip
                    </p>
                </div>
                
                <input 
                    type="file" 
                    accept=".sfc,.smc,.zip" 
                    className="hidden" 
                    onChange={handleFileChange}
                />
            </label>

            {/* Aviso de Compatibilidade */}
            <div className="mt-6 flex items-center gap-2 px-4 py-2 bg-orange-500/10 border border-orange-500/20 rounded-lg text-orange-400 text-xs">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <p>Aviso: Este emulador é compatível exclusivamente com ROMs de <strong>Super Nintendo (SNES)</strong>.</p>
            </div>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4 text-center text-sm text-zinc-500 w-full max-w-xl">
                <div className="flex flex-col items-center gap-2 p-3 rounded-lg bg-zinc-900/30 border border-zinc-800/50">
                    <span className="font-semibold text-zinc-300">Alta Performance</span>
                    <span>Powered by Snes9x & WASM</span>
                </div>
                <div className="flex flex-col items-center gap-2 p-3 rounded-lg bg-zinc-900/30 border border-zinc-800/50">
                    <span className="font-semibold text-zinc-300">Segurança Total</span>
                    <span>Seus arquivos nunca saem do seu PC</span>
                </div>
            </div>
        </div>
    );
};