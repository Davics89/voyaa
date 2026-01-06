
import React from 'react';
import ChatSection from './components/ChatSection';

const App: React.FC = () => {
  return (
    <div className="h-screen w-screen overflow-hidden bg-slate-950 text-slate-100 flex flex-col">
      <main className="flex-1 flex overflow-hidden">
        <ChatSection />
      </main>
    </div>
  );
};

export default App;
