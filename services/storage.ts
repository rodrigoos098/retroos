import { get, set } from 'idb-keyval';
import { SavedGame } from '../types';

const STORE_PREFIX = 'snes_save_';

export const saveGameToStorage = async (romName: string, blob: Blob): Promise<SavedGame> => {
    const timestamp = Date.now();
    const id = `${STORE_PREFIX}${romName}_${timestamp}`;
    const save: SavedGame = {
        id,
        name: romName,
        date: timestamp,
        blob
    };
    
    // We only keep the latest auto-save for simplicity in this demo, 
    // or we could append. Let's just key by ROM name to have one "Quick Save" slot per game.
    const key = `${STORE_PREFIX}${romName}`; 
    await set(key, save);
    return save;
};

export const loadGameFromStorage = async (romName: string): Promise<SavedGame | undefined> => {
    const key = `${STORE_PREFIX}${romName}`;
    return await get<SavedGame>(key);
};

export const hasSaveForRom = async (romName: string): Promise<boolean> => {
    const key = `${STORE_PREFIX}${romName}`;
    const result = await get(key);
    return !!result;
}