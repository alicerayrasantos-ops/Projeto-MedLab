import React, { useState } from 'react';
import { Home, Calendar, FilePlus2, LogOut } from 'lucide-react';

import Dashboard from './components/Dashboard';
import Atendimentos from './components/Atendimentos';
import Exames from './components/Exames';

export default function App() {
  const [activeTab, setActiveTab] = useState('exames'); // Iniciando em exames como no seu print

  return (
    <div className="min-h-screen bg-[#e2f5ff] flex flex-col w-full font-sans antialiased text-gray-800 pb-28">
      
      {/* Topo Limpo (Apenas Logo e Sair) */}
      <header className="w-full bg-white border-b border-gray-100 shadow-sm px-6 py-4 sticky top-0 z-40">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          
          {/* Logo MedLab */}
          <div className="flex items-center text-[#00bfa5] text-2xl font-black mb-0.5 select-none">
            <span className="text-3xl leading-none mr-1">+</span>
            <span className="text-[#1a535c] tracking-wider font-extrabold text-xl">MED</span>
            <span className="text-[#4ea8de] tracking-wider font-light text-xl">LAB</span>
          </div>
          
          {/* Botão Sair */}
          <button className="text-[#1a535c] p-2.5 bg-gray-50 hover:bg-red-50 hover:text-red-600 rounded-xl transition-all flex items-center gap-2 text-sm font-medium">
            <span className="hidden md:inline">Sair do sistema</span>
            <LogOut size={18} className="stroke-[2.5]" />
          </button>
        </div>
      </header>

      {/* Conteúdo Principal */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 md:px-6 py-6">
        {activeTab === 'home' && <Dashboard />}
        {activeTab === 'atendimentos' && <Atendimentos />}
        {activeTab === 'exames' && <Exames />}
      </main>

      {/* Menu Inferior Fixo e Unificado (Funciona no PC e Celular) */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-md border-t border-gray-200/80 py-2.5 flex justify-center items-center shadow-[0_-4px_20px_rgba(0,0,0,0.05)] z-50">
        <div className="w-full max-w-md flex justify-around items-center px-4">
          
          <button 
            onClick={() => setActiveTab('home')} 
            className={`flex flex-col items-center justify-center w-20 py-1 rounded-xl transition-all ${activeTab === 'home' ? 'text-[#1a535c] font-bold bg-blue-50/80' : 'text-gray-400 hover:text-gray-600'}`}
          >
            <Home size={22} className={activeTab === 'home' ? 'stroke-[2.5]' : 'stroke-[2]'} />
            <span className="text-[10px] mt-1">Home</span>
          </button>

          <button 
            onClick={() => setActiveTab('atendimentos')} 
            className={`flex flex-col items-center justify-center w-20 py-1 rounded-xl transition-all ${activeTab === 'atendimentos' ? 'text-[#1a535c] font-bold bg-blue-50/80' : 'text-gray-400 hover:text-gray-600'}`}
          >
            <Calendar size={22} className={activeTab === 'atendimentos' ? 'stroke-[2.5]' : 'stroke-[2]'} />
            <span className="text-[10px] mt-1">Atendimentos</span>
          </button>

          <button 
            onClick={() => setActiveTab('exames')} 
            className={`flex flex-col items-center justify-center w-20 py-1 rounded-xl transition-all ${activeTab === 'exames' ? 'text-[#1a535c] font-bold bg-blue-50/80' : 'text-gray-400 hover:text-gray-600'}`}
          >
            <div className="relative flex items-center justify-center">
              <FilePlus2 size={22} className={activeTab === 'exames' ? 'stroke-[2.5]' : 'stroke-[2]'} />
              <span className="absolute text-[7px] font-black top-[5px] tracking-tighter">A+</span>
            </div>
            <span className="text-[10px] mt-1">Exames</span>
          </button>

        </div>
      </nav>

    </div>
  );
}