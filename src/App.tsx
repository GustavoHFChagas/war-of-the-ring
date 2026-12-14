import React, { useState } from 'react';
import { BookOpen } from 'lucide-react';
import { ArmyCalculator } from './components/ArmyCalculator';
import { DiceHuntPanel } from './components/DiceHuntPanel';
import { FellowshipPanel } from './components/FellowshipPanel';
import { HeaderBar } from './components/HeaderBar';
import { QuellerWizard } from './components/QuellerWizard';
import { ReferenceCodex } from './components/ReferenceCodex';
import { SoloCardsPanel } from './components/SoloCardsPanel';
import { WarBoardPanel } from './components/WarBoardPanel';
import { t, UI_TEXT } from './i18n';
import {
  CombatSwordsIcon,
  EyeOfSauronIcon,
  FellowshipLeafIcon,
  QuellerBotIcon,
  SoloCardsIcon,
  StrongholdIcon,
} from './icons/LotrIcons';
import { useGameStore } from './store/useGameStore';

type MainTab =
  | 'queller'
  | 'diceHunt'
  | 'fellowship'
  | 'warBoard'
  | 'calculator'
  | 'soloCards'
  | 'codex';

export default function App() {
  const store = useGameStore();
  const [activeTab, setActiveTab] = useState<MainTab>('queller');
  const { lang } = store;

  const navItems: Array<{
    id: MainTab;
    label: string;
    icon: React.ReactNode;
  }> = [
    { id: 'queller', label: t(UI_TEXT.tabs.queller, lang), icon: <QuellerBotIcon size={17} /> },
    { id: 'diceHunt', label: t(UI_TEXT.tabs.diceHunt, lang), icon: <EyeOfSauronIcon size={17} /> },
    { id: 'fellowship', label: t(UI_TEXT.tabs.fellowship, lang), icon: <FellowshipLeafIcon size={17} /> },
    { id: 'warBoard', label: t(UI_TEXT.tabs.warBoard, lang), icon: <StrongholdIcon size={17} /> },
    { id: 'calculator', label: t(UI_TEXT.tabs.calculator, lang), icon: <CombatSwordsIcon size={17} /> },
    { id: 'soloCards', label: t(UI_TEXT.tabs.soloCards, lang), icon: <SoloCardsIcon size={17} /> },
    { id: 'codex', label: t(UI_TEXT.tabs.codex, lang), icon: <BookOpen size={16} /> },
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <HeaderBar store={store} />

      {/* Main Navigation Bar */}
      <nav className="border-b border-[#d4a853]/18 bg-[#120e0b]/90">
        <div className="mx-auto flex max-w-7xl items-center gap-1.5 overflow-x-auto px-3 py-2 sm:px-5">
          {navItems.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`inline-flex shrink-0 items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold tracking-wide transition ${
                  active
                    ? 'border-[#d4a853]/80 bg-gradient-to-r from-[#3b2711] via-[#2b1d0d] to-[#3b2711] text-[#f8df9d] shadow'
                    : 'border-transparent bg-transparent text-[#b8a586] hover:border-[#d4a853]/25 hover:bg-[#1a1410] hover:text-[#ebe1cf]'
                }`}
              >
                <span className={active ? 'text-[#f3d285]' : 'text-[#9b886c]'}>{item.icon}</span>
                <span className="font-cinzel">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Active Workspace */}
      <main className="mx-auto w-full max-w-7xl flex-1 px-3 py-5 sm:px-5 sm:py-6">
        {activeTab === 'queller' && (
          <QuellerWizard store={store} onJumpToDice={() => setActiveTab('diceHunt')} />
        )}
        {activeTab === 'diceHunt' && <DiceHuntPanel store={store} />}
        {activeTab === 'fellowship' && <FellowshipPanel store={store} />}
        {activeTab === 'warBoard' && <WarBoardPanel store={store} />}
        {activeTab === 'calculator' && <ArmyCalculator store={store} />}
        {activeTab === 'soloCards' && <SoloCardsPanel store={store} />}
        {activeTab === 'codex' && <ReferenceCodex store={store} />}
      </main>

      {/* Atmospheric Footer */}
      <footer className="border-t border-[#d4a853]/15 bg-[#0c0907]/90 py-4 text-center text-[11px] text-[#8d7d66]">
        <div className="mx-auto max-w-7xl px-4">
          War of the Ring Solo Companion • Fan-made tabletop aid powered by Queller Bot v3.2 (Quitch, CC BY-NC 4.0) & Solo Action Cards • War of the Ring™ is a trademark of Ares Games / Sophisticated Games.
        </div>
      </footer>
    </div>
  );
}
