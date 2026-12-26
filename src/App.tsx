import { useState } from 'react';
import { StoryboardScene, VIDEO_SPECS, getSceneAtTime } from './data/storyboard';
import { AnimationStage } from './components/AnimationStage';
import { CoverShowcase } from './components/CoverShowcase';
import { SceneBreakdown } from './components/SceneBreakdown';
import { VisualGuide } from './components/VisualGuide';

export default function App() {
  const [currentTime, setCurrentTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [exportTriggerCount] = useState(0);

  const activeScene = getSceneAtTime(currentTime);

  const handleSelectScene = (scene: StoryboardScene) => {
    setCurrentTime(scene.start);
    setIsPlaying(true);
    document.getElementById('pemutar')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handlePrimaryAction = () => {
    if (!isPlaying && currentTime >= VIDEO_SPECS.duration - 0.1) {
      setCurrentTime(0);
    }
    setIsPlaying((prev) => !prev);
    document.getElementById('pemutar')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#090A0F] text-[#F4F3EE]">
      {/* 3-Zone Top Bar */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#090A0F]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-6 py-4 lg:px-10">
          <a
            href="#pemutar"
            className="font-editorial text-lg font-semibold tracking-tight text-[#F4F3EE] whitespace-nowrap shrink-0"
          >
            {VIDEO_SPECS.title}
          </a>

          <nav className="hidden items-center gap-6 text-sm font-medium text-[#9EA3B3] md:flex">
            <a
              href="#pemutar"
              className="transition-colors hover:text-[#F4F3EE] whitespace-nowrap shrink-0"
            >
              Pemutar Cerita
            </a>
            <a
              href="#adegan"
              className="transition-colors hover:text-[#F4F3EE] whitespace-nowrap shrink-0"
            >
              Daftar Adegan
            </a>
            <a
              href="#sampul"
              className="transition-colors hover:text-[#F4F3EE] whitespace-nowrap shrink-0"
            >
              Foto Sampul
            </a>
            <a
              href="#kontinuitas"
              className="transition-colors hover:text-[#F4F3EE] whitespace-nowrap shrink-0"
            >
              Panduan Visual
            </a>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={handlePrimaryAction}
              className="rounded-lg bg-[#F6C453] px-4 py-2 text-xs font-semibold text-[#0B0D14] transition-colors hover:bg-[#FFD36E] whitespace-nowrap shrink-0"
            >
              {isPlaying ? 'Jeda Animasi' : 'Putar Animasi'}
            </button>
          </div>
        </div>
      </header>

      <main>
        <AnimationStage
          currentTime={currentTime}
          isPlaying={isPlaying}
          onTimeChange={setCurrentTime}
          onPlayingChange={setIsPlaying}
          exportTriggerCount={exportTriggerCount}
        />

        <SceneBreakdown
          activeSceneId={activeScene.id}
          onSelectScene={handleSelectScene}
        />

        <CoverShowcase />

        <VisualGuide />
      </main>

      <footer className="border-t border-white/10 py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-2 px-6 text-xs text-[#8E94A6] sm:flex-row sm:items-center lg:px-10">
          <span>{VIDEO_SPECS.title}</span>
          <span>@serasaanim · 8 Adegan · 01:03</span>
        </div>
      </footer>
    </div>
  );
}
