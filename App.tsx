import React, { useState } from 'react';
import { RomUpload } from './components/RomUpload';
import { Emulator } from './components/Emulator';

function App() {
  const [currentRom, setCurrentRom] = useState<File | null>(null);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-orange-500/30">
      {!currentRom ? (
        <RomUpload onRomSelected={setCurrentRom} />
      ) : (
        <Emulator 
          romFile={currentRom} 
          onClose={() => setCurrentRom(null)} 
        />
      )}
    </div>
  );
}

export default App;