import React, { useEffect, useRef, useState } from 'react';
import { Nostalgist } from 'nostalgist';
import { Maximize, Minimize, RotateCcw, MonitorPlay } from 'lucide-react';
import { NostalgistInstance, GameStatus } from '../types';
import { Button } from './Button';

interface EmulatorProps {
    romFile: File;
    onClose: () => void;
}

export const Emulator: React.FC<EmulatorProps> = ({ romFile, onClose }) => {
    const [containerId] = useState(() => `emulator-${Math.random().toString(36).substring(2, 9)}`);
    const wrapperRef = useRef<HTMLDivElement>(null);
    
    const [nostalgist, setNostalgist] = useState<NostalgistInstance | null>(null);
    const [status, setStatus] = useState<GameStatus>(GameStatus.LOADING);
    const [isFullscreen, setIsFullscreen] = useState(false);
    const [crtFilter, setCrtFilter] = useState(true);
    const [message, setMessage] = useState<string | null>(null);

    useEffect(() => {
        let instance: NostalgistInstance | null = null;
        let isCancelled = false;
        const originalWakeLockRequest = navigator.wakeLock?.request;

        const startEmulator = async () => {
            try {
                if (!document.getElementById(containerId)) return;
                
                if (navigator.wakeLock) {
                    navigator.wakeLock.request = async (type) => {
                        try {
                            if (originalWakeLockRequest) {
                                return await originalWakeLockRequest.call(navigator.wakeLock, type);
                            }
                            throw new Error("No wake lock");
                        } catch (e) {
                            console.warn("Wake Lock failed (suppressed):", e);
                            return {
                                released: false,
                                release: async () => {},
                                type: type as WakeLockType,
                                onrelease: null,
                                addEventListener: () => {},
                                removeEventListener: () => {},
                                dispatchEvent: () => true
                            } as unknown as WakeLockSentinel;
                        }
                    };
                }

                setStatus(GameStatus.LOADING);
                
                const newInstance = await Nostalgist.launch({
                    element: `#${containerId}`,
                    rom: romFile,
                    core: 'snes9x',
                }) as unknown as NostalgistInstance;

                if (isCancelled) {
                    await newInstance.exit();
                    return;
                }

                instance = newInstance;
                setNostalgist(instance);
                setStatus(GameStatus.RUNNING);
                
            } catch (error: any) {
                if (isCancelled) return;
                console.error("Failed to launch emulator:", error);
                setStatus(GameStatus.ERROR);
                
                let errorMsg = "Erro ao carregar o core.";
                if (error?.message?.includes('invalid element') || error?.message?.includes('not a canvas')) {
                    errorMsg = "Erro de inicialização gráfica (Canvas).";
                }
                showMessage(errorMsg);
            }
        };

        const timer = setTimeout(startEmulator, 50);

        return () => {
            isCancelled = true;
            clearTimeout(timer);
            if (instance) {
                instance.exit();
            }
            if (navigator.wakeLock && originalWakeLockRequest) {
                navigator.wakeLock.request = originalWakeLockRequest;
            }
        };
    }, [romFile, containerId]);

    const showMessage = (msg: string) => {
        setMessage(msg);
        setTimeout(() => setMessage(null), 3000);
    };

    const toggleFullscreen = () => {
        if (!document.fullscreenElement) {
            wrapperRef.current?.requestFullscreen();
            setIsFullscreen(true);
        } else {
            document.exitFullscreen();
            setIsFullscreen(false);
        }
    };

    return (
        <div ref={wrapperRef} className="relative flex flex-col h-screen w-full bg-black select-none">
             {message && (
                <div className="absolute top-20 left-1/2 -translate-x-1/2 z-50 px-6 py-2 bg-orange-600/90 text-white rounded-full text-sm font-medium shadow-lg backdrop-blur animate-bounce">
                    {message}
                </div>
            )}

            <div className={`flex items-center justify-between p-4 bg-zinc-900 border-b border-zinc-800 transition-opacity duration-300 ${isFullscreen ? 'opacity-0 hover:opacity-100 absolute top-0 left-0 right-0 z-50 bg-zinc-900/90 backdrop-blur' : 'opacity-100'}`}>
                <div className="flex items-center gap-4">
                    <Button variant="ghost" onClick={onClose} icon={<RotateCcw />}>
                        Sair
                    </Button>
                    <span className="text-zinc-400 font-medium hidden sm:block truncate max-w-[200px]">
                        {romFile.name}
                    </span>
                    <div className="flex items-center gap-2">
                         <span className={`w-2 h-2 rounded-full ${status === GameStatus.RUNNING ? 'bg-orange-500 animate-pulse' : 'bg-yellow-500'}`} />
                         <span className="text-xs text-zinc-500 uppercase tracking-wider">{status}</span>
                    </div>
                </div>

                <div className="flex items-center gap-2">
                    <Button 
                        variant="ghost" 
                        onClick={() => setCrtFilter(!crtFilter)} 
                        title="Toggle CRT Filter"
                        className={crtFilter ? 'text-orange-400' : ''}
                        icon={<MonitorPlay />}
                    />
                    <Button variant="ghost" onClick={toggleFullscreen} icon={isFullscreen ? <Minimize /> : <Maximize />} />
                </div>
            </div>

            <div className="flex-1 relative flex items-center justify-center bg-[#0a0a0a] overflow-hidden p-4">
                {status === GameStatus.LOADING && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 z-10 text-white">
                        <div className="w-8 h-8 border-4 border-orange-500 border-t-transparent rounded-full animate-spin" />
                        <p className="animate-pulse">Iniciando RetroOS...</p>
                    </div>
                )}
                
                {status === GameStatus.ERROR && (
                    <div className="text-red-500 flex flex-col items-center gap-2">
                         <div className="bg-red-500/10 p-4 rounded-lg border border-red-500/20 text-center">
                            <p className="text-xl font-bold">Erro</p>
                            <p>{message || "Não foi possível carregar o jogo."}</p>
                         </div>
                         <Button onClick={onClose} variant="secondary">Voltar</Button>
                    </div>
                )}

                <div className="relative w-full h-full max-w-[calc(100vh*1.33)] max-h-[calc(100vw*0.75)] aspect-[4/3] flex items-center justify-center">
                    <canvas 
                        id={containerId}
                        style={{ width: '100%', height: '100%', display: 'block' }}
                        className="shadow-2xl outline-none bg-black shadow-orange-900/10"
                    />
                    {crtFilter && <div className="absolute inset-0 crt-overlay pointer-events-none opacity-50 z-20" />}
                </div>
            </div>
            
             {!isFullscreen && (
                <div className="bg-zinc-900 border-t border-zinc-800 p-2 text-center select-none">
                    <p className="text-xs text-zinc-500">
                        Controles: Setas (D-Pad), A (X), S (Z), Z (A), X (B), Enter (Start), Shift (Select)
                    </p>
                </div>
             )}
        </div>
    );
};