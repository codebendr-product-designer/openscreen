import React from "react";
import { useTimelineContext } from "dnd-timeline";

interface Keyframe {
  id: string;
  time: number;
}

interface KeyframeMarkersProps {
  keyframes: Keyframe[];
  selectedId: string | null;
  onSelect: (id: string | null) => void;
  onDrag?: (id: string, time: number) => void;
}

const KeyframeMarkers: React.FC<KeyframeMarkersProps> = ({ keyframes, selectedId, onSelect, onDrag: _onDrag }) => {
  const { sidebarWidth, range, valueToPixels } = useTimelineContext();

  return (
    <>
      {keyframes.map(kf => {
        const offset = valueToPixels(kf.time - range.start);
        const isSelected = kf.id === selectedId;
        return (
          <div
            key={kf.id}
            className={`absolute top-8 cursor-pointer ${isSelected ? 'z-50' : 'z-40'}`}
            style={{ left: `${sidebarWidth + offset}px`, transform: 'translateX(-50%)' }}
            onPointerDown={e => {
              e.stopPropagation();
              onSelect(kf.id);
            }}
            title={`Keyframe @ ${kf.time}ms`}
          >
            {/* Hitbox */}
            <div className="p-1 -m-1">
              <div
                className={`w-2.5 h-2.5 rotate-45 border transition-all duration-150 ${isSelected
                    ? 'bg-accent-yellow border-background ring-2 ring-foreground shadow-lg scale-125'
                    : 'bg-accent-yellow/80 border-transparent hover:scale-110 hover:bg-accent-yellow hover:border-background/50'
                  }`}
                style={{
                  backgroundColor: 'hsl(var(--accent-yellow))',
                }}
              />
            </div>
          </div>
        );
      })}
    </>
  );
};

export default KeyframeMarkers;
