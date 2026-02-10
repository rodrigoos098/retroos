
// Minimal type definitions for Nostalgist
export interface NostalgistOptions {
    element: HTMLElement | null;
    rom: File | Blob | string;
    core?: string;
    run?: boolean;
    style?: Partial<CSSStyleDeclaration>;
}

export interface NostalgistInstance {
    exit: () => Promise<void>;
    saveState: () => Promise<Blob>;
    loadState: (state: File | Blob) => Promise<void>;
    restart: () => Promise<void>;
    pause: () => Promise<void>;
    resume: () => Promise<void>;
}

// Added missing SavedGame interface used by the storage service
export interface SavedGame {
    id: string;
    name: string;
    date: number;
    blob: Blob;
}

export enum GameStatus {
    IDLE = 'IDLE',
    LOADING = 'LOADING',
    RUNNING = 'RUNNING',
    PAUSED = 'PAUSED',
    ERROR = 'ERROR'
}