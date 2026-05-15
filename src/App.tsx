import React, { useState } from 'react';
import { HomePage } from './components/UI/HomePage';
import { ARScene } from './components/ARScene/ARScene';

type AppView = 'home' | 'ar';

function App() {
  const [view, setView] = useState<AppView>('home');

  return (
    <>
      {view === 'home' && (
        <HomePage onStartScan={() => setView('ar')} />
      )}
      {view === 'ar' && (
        <ARScene onBack={() => setView('home')} />
      )}
    </>
  );
}

export default App;
