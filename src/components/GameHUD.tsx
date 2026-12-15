import {
  Accessibility,
  AlertTriangle,
  Backpack,
  BookOpen,
  ChevronDown,
  ChevronUp,
  ClipboardCheck,
  CloudRain,
  Coins,
  Compass,
  Droplets,
  Eye,
  FastForward,
  FileSearch,
  Hammer,
  Heart,
  Map as MapIcon,
  Menu,
  Moon,
  Pause,
  Scale,
  ScrollText,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Sun,
  Utensils,
  Wind,
  Zap,
} from 'lucide-react';
import React, { useState } from 'react';
import { ITEMS } from '../data/itemsAndRecipes';
import {
  ACCESSIBILITY_CULTURAL_BRIDGE_FA,
  AUTHENTICITY_CULTURAL_BRIDGE_FA,
  KAHGEL_CULTURAL_BRIDGE_FA,
  MISSIONS,
  getAuthenticityGradeFa,
  getClimatePhaseMetaFa,
  getEarthenStatusLabelFa,
} from '../data/worldContent';
import { formatTimeFa } from '../state/persistence';
import { ActiveModal, HudSnapshot, ItemId, MissionProgress } from '../types/game';

interface GameHUDProps {
  hud: HudSnapshot;
  hotbar: ItemId[];
  selectedSlot: number;
  inventory: Partial<Record<ItemId, number>>;
  missions: Record<string, MissionProgress>;
  toast: { text: string; tone: 'info' | 'warning' | 'success' } | null;
  mobileControlsVisible?: boolean;
  onSelectSlot: (idx: number) => void;
  onOpenModal: (modal: ActiveModal) => void;
  onToggleCamera: () => void;
  onToggleDocumentationMode: () => void;
  onAdvanceClimatePhase: () => void;
  onInteractClick: () => void;
  onQuickEatFood: () => void;
}

export const GameHUD: React.FC<GameHUDProps> = ({
  hud,
  hotbar,
  selectedSlot,
  inventory,
  missions,
  toast,
  mobileControlsVisible = false,
  onSelectSlot,
  onOpenModal,
  onToggleCamera,
  onToggleDocumentationMode,
  onAdvanceClimatePhase,
  onInteractClick,
  onQuickEatFood,
}) => {
  const [mobileDetailsOpen, setMobileDetailsOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const { clock, phaseFa } = formatTimeFa(hud.timeOfDay);
  const isNight = hud.timeOfDay < 0.24 || hud.timeOfDay > 0.78;
  const climateMeta = getClimatePhaseMetaFa(hud.climatePhase);
  const authGrade = getAuthenticityGradeFa(hud.authenticityIndex);
  const selectedItemId = hotbar[selectedSlot];
  const selectedItem = selectedItemId ? ITEMS[selectedItemId] : null;
  const selectedQty = selectedItemId ? inventory[selectedItemId] ?? 0 : 0;

  // Determine active mission for compact tracker
  const activeMission =
    MISSIONS.find((m) => !missions[m.id]?.completed) ?? MISSIONS[0];
  const activeProgress = missions[activeMission.id] ?? {
    completedStepIds: [],
    completed: false,
  };
  const nextStep = activeMission.steps.find(
    (s) => !activeProgress.completedStepIds.includes(s.id),
  );

  const authenticityCard = (
    <div
      className={`rounded-xl px-3 py-1.5 md:px-3.5 md:py-2 border shadow-md text-[11px] md:text-xs ${
        authGrade.tone === 'low'
          ? 'bg-[#2e1318]/92 border-[#f43f5e]/55 text-[#ffe4e6]'
          : authGrade.tone === 'medium'
            ? 'bg-[#281e0e]/92 border-[#f59e0b]/45 text-[#fef3c7]'
            : 'bg-[#11221e]/92 border-[#34d399]/40 text-[#d1fae5]'
      }`}
    >
      <div className="flex items-center justify-between gap-2 tabular-nums">
        <span className="flex items-center gap-1.5 font-bold">
          <Scale
            className={`w-3.5 h-3.5 shrink-0 ${
              authGrade.tone === 'low'
                ? 'text-[#fb7185]'
                : authGrade.tone === 'medium'
                  ? 'text-[#fbbf24]'
                  : 'text-[#34d399]'
            }`}
          />
          <span>شاخص اصالت: {hud.authenticityIndex}٪</span>
        </span>
        <span className="text-[10px] opacity-90">{authGrade.labelFa}</span>
      </div>
      <div className="w-full h-1.5 bg-black/40 rounded-full overflow-hidden mt-1.5">
        <div
          className={`h-full transition-all duration-200 ${
            authGrade.tone === 'low'
              ? 'bg-[#f43f5e]'
              : authGrade.tone === 'medium'
                ? 'bg-[#f59e0b]'
                : 'bg-[#34d399]'
          }`}
          style={{ width: `${hud.authenticityIndex}%` }}
        />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5 mt-1.5 text-[10px] opacity-90 tabular-nums">
        <span className="text-[#86efac]">اصیل: {hud.authenticInterventionsCount}</span>
        {hud.activeMismatchesCount > 0 ? (
          <span className="flex items-center gap-1 text-[#fda4af]">
            <AlertTriangle className="w-3 h-3 shrink-0" />
            <span>{hud.activeMismatchesCount} ناهمخوان نیازمند اصلاح</span>
          </span>
        ) : (
          <span className="text-[#a7f3d0]">ناهمخوان فعال: ۰</span>
        )}
      </div>
    </div>
  );

  const climateAndUpkeepCard = (
    <div
      className={`rounded-xl px-3 py-1.5 md:px-3.5 md:py-2 border shadow-md text-[11px] md:text-xs ${
        hud.climatePhase === 'erosion_storm'
          ? 'bg-[#1a222b]/92 border-[#60a5fa]/50 text-[#dbeafe]'
          : hud.climatePhase === 'pre_weather'
            ? 'bg-[#2b1f0d]/92 border-[#f59e0b]/55 text-[#fde68a]'
            : 'bg-[#17120d]/90 border-[#c49856]/30 text-[#e7d8be]'
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="flex items-center gap-1.5 font-bold truncate">
          {hud.climatePhase === 'erosion_storm' ? (
            <CloudRain className="w-3.5 h-3.5 text-[#60a5fa] shrink-0" />
          ) : hud.climatePhase === 'pre_weather' ? (
            <Wind className="w-3.5 h-3.5 text-[#f59e0b] shrink-0" />
          ) : (
            <Sun className="w-3.5 h-3.5 text-[#e6c075] shrink-0" />
          )}
          <span className="truncate">{climateMeta.labelFa}</span>
        </span>
        <button
          onClick={onAdvanceClimatePhase}
          title="تغییر دستی فصل اقلیمی برای آزمایش"
          className="pointer-events-auto min-h-[28px] flex items-center gap-1 px-2 py-0.5 rounded-md bg-black/30 hover:bg-black/50 border border-white/15 text-[10px] text-[#f3e6cf] cursor-pointer shrink-0 transition-colors"
        >
          <FastForward className="w-2.5 h-2.5" />
          <span>فصل بعد</span>
        </button>
      </div>
      <div className="w-full h-1 bg-black/35 rounded-full overflow-hidden mt-1.5">
        <div
          className={`h-full transition-all duration-150 ${
            hud.climatePhase === 'erosion_storm'
              ? 'bg-[#60a5fa]'
              : hud.climatePhase === 'pre_weather'
                ? 'bg-[#f59e0b]'
                : 'bg-[#37d1c8]'
          }`}
          style={{ width: `${Math.round(hud.climateProgress * 100)}%` }}
        />
      </div>
      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[10px] mt-1.5 tabular-nums opacity-95">
        <span className="text-[#34d399]">کاهگل‌کاری‌شده: {hud.earthenStats.protectedCount}</span>
        <span>·</span>
        <span className="text-[#fbbf24]">نیازمند کاهگل: {hud.earthenStats.needsCoatCount}</span>
        {hud.earthenStats.erodedCount > 0 && (
          <>
            <span>·</span>
            <span className="text-[#f87171]">فرسوده: {hud.earthenStats.erodedCount}</span>
          </>
        )}
      </div>
      <div className="mt-1.5 pt-1.5 border-t border-white/10">
        <div className="flex items-center justify-between gap-2 text-[10px] tabular-nums">
          <span className="text-[#e7d8be] font-semibold">نگهداری آبادی</span>
          <span
            className={`font-bold ${
              hud.settlementUpkeep < 40
                ? 'text-[#f87171]'
                : hud.settlementUpkeep < 70
                  ? 'text-[#fbbf24]'
                  : 'text-[#34d399]'
            }`}
          >
            {hud.settlementUpkeep}٪
          </span>
        </div>
        <div className="w-full h-1 bg-black/35 rounded-full overflow-hidden mt-1">
          <div
            className={`h-full transition-all duration-200 ${
              hud.settlementUpkeep < 40
                ? 'bg-[#ef4444]'
                : hud.settlementUpkeep < 70
                  ? 'bg-[#f59e0b]'
                  : 'bg-[#34d399]'
            }`}
            style={{ width: `${hud.settlementUpkeep}%` }}
          />
        </div>
      </div>
    </div>
  );

  const accessibilityCard = (
    <div className="rounded-xl px-3 py-1.5 md:px-3.5 md:py-2 border shadow-md text-[11px] md:text-xs bg-[#112026]/92 border-[#2dd4bf]/40 text-[#d9faf6]">
      <div className="flex items-center justify-between gap-2 tabular-nums">
        <span className="flex items-center gap-1.5 font-bold">
          <Accessibility className="w-3.5 h-3.5 shrink-0 text-[#2dd4bf]" />
          <span>دسترس‌پذیری محوطه: {hud.accessibility.accessibilityScore}٪</span>
        </span>
        <span className="text-[10px] text-[#99f6e4]">
          گردشگران: {hud.accessibility.inclusiveVisitorsGuided}
        </span>
      </div>
      <div className="w-full h-1.5 bg-black/40 rounded-full overflow-hidden mt-1.5">
        <div
          className="h-full bg-[#2dd4bf] transition-all duration-200"
          style={{ width: `${hud.accessibility.accessibilityScore}%` }}
        />
      </div>
      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[10px] mt-1.5">
        <span className={hud.accessibility.routeConnected ? 'text-[#34d399]' : 'text-[#fbbf24]'}>
          مسیر بدون مانع: {hud.accessibility.routeConnected ? 'متصل' : 'ناتمام'}
        </span>
        <span>·</span>
        <span className={hud.accessibility.tactileActive ? 'text-[#34d399]' : 'text-[#fbbf24]'}>
          ایستگاه لمسی/صوتی: {hud.accessibility.tactileActive ? 'فعال' : 'نیاز به نصب'}
        </span>
      </div>
    </div>
  );

  return (
    <div
      className="fixed inset-0 z-20 pointer-events-none flex flex-col justify-between p-2.5 sm:p-3 md:p-4"
      style={{
        paddingTop: 'max(0.65rem, env(safe-area-inset-top))',
        paddingBottom: 'max(0.65rem, env(safe-area-inset-bottom))',
        paddingLeft: 'max(0.65rem, env(safe-area-inset-left))',
        paddingRight: 'max(0.65rem, env(safe-area-inset-right))',
      }}
    >
      {/* Top Bar Clusters */}
      <div className="flex items-start justify-between gap-2 sm:gap-3 min-w-0">
        {/* Top-Right in RTL: Location, Time, Coins, Heritage + Collapsible Mobile Details */}
        <div className="flex flex-col gap-1.5 md:gap-2 max-w-[49vw] sm:max-w-[46vw] md:max-w-xs min-w-0">
          <div className="bg-[#17120d]/90 border border-[#c49856]/35 rounded-xl px-2.5 py-1.5 md:px-3.5 md:py-2 shadow-md">
            <div className="flex items-center gap-1.5 md:gap-2 text-xs md:text-sm font-bold text-[#f6ead6]">
              <Compass className="w-3.5 h-3.5 md:w-4 md:h-4 text-[#1fb8b0] shrink-0" />
              <span className="truncate">{hud.regionNameFa}</span>
            </div>
            <div className="flex items-center gap-1.5 text-[10px] md:text-xs text-[#ccb999] mt-0.5 md:mt-1 tabular-nums">
              {isNight ? (
                <Moon className="w-3 h-3 md:w-3.5 md:h-3.5 text-[#90b0f0] shrink-0" />
              ) : (
                <Sun className="w-3 h-3 md:w-3.5 md:h-3.5 text-[#f2b850] shrink-0" />
              )}
              <span className="truncate">
                روز {hud.dayNumber} · {phaseFa} {clock}
              </span>
            </div>
            {hud.regionId === 'persepolis' && (
              <>
                <div
                  className={`mt-1 pt-1 border-t border-white/10 text-[10px] md:text-[11px] font-semibold flex items-center gap-1.5 ${
                    hud.persepolisDrainageDone ? 'text-[#34d399]' : 'text-[#38bdf8]'
                  }`}
                >
                  <Droplets className="w-3 h-3 md:w-3.5 md:h-3.5 shrink-0" />
                  <span className="truncate">
                    {hud.persepolisDrainageDone
                      ? 'آبرو سنگی صفه: فعال و پایدار'
                      : 'آبرو سنگی صفه: نیازمند لایروبی'}
                  </span>
                </div>
                <div
                  className={`mt-1 text-[10px] md:text-[11px] font-semibold flex items-center gap-1.5 tabular-nums ${
                    hud.accessibility.accessibilityScore >= 100
                      ? 'text-[#34d399]'
                      : 'text-[#5eead4]'
                  }`}
                >
                  <Accessibility className="w-3 h-3 md:w-3.5 md:h-3.5 shrink-0" />
                  <span className="truncate">
                    دسترس‌پذیری بدون آسیب: {hud.accessibility.accessibilityScore}٪
                  </span>
                </div>
              </>
            )}
          </div>

          <div className="bg-[#17120d]/90 border border-[#c49856]/30 rounded-xl px-2.5 py-1 md:px-3.5 md:py-1.5 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[11px] md:text-xs tabular-nums">
            <span className="flex items-center gap-1 text-[#f2c464] font-semibold">
              <Coins className="w-3.5 h-3.5 shrink-0" />
              <span>{hud.coins} سکه</span>
            </span>
            <span className="flex items-center gap-1 text-[#37d1c8] font-semibold">
              <Sparkles className="w-3.5 h-3.5 shrink-0" />
              <span>میراث {hud.heritageScore}</span>
            </span>
          </div>

          {/* Mobile & Short-Landscape Compact Summary Toggle */}
          <div className="md:hidden [@media(max-height:500px)]:block">
            <button
              onClick={() => setMobileDetailsOpen((v) => !v)}
              className="pointer-events-auto w-full min-h-[34px] flex items-center justify-between gap-2 rounded-xl px-2.5 py-1 bg-[#17120d]/90 border border-[#c49856]/35 text-[10px] text-[#e7d8be] cursor-pointer tabular-nums"
            >
              <span className="truncate">
                اصالت {hud.authenticityIndex}٪ · دسترسی {hud.accessibility.accessibilityScore}٪
              </span>
              {mobileDetailsOpen ? (
                <ChevronUp className="w-3.5 h-3.5 text-[#37d1c8] shrink-0" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5 text-[#37d1c8] shrink-0" />
              )}
            </button>
            {mobileDetailsOpen && (
              <div className="mt-1.5 flex flex-col gap-1.5">
                {authenticityCard}
                {climateAndUpkeepCard}
                {(hud.regionId === 'persepolis' || hud.accessibility.accessibilityScore > 0) &&
                  accessibilityCard}
              </div>
            )}
          </div>

          {/* Desktop Rich Cards */}
          <div className="hidden md:flex [@media(max-height:500px)]:hidden flex-col gap-2">
            {authenticityCard}
            {climateAndUpkeepCard}
            {(hud.regionId === 'persepolis' || hud.accessibility.accessibilityScore > 0) &&
              accessibilityCard}
          </div>
        </div>

        {/* Top-Left in RTL: Health, Stamina, Satiety, Shelter & Active Mission Tracker */}
        <div className="flex flex-col items-end gap-1.5 md:gap-2 max-w-[49vw] sm:max-w-[48vw] md:max-w-sm min-w-0">
          <div className="bg-[#17120d]/90 border border-[#c49856]/35 rounded-xl px-2.5 py-1.5 md:px-3 md:py-2 flex flex-wrap items-center justify-end gap-x-2.5 md:gap-x-3 gap-y-1 tabular-nums">
            <div className="flex items-center gap-1" title="سلامتی">
              <Heart className="w-3 h-3 md:w-3.5 md:h-3.5 text-[#e35d52] shrink-0" />
              <div className="w-10 sm:w-14 md:w-16 h-1.5 md:h-2 bg-[#2b2219] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#d94d42]"
                  style={{ width: `${(hud.health / hud.maxHealth) * 100}%` }}
                />
              </div>
              <span className="text-[10px] md:text-[11px] text-[#f2e4ce]">{hud.health}</span>
            </div>
            <div className="flex items-center gap-1" title="سیری و انرژی">
              <Utensils
                className={`w-3 h-3 md:w-3.5 md:h-3.5 shrink-0 ${
                  hud.satiety < 25 ? 'text-[#f87171]' : 'text-[#f2b850]'
                }`}
              />
              <div className="w-10 sm:w-14 md:w-16 h-1.5 md:h-2 bg-[#2b2219] rounded-full overflow-hidden">
                <div
                  className={`h-full ${
                    hud.satiety < 25 ? 'bg-[#ef4444]' : 'bg-[#e09f3e]'
                  }`}
                  style={{ width: `${(hud.satiety / hud.maxSatiety) * 100}%` }}
                />
              </div>
              <span className="text-[10px] md:text-[11px] text-[#f2e4ce]">{hud.satiety}</span>
            </div>
            <div className="flex items-center gap-1" title="استقامت">
              <Zap className="w-3 h-3 md:w-3.5 md:h-3.5 text-[#35b9d9] shrink-0" />
              <div className="w-9 sm:w-12 md:w-14 h-1.5 md:h-2 bg-[#2b2219] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#24a9c9]"
                  style={{ width: `${(hud.stamina / hud.maxStamina) * 100}%` }}
                />
              </div>
            </div>
            {hud.isSheltered && (
              <span className="flex items-center gap-1 px-1.5 py-0.5 rounded bg-[#12332c] border border-[#34d399]/40 text-[10px] text-[#a7f3d0]">
                <ShieldCheck className="w-3 h-3 shrink-0" />
                <span className="hidden sm:inline">سرپناه امن</span>
              </span>
            )}
            {(inventory.food ?? 0) > 0 && (hud.satiety < 92 || hud.health < 95) && (
              <button
                onClick={onQuickEatFood}
                title="مصرف سریع نان و خرما (F)"
                className="pointer-events-auto min-h-[28px] flex items-center gap-1 px-2 py-0.5 rounded bg-[#9a5f1f] hover:bg-[#b57228] text-white text-[10px] font-bold cursor-pointer transition-colors"
              >
                <Utensils className="w-2.5 h-2.5 shrink-0" />
                <span>[F] خوراک ({inventory.food})</span>
              </button>
            )}
          </div>

          <button
            onClick={() => onOpenModal('missions')}
            className="pointer-events-auto w-full sm:w-auto text-right bg-[#17120d]/90 hover:bg-[#231b13] border border-[#c49856]/35 rounded-xl px-2.5 py-1.5 md:px-3.5 md:py-2 cursor-pointer transition-colors"
          >
            <div className="flex items-center justify-between gap-2 text-[11px] md:text-xs font-bold text-[#e6c075]">
              <span className="truncate">{activeMission.titleFa}</span>
              <span className="tabular-nums text-[#37d1c8] shrink-0">
                {activeProgress.completedStepIds.length}/{activeMission.steps.length}
              </span>
            </div>
            <p className="text-[10px] md:text-[11px] text-[#dfd1ba] mt-0.5 truncate max-w-[44vw] sm:max-w-[260px]">
              {nextStep ? nextStep.textFa : 'تمام گام‌ها تکمیل شد!'}
            </p>
          </button>
        </div>
      </div>

      {/* Center Reticle + Context Interaction Prompt + Toast */}
      <div className="relative flex-1 min-h-0 flex flex-col items-center justify-center px-2">
        {/* Toast notification */}
        {toast && (
          <div
            className={`absolute top-2 md:top-4 px-3.5 py-2 rounded-xl border text-[11px] sm:text-xs md:text-sm font-medium shadow-lg max-w-[min(28rem,calc(100vw-1.5rem))] text-center ${
              toast.tone === 'warning'
                ? 'bg-[#3b1b18]/95 border-[#e06558] text-[#ffd7d2]'
                : toast.tone === 'success'
                  ? 'bg-[#123331]/95 border-[#29c7be] text-[#d5faf7]'
                  : 'bg-[#1c1610]/95 border-[#c49856]/60 text-[#f5e8d0]'
            }`}
          >
            {toast.text}
          </div>
        )}

        {/* Active Documentation Mode Banner */}
        {hud.documentationMode && (
          <div className="mb-2.5 px-3 py-1.5 rounded-xl bg-[#0e2e36]/95 border border-[#22d3ee]/70 text-[#cffafe] text-[11px] md:text-xs font-semibold flex items-center gap-2 shadow-md max-w-[calc(100vw-2rem)] text-center">
            <FileSearch className="w-4 h-4 text-[#22d3ee] shrink-0" />
            <span>حالت مستندنگاری فعال — روی بلوک آسیب‌دیده کلیک یا E بزنید (C برای خروج)</span>
          </div>
        )}

        {/* Crosshair reticle */}
        <div className="w-4 h-4 flex items-center justify-center">
          <div
            className={`w-1.5 h-1.5 rounded-full border ${
              hud.targetMismatchInfo
                ? 'bg-[#f43f5e] border-white'
                : hud.targetHeritageStatus === 'undocumented'
                  ? 'bg-[#f59e0b] border-white'
                  : hud.targetHeritageStatus === 'documented'
                    ? 'bg-[#22d3ee] border-white'
                    : hud.targetHeritageStatus === 'restored'
                      ? 'bg-[#34d399] border-white'
                      : hud.targetEarthenInfo?.status === 'eroded'
                        ? 'bg-[#ef4444] border-white'
                        : hud.targetEarthenInfo?.status === 'needs_coat'
                          ? 'bg-[#f59e0b] border-white'
                          : hud.targetEarthenInfo?.status === 'protected_coat'
                            ? 'bg-[#34d399] border-white'
                            : hud.targetBlockProtected
                              ? 'bg-[#e35d52] border-white'
                              : hud.targetBlockId
                                ? 'bg-[#f4c96b] border-[#1b150e]'
                                : 'bg-white/75 border-black/50'
            }`}
          />
        </div>

        {/* Targeted Mismatched Block Indicator */}
        {hud.targetMismatchInfo && !hud.targetHeritageStatus && (
          <div className="mt-2 px-3 py-1.5 rounded-xl border text-[11px] max-w-[min(20rem,calc(100vw-2rem))] text-center shadow-md bg-[#36111b]/95 border-[#f43f5e]/80 text-[#ffe4e6]">
            <div className="font-bold flex items-center justify-center gap-1.5 text-[#fda4af]">
              <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
              <span>مداخله ناهمخوان — نیازمند اصلاح اصالت</span>
            </div>
            <div className="text-[10px] opacity-90 mt-0.5 truncate">
              {hud.targetMismatchInfo.titleFa} ({hud.targetMismatchInfo.eraFa})
            </div>
            <div className="text-[10px] text-[#fecdd3] mt-0.5 truncate">
              مصالح فعلی:{' '}
              {ITEMS[hud.targetMismatchInfo.usedItemId]?.nameFa ?? hud.targetMismatchInfo.usedItemId}
            </div>
            <div className="text-[10px] text-[#86efac] mt-0.5 truncate">
              اصلاح با:{' '}
              {hud.targetMismatchInfo.expectedMaterials
                .slice(0, 3)
                .map((id) => ITEMS[id]?.nameFa ?? id)
                .join(' یا ')}
            </div>
            {!mobileControlsVisible && (
              <p className="hidden sm:block text-[10px] leading-4 text-[#fecdd3]/90 mt-1 border-t border-white/10 pt-1">
                {AUTHENTICITY_CULTURAL_BRIDGE_FA}
              </p>
            )}
          </div>
        )}

        {/* Targeted Heritage Block Status Indicator */}
        {hud.targetHeritageStatus && hud.targetHeritageInfo && (
          <div
            className={`mt-2 px-3 py-1.5 rounded-xl border text-[11px] max-w-[min(20rem,calc(100vw-2rem))] text-center shadow-md ${
              hud.targetHeritageStatus === 'undocumented'
                ? 'bg-[#2e1e08]/95 border-[#f59e0b]/75 text-[#fde68a]'
                : hud.targetHeritageStatus === 'documented'
                  ? 'bg-[#0b2a33]/95 border-[#22d3ee]/75 text-[#cffafe]'
                  : 'bg-[#0c2920]/95 border-[#34d399]/75 text-[#d1fae5]'
            }`}
          >
            <div className="font-bold flex items-center justify-center gap-1.5">
              <ClipboardCheck className="w-3.5 h-3.5 shrink-0" />
              <span>
                {hud.targetHeritageStatus === 'undocumented'
                  ? 'نیازمند مستندنگاری'
                  : hud.targetHeritageStatus === 'documented'
                    ? 'مستندسازی‌شده — آماده مرمت'
                    : 'مرمت‌شده و پایش‌شده'}
              </span>
            </div>
            <div className="text-[10px] opacity-90 mt-0.5 truncate">
              {hud.targetHeritageInfo.titleFa}
            </div>
            {hud.targetHeritageStatus === 'documented' && (
              <div className="text-[10px] text-[#67e8f9] mt-0.5 truncate">
                مصالح سازگار:{' '}
                {hud.targetHeritageInfo.recommendedMaterials
                  .map((id) => ITEMS[id]?.nameFa ?? id)
                  .join(' یا ')}
              </div>
            )}
          </div>
        )}

        {/* Targeted Vulnerable Earthen (Mudbrick / Kahgel) Block Status */}
        {hud.targetEarthenInfo && !hud.targetHeritageStatus && (
          <div
            className={`mt-2 px-3 py-1.5 rounded-xl border text-[11px] max-w-[min(20rem,calc(100vw-2rem))] text-center shadow-md ${
              hud.targetEarthenInfo.status === 'eroded'
                ? 'bg-[#361614]/95 border-[#ef4444]/75 text-[#fecaca]'
                : hud.targetEarthenInfo.status === 'needs_coat'
                  ? 'bg-[#2e2009]/95 border-[#f59e0b]/75 text-[#fde68a]'
                  : 'bg-[#0c2920]/95 border-[#34d399]/75 text-[#d1fae5]'
            }`}
          >
            <div className="font-bold flex items-center justify-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
              <span>{getEarthenStatusLabelFa(hud.targetEarthenInfo.status)}</span>
            </div>
            <div className="text-[10px] opacity-90 mt-0.5">
              {hud.targetEarthenInfo.status === 'protected_coat'
                ? `دوام حفاظتی اندود: ${hud.targetEarthenInfo.coatDurability} فصل اقلیمی`
                : hud.targetEarthenInfo.status === 'eroded'
                  ? 'فرسوده — نیازمند ۲× کاهگل یا ۱× بسته مرمت (E یا راست‌کلیک)'
                  : 'پیشگیری پیش از بارش — ۱× اندود کاهگل (E یا راست‌کلیک)'}
            </div>
            {!mobileControlsVisible && (
              <p className="hidden sm:block text-[10px] leading-4 text-[#e7dcc7]/90 mt-1 border-t border-white/10 pt-1">
                {KAHGEL_CULTURAL_BRIDGE_FA}
              </p>
            )}
          </div>
        )}

        {/* Protected Heritage indicator when aiming at standard monument */}
        {hud.targetBlockProtected && !hud.targetHeritageStatus && !hud.targetEarthenInfo && (
          <div className="mt-2 px-2.5 py-1 rounded-lg bg-[#381917]/90 border border-[#e35d52]/60 text-[11px] text-[#ffd6d1] flex items-center gap-1.5">
            <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
            <span>اثر تاریخی حفاظت‌شده</span>
          </div>
        )}

        {/* Nearest Interaction Prompt [E] */}
        {hud.nearestInteraction && (
          <button
            onClick={onInteractClick}
            className="pointer-events-auto mt-2.5 min-h-[44px] flex items-center gap-2.5 px-3.5 sm:px-4 py-2 rounded-xl bg-[#162726]/95 hover:bg-[#1c3634] border border-[#25c4bc] text-[#ebfbfa] shadow-lg cursor-pointer transition-colors max-w-[min(20rem,calc(100vw-2rem))]"
          >
            <span className="px-2 py-0.5 rounded bg-[#1fb8b0] text-[#0c1a19] font-bold text-xs shrink-0">
              E
            </span>
            <div className="text-right min-w-0">
              <div className="text-xs font-bold truncate">{hud.nearestInteraction.titleFa}</div>
              <div className="text-[10px] text-[#9ee8e4] truncate">{hud.nearestInteraction.subtitleFa}</div>
            </div>
          </button>
        )}
      </div>

      {/* Bottom Dock: Zone Profile + Selected Block Label + 9-Slot Hotbar + Quick Action Menus */}
      <div className="flex flex-col items-center gap-1.5 md:gap-2 shrink-0">
        {(selectedItemId === 'reversible_ramp' || selectedItemId === 'tactile_audio_station') &&
          !mobileControlsVisible && (
            <div className="hidden sm:block px-3 py-1 rounded-lg bg-[#10252b]/92 border border-[#2dd4bf]/45 text-[10px] text-[#ccfbf1] max-w-[calc(100vw-1.5rem)] md:max-w-lg text-center">
              {ACCESSIBILITY_CULTURAL_BRIDGE_FA}
            </div>
          )}

        {hud.targetZoneProfile && (
          <div className="px-2.5 py-1 rounded-lg bg-[#161c22]/90 border border-[#37d1c8]/30 text-[10px] text-[#bfe9e6] max-w-[calc(100vw-1.5rem)] md:max-w-md truncate">
            <span className="text-[#37d1c8] font-bold">پروفایل اصالت ({hud.targetZoneProfile.eraFa}): </span>
            <span>
              {hud.targetZoneProfile.authenticMaterials
                .slice(0, 4)
                .map((id) => ITEMS[id]?.nameFa ?? id)
                .join(' · ')}
            </span>
          </div>
        )}

        {selectedItem && (
          <div className="px-2.5 py-0.5 md:px-3 md:py-1 rounded-lg bg-[#17120d]/90 border border-[#c49856]/30 text-[11px] md:text-xs text-[#f2e4ce] tabular-nums max-w-[calc(100vw-1.5rem)] truncate [@media(max-height:500px)]:hidden md:block">
            <span>{selectedItem.nameFa}</span>
            <span className="mx-1.5 text-[#8f7b5d]">·</span>
            <span className={selectedQty > 0 ? 'text-[#37d1c8]' : 'text-[#e35d52]'}>
              موجودی: {selectedQty}
            </span>
          </div>
        )}

        {/* Hotbar: Single compact horizontal row */}
        <div className="pointer-events-auto flex items-center gap-1 sm:gap-1.5 p-1 sm:p-1.5 rounded-xl bg-[#17120d]/95 border border-[#c49856]/40 shadow-xl max-w-[calc(100vw-1rem)] overflow-x-auto heritage-scroll-x">
          {hotbar.map((itemId, idx) => {
            const def = ITEMS[itemId];
            const qty = inventory[itemId] ?? 0;
            const active = idx === selectedSlot;
            return (
              <button
                key={`${itemId}_${idx}`}
                onClick={() => onSelectSlot(idx)}
                title={def?.nameFa}
                className={`relative w-8 h-8 sm:w-10 sm:h-10 md:w-11 md:h-11 [@media(max-height:500px)]:w-8 [@media(max-height:500px)]:h-8 rounded-lg flex flex-col items-center justify-center shrink-0 cursor-pointer transition-transform ${
                  active
                    ? 'bg-[#2e2419] border-2 border-[#25c4bc] -translate-y-0.5'
                    : 'bg-[#221a12] border border-[#c49856]/20 hover:border-[#c49856]/55'
                }`}
              >
                <span className="hidden sm:block absolute top-0.5 right-1 text-[9px] text-[#a99473] tabular-nums">
                  {idx + 1}
                </span>
                <span
                  className="w-4 h-4 sm:w-5 sm:h-5 rounded-sm border border-black/35 shadow-inner"
                  style={{
                    backgroundColor: def?.colorHex ?? '#888',
                    opacity: qty > 0 ? 1 : 0.3,
                  }}
                />
                <span className="text-[9px] sm:text-[10px] font-bold text-[#f4ead8] leading-none mt-0.5 tabular-nums">
                  {qty}
                </span>
              </button>
            );
          })}
        </div>

        {/* Desktop Menu Dock */}
        <div className="pointer-events-auto hidden md:flex [@media(max-height:500px)]:hidden flex-wrap items-center justify-center gap-1.5 bg-[#17120d]/92 border border-[#c49856]/30 rounded-xl px-2.5 py-1.5">
          <HudDockBtn
            icon={<FileSearch className="w-3.5 h-3.5" />}
            label="مستندنگاری (C)"
            active={hud.documentationMode}
            onClick={onToggleDocumentationMode}
          />
          <HudDockBtn icon={<Backpack className="w-3.5 h-3.5" />} label="موجودی (I)" onClick={() => onOpenModal('inventory')} />
          <HudDockBtn icon={<Hammer className="w-3.5 h-3.5" />} label="ساخت‌وساز (B)" onClick={() => onOpenModal('settlement')} />
          <HudDockBtn icon={<MapIcon className="w-3.5 h-3.5" />} label="نقشه جهان (M)" onClick={() => onOpenModal('map')} />
          <HudDockBtn icon={<ScrollText className="w-3.5 h-3.5" />} label="مأموریت‌ها (Q)" onClick={() => onOpenModal('missions')} />
          <HudDockBtn icon={<BookOpen className="w-3.5 h-3.5" />} label="دانشنامه (K)" onClick={() => onOpenModal('encyclopedia')} />
          <HudDockBtn
            icon={<Eye className="w-3.5 h-3.5" />}
            label={hud.cameraMode === 'third' ? 'نمای اول‌شخص (V)' : 'نمای سوم‌شخص (V)'}
            onClick={onToggleCamera}
          />
          <HudDockBtn icon={<Pause className="w-3.5 h-3.5" />} label="توقف (Esc)" onClick={() => onOpenModal('pause')} />
        </div>

        {/* Mobile & Short-Landscape Compact Menu Dock + Drawer */}
        <div className="pointer-events-auto flex md:hidden [@media(max-height:500px)]:flex flex-col items-center gap-1.5 max-w-[calc(100vw-1rem)]">
          {mobileMenuOpen && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-1.5 rounded-xl bg-[#17120d]/95 border border-[#c49856]/40 shadow-2xl">
              <HudDockBtn
                icon={<FileSearch className="w-3.5 h-3.5" />}
                label="مستندنگاری"
                active={hud.documentationMode}
                onClick={() => {
                  setMobileMenuOpen(false);
                  onToggleDocumentationMode();
                }}
              />
              <HudDockBtn
                icon={<ScrollText className="w-3.5 h-3.5" />}
                label="مأموریت‌ها"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenModal('missions');
                }}
              />
              <HudDockBtn
                icon={<BookOpen className="w-3.5 h-3.5" />}
                label="دانشنامه"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenModal('encyclopedia');
                }}
              />
              <HudDockBtn
                icon={<Eye className="w-3.5 h-3.5" />}
                label={hud.cameraMode === 'third' ? 'اول‌شخص' : 'سوم‌شخص'}
                onClick={() => {
                  setMobileMenuOpen(false);
                  onToggleCamera();
                }}
              />
            </div>
          )}

          <div className="flex items-center gap-1 bg-[#17120d]/92 border border-[#c49856]/30 rounded-xl px-1.5 py-1 overflow-x-auto max-w-full">
            <HudDockBtn icon={<Backpack className="w-3.5 h-3.5" />} label="موجودی" onClick={() => onOpenModal('inventory')} />
            <HudDockBtn icon={<Hammer className="w-3.5 h-3.5" />} label="آبادی" onClick={() => onOpenModal('settlement')} />
            <HudDockBtn icon={<MapIcon className="w-3.5 h-3.5" />} label="نقشه" onClick={() => onOpenModal('map')} />
            <HudDockBtn
              icon={<Menu className="w-3.5 h-3.5" />}
              label="منوها"
              active={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((v) => !v)}
            />
            <HudDockBtn icon={<Pause className="w-3.5 h-3.5" />} label="توقف" onClick={() => onOpenModal('pause')} />
          </div>
        </div>
      </div>
    </div>
  );
};

const HudDockBtn: React.FC<{
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  onClick: () => void;
}> = ({ icon, label, active, onClick }) => (
  <button
    onClick={onClick}
    className={`min-h-[34px] md:min-h-[32px] flex items-center justify-center gap-1.5 px-2 md:px-2.5 py-1 rounded-lg text-[11px] font-medium cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
      active
        ? 'bg-[#0e3942] border border-[#22d3ee] text-[#cffafe]'
        : 'text-[#e9dcc4] hover:text-white hover:bg-[#2a2016]'
    }`}
  >
    <span className={active ? 'text-[#22d3ee]' : 'text-[#1fb8b0]'}>{icon}</span>
    <span>{label}</span>
  </button>
);
