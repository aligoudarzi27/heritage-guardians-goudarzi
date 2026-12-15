import { BookOpen, Compass, Play, RotateCcw, Settings } from 'lucide-react';
import React from 'react';

interface TitleScreenProps {
  hasSavedGame: boolean;
  savedAt?: number;
  onStartNew: () => void;
  onContinue: () => void;
  onOpenEncyclopedia: () => void;
  onOpenSettings: () => void;
}

export const TitleScreen: React.FC<TitleScreenProps> = ({
  hasSavedGame,
  savedAt,
  onStartNew,
  onContinue,
  onOpenEncyclopedia,
  onOpenSettings,
}) => {
  const savedDateText = savedAt
    ? new Date(savedAt).toLocaleString('fa-IR', {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      })
    : '';

  return (
    <div className="fixed inset-0 z-30 overflow-y-auto heritage-scroll">
      {/* Subtle scrim so text stays readable on both narrow portrait and wide desktop */}
      <div
        className="pointer-events-none fixed inset-0 bg-gradient-to-b from-[#100c08]/80 via-[#100c08]/65 to-[#100c08]/88 md:bg-none"
      />
      <div
        className="pointer-events-none fixed inset-0 hidden md:block"
        style={{
          background:
            'linear-gradient(270deg, rgba(16,12,8,0.88) 0%, rgba(16,12,8,0.62) 45%, rgba(16,12,8,0.14) 100%)',
        }}
      />

      <div
        className="relative z-10 min-h-dvh w-full flex flex-col justify-between gap-6 p-4 sm:p-6 md:p-10"
        style={{
          paddingTop: 'max(1rem, env(safe-area-inset-top))',
          paddingBottom: 'max(1rem, env(safe-area-inset-bottom))',
          paddingLeft: 'max(1rem, env(safe-area-inset-left))',
          paddingRight: 'max(1rem, env(safe-area-inset-right))',
        }}
      >
        {/* Top minimal crest */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5 text-xs sm:text-sm text-[#e6d5b8]">
            <Compass className="w-4 h-4 sm:w-5 sm:h-5 text-[#1fb8b0] shrink-0" />
            <span>ماجراجویی وکسل سه‌بعدی در سرزمین تاریخی ایران</span>
          </div>
        </div>

        {/* Main Hero Lockup & Primary Actions */}
        <div className="max-w-xl my-auto">
          <div className="mb-2.5 sm:mb-3 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] sm:text-xs font-medium text-[#d4a85c]">
            <span>تخت جمشید</span>
            <span aria-hidden="true">·</span>
            <span>آبادی‌سازی</span>
            <span aria-hidden="true">·</span>
            <span>باستان‌شناسی و مرمت</span>
          </div>

          {/* Bespoke inline SVG Persian Lotus & Column Crest */}
          <div className="flex items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
            <svg
              viewBox="0 0 64 64"
              fill="none"
              aria-hidden="true"
              className="w-11 h-11 sm:w-14 sm:h-14 shrink-0"
            >
              <rect x="6" y="6" width="52" height="52" rx="12" fill="#1b150e" stroke="#c99c4a" strokeWidth="2" />
              <path d="M22 48V24M32 48V20M42 48V24" stroke="#e4cfa6" strokeWidth="3" strokeLinecap="round" />
              <path d="M16 49H48" stroke="#c99c4a" strokeWidth="3" strokeLinecap="round" />
              <path d="M20 20L32 13L44 20" stroke="#1fb8b0" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="32" cy="18" r="3" fill="#1fb8b0" />
            </svg>
            <div className="min-w-0">
              <h1 className="font-display-fa text-4xl sm:text-5xl md:text-6xl text-[#f8efe0] tracking-tight leading-none">
                میراث‌بان
              </h1>
              <p className="text-xs sm:text-sm text-[#cbb899] mt-1 tracking-wider">HERITAGE GUARDIANS</p>
            </div>
          </div>

          <p className="text-sm sm:text-base leading-6 sm:leading-7 text-[#e4d8c5] mb-5 sm:mb-7 max-w-lg">
            پایگاه کارشناسان را بسازید، سنگ و خشت و کاشی فیروزه‌ای فراوری کنید، در صفه تخت جمشید به کاوش بپردازید و از یادگارهای تاریخی ایران پاسداری کنید.
          </p>

          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3">
            {hasSavedGame ? (
              <>
                <button
                  onClick={onContinue}
                  className="min-h-[46px] flex items-center justify-center gap-2 px-5 sm:px-6 py-3 rounded-xl bg-[#149490] hover:bg-[#19aba6] text-white font-bold text-sm sm:text-base shadow-lg cursor-pointer transition-colors"
                >
                  <Play className="w-5 h-5 shrink-0" />
                  <span>ادامه بازی</span>
                  {savedDateText && (
                    <span className="text-[11px] font-normal text-[#d4f7f5] mr-1 truncate">
                      ({savedDateText})
                    </span>
                  )}
                </button>
                <button
                  onClick={onStartNew}
                  className="min-h-[46px] flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#271f17] hover:bg-[#362b20] border border-[#c49856]/40 text-[#f3e5cc] font-semibold text-sm cursor-pointer transition-colors"
                >
                  <RotateCcw className="w-4 h-4 text-[#d4a85c] shrink-0" />
                  <span>شروع بازی جدید</span>
                </button>
              </>
            ) : (
              <button
                onClick={onStartNew}
                className="min-h-[46px] flex items-center justify-center gap-2.5 px-7 py-3 rounded-xl bg-[#149490] hover:bg-[#19aba6] text-white font-bold text-base shadow-lg cursor-pointer transition-colors"
              >
                <Play className="w-5 h-5 shrink-0" />
                <span>شروع بازی</span>
              </button>
            )}

            <div className="grid grid-cols-2 sm:flex gap-2.5 sm:gap-3">
              <button
                onClick={onOpenEncyclopedia}
                className="min-h-[44px] flex items-center justify-center gap-2 px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-xl bg-[#1b150f]/90 hover:bg-[#2a2117] border border-[#c49856]/30 text-[#e6d5b8] text-xs sm:text-sm font-medium cursor-pointer transition-colors"
              >
                <BookOpen className="w-4 h-4 text-[#1fb8b0] shrink-0" />
                <span>دانشنامه میراث</span>
              </button>

              <button
                onClick={onOpenSettings}
                className="min-h-[44px] flex items-center justify-center gap-2 px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-xl bg-[#1b150f]/90 hover:bg-[#2a2117] border border-[#c49856]/30 text-[#e6d5b8] text-xs sm:text-sm font-medium cursor-pointer transition-colors"
              >
                <Settings className="w-4 h-4 text-[#d4a85c] shrink-0" />
                <span>تنظیمات</span>
              </button>
            </div>
          </div>
        </div>

        {/* Responsive control hint */}
        <div className="hidden sm:flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#d6c6ad]">
          <span>حرکت: WASD</span>
          <span aria-hidden="true">·</span>
          <span>پرش: Space</span>
          <span aria-hidden="true">·</span>
          <span>دویدن: Shift</span>
          <span aria-hidden="true">·</span>
          <span>تخریب / برداشت: کلیک چپ</span>
          <span aria-hidden="true">·</span>
          <span>چیدن بلوک: کلیک راست</span>
          <span aria-hidden="true">·</span>
          <span>تعامل: E</span>
          <span aria-hidden="true">·</span>
          <span>توقف و منو: Esc</span>
        </div>
        <div className="flex sm:hidden flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-[#d6c6ad]">
          <span>حرکت: جوی‌استیک چپ</span>
          <span aria-hidden="true">·</span>
          <span>چرخش دوربین: کشیدن انگشت</span>
          <span aria-hidden="true">·</span>
          <span>استخراج/چیدن/تعامل: دکمه‌های راست</span>
        </div>
      </div>
    </div>
  );
};
