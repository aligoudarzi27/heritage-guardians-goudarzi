import { ArrowUp, FileSearch, Hand, Hammer, Pickaxe } from 'lucide-react';
import React, { useRef, useState } from 'react';

interface MobileControlsProps {
  onMoveChange: (x: number, y: number) => void;
  onLookDelta: (dx: number, dy: number) => void;
  onJump: () => void;
  onBreak: () => void;
  onPlace: () => void;
  onInteract: () => void;
  onToggleDocumentation: () => void;
  documentationMode: boolean;
  hasInteractable: boolean;
}

export const MobileControls: React.FC<MobileControlsProps> = ({
  onMoveChange,
  onLookDelta,
  onJump,
  onBreak,
  onPlace,
  onInteract,
  onToggleDocumentation,
  documentationMode,
  hasInteractable,
}) => {
  const [knob, setKnob] = useState({ x: 0, y: 0 });
  const stickRef = useRef<HTMLDivElement>(null);
  const stickTouchId = useRef<number | null>(null);
  const lookTouchRef = useRef<{ id: number; x: number; y: number } | null>(null);

  const updateStick = (clientX: number, clientY: number) => {
    const el = stickRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const maxR = rect.width * 0.38;
    let dx = clientX - cx;
    let dy = clientY - cy;
    const dist = Math.hypot(dx, dy);
    if (dist > maxR) {
      dx = (dx / dist) * maxR;
      dy = (dy / dist) * maxR;
    }
    setKnob({ x: dx, y: dy });
    // Note: forward is -dy in screen coords
    onMoveChange(dx / maxR, -dy / maxR);
  };

  const resetStick = () => {
    stickTouchId.current = null;
    setKnob({ x: 0, y: 0 });
    onMoveChange(0, 0);
  };

  const clearLookTouch = (changedTouches: React.TouchList) => {
    const activeLook = lookTouchRef.current;
    if (!activeLook) return;
    for (let i = 0; i < changedTouches.length; i++) {
      if (changedTouches[i].identifier === activeLook.id) {
        lookTouchRef.current = null;
      }
    }
  };

  return (
    <>
      {/* Touch look pad sits at z-10 BELOW GameHUD (z-20) so centered HUD buttons stay clickable */}
      <div
        className="fixed inset-0 z-10 pointer-events-auto touch-none"
        onTouchStart={(e) => {
          const t = e.changedTouches[0];
          if (t && lookTouchRef.current === null) {
            lookTouchRef.current = { id: t.identifier, x: t.clientX, y: t.clientY };
          }
        }}
        onTouchMove={(e) => {
          if (!lookTouchRef.current) return;
          for (let i = 0; i < e.changedTouches.length; i++) {
            const t = e.changedTouches[i];
            if (t.identifier === lookTouchRef.current.id) {
              const dx = t.clientX - lookTouchRef.current.x;
              const dy = t.clientY - lookTouchRef.current.y;
              lookTouchRef.current.x = t.clientX;
              lookTouchRef.current.y = t.clientY;
              onLookDelta(dx, dy);
            }
          }
        }}
        onTouchEnd={(e) => clearLookTouch(e.changedTouches)}
        onTouchCancel={(e) => clearLookTouch(e.changedTouches)}
      />

      {/* Joystick & Action Cluster sit at z-25 on outer edges above/beside compact HUD dock */}
      <div className="fixed inset-0 z-25 pointer-events-none select-none">
        {/* Virtual Movement Joystick (bottom-left edge, safe-area aware) */}
        <div
          ref={stickRef}
          className="pointer-events-auto fixed left-[max(0.75rem,env(safe-area-inset-left))] bottom-[calc(7rem+env(safe-area-inset-bottom))] sm:[@media(max-height:500px)]:bottom-[max(0.75rem,env(safe-area-inset-bottom))] w-24 h-24 sm:w-28 sm:h-28 [@media(max-height:500px)]:w-22 [@media(max-height:500px)]:h-22 rounded-full bg-[#17120d]/78 border-2 border-[#c49856]/55 flex items-center justify-center touch-none shadow-lg"
          onTouchStart={(e) => {
            const t = e.changedTouches[0];
            if (t) {
              stickTouchId.current = t.identifier;
              updateStick(t.clientX, t.clientY);
            }
          }}
          onTouchMove={(e) => {
            for (let i = 0; i < e.changedTouches.length; i++) {
              const t = e.changedTouches[i];
              if (t.identifier === stickTouchId.current) {
                updateStick(t.clientX, t.clientY);
              }
            }
          }}
          onTouchEnd={resetStick}
          onTouchCancel={resetStick}
        >
          <div
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#149490] border border-white/40 shadow-md pointer-events-none"
            style={{ transform: `translate(${knob.x}px, ${knob.y}px)` }}
          />
        </div>

        {/* Action Buttons (bottom-right edge, safe-area aware) */}
        <div
          className="pointer-events-auto fixed right-[max(0.75rem,env(safe-area-inset-right))] bottom-[calc(7rem+env(safe-area-inset-bottom))] sm:[@media(max-height:500px)]:bottom-[max(0.75rem,env(safe-area-inset-bottom))] flex flex-col items-end gap-2 touch-none"
        >
          <button
            onTouchStart={(e) => {
              e.preventDefault();
              onToggleDocumentation();
            }}
            onClick={onToggleDocumentation}
            className={`min-h-[38px] px-3 py-1.5 rounded-xl border flex items-center gap-1.5 text-[11px] font-bold shadow-lg cursor-pointer touch-none ${
              documentationMode
                ? 'bg-[#0e7490] border-[#67e8f9] text-white'
                : 'bg-[#17120d]/90 border-[#c49856]/55 text-[#f5e7ce]'
            }`}
          >
            <FileSearch className="w-4 h-4 shrink-0" />
            <span>{documentationMode ? 'مستندنگاری: فعال' : 'مستندنگاری'}</span>
          </button>

          <div className="grid grid-cols-2 gap-2">
            <button
              onTouchStart={(e) => {
                e.preventDefault();
                onBreak();
              }}
              onClick={onBreak}
              className="w-12 h-12 sm:w-[52px] sm:h-[52px] [@media(max-height:500px)]:w-11 [@media(max-height:500px)]:h-11 rounded-full bg-[#8f382e]/92 border border-[#f08b7d]/60 text-white flex flex-col items-center justify-center text-[10px] font-bold shadow-lg cursor-pointer touch-none"
            >
              <Pickaxe className="w-4 h-4 sm:w-5 sm:h-5" />
              <span>استخراج</span>
            </button>

            <button
              onTouchStart={(e) => {
                e.preventDefault();
                onPlace();
              }}
              onClick={onPlace}
              className="w-12 h-12 sm:w-[52px] sm:h-[52px] [@media(max-height:500px)]:w-11 [@media(max-height:500px)]:h-11 rounded-full bg-[#149490]/92 border border-[#5be6df]/60 text-white flex flex-col items-center justify-center text-[10px] font-bold shadow-lg cursor-pointer touch-none"
            >
              <Hammer className="w-4 h-4 sm:w-5 sm:h-5" />
              <span>چیدن</span>
            </button>

            <button
              onTouchStart={(e) => {
                e.preventDefault();
                onJump();
              }}
              onClick={onJump}
              className="w-12 h-12 sm:w-[52px] sm:h-[52px] [@media(max-height:500px)]:w-11 [@media(max-height:500px)]:h-11 rounded-full bg-[#2b2118]/92 border border-[#c49856]/60 text-[#f5e7ce] flex flex-col items-center justify-center text-[10px] font-bold shadow-lg cursor-pointer touch-none"
            >
              <ArrowUp className="w-4 h-4 sm:w-5 sm:h-5" />
              <span>پرش</span>
            </button>

            <button
              onTouchStart={(e) => {
                e.preventDefault();
                onInteract();
              }}
              onClick={onInteract}
              disabled={!hasInteractable}
              className={`w-12 h-12 sm:w-[52px] sm:h-[52px] [@media(max-height:500px)]:w-11 [@media(max-height:500px)]:h-11 rounded-full border flex flex-col items-center justify-center text-[10px] font-bold shadow-lg cursor-pointer touch-none ${
                hasInteractable
                  ? 'bg-[#c9953b] border-[#ffdf99] text-[#1a130b]'
                  : 'bg-[#201912]/75 border-[#c49856]/25 text-[#8a7a62]'
              }`}
            >
              <Hand className="w-4 h-4 sm:w-5 sm:h-5" />
              <span>تعامل</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
};
