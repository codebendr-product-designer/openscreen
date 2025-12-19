import { Button } from "../ui/button";
import { Play, Pause } from "lucide-react";
import { cn } from "@/lib/utils";

interface PlaybackControlsProps {
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  onTogglePlayPause: () => void;
  onSeek: (time: number) => void;
}

export default function PlaybackControls({
  isPlaying,
  currentTime,
  duration,
  onTogglePlayPause,
  onSeek,
}: PlaybackControlsProps) {
  function formatTime(seconds: number) {
    if (!isFinite(seconds) || isNaN(seconds) || seconds < 0) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  }

  function handleSeekChange(e: React.ChangeEvent<HTMLInputElement>) {
    onSeek(parseFloat(e.target.value));
  }

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div className="flex items-center gap-2 px-1 py-0.5 rounded-full bg-muted/80 backdrop-blur-md border border-border shadow-elevation-2 transition-all duration-300 hover:bg-muted hover:border-border">
      <Button
        onClick={onTogglePlayPause}
        size="icon"
        className={cn(
          "w-8 h-8 rounded-full transition-all duration-200 border border-border shrink-0",
          isPlaying
            ? "bg-muted text-foreground hover:bg-accent"
            : "bg-primary text-primary-foreground hover:bg-primary/90 hover:scale-105 shadow-sm"
        )}
        aria-label={isPlaying ? 'Pause' : 'Play'}
      >
        {isPlaying ? (
          <Pause className="w-3.5 h-3.5 fill-current" />
        ) : (
          <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
        )}
      </Button>

      <span className="text-[9px] font-medium text-muted-foreground tabular-nums w-[30px] text-right shrink-0">
        {formatTime(currentTime)}
      </span>

      <div className="flex-1 relative h-6 flex items-center group min-w-0">
        {/* Custom Track Background */}
        <div className="absolute left-0 right-0 h-0.5 bg-foreground/10 rounded-full overflow-hidden">
          <div
            className="h-full bg-primary rounded-full transition-all duration-100 ease-linear"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Interactive Input */}
        <input
          type="range"
          min="0"
          max={duration || 100}
          value={currentTime}
          onChange={handleSeekChange}
          step="0.01"
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
        />

        {/* Custom Thumb (visual only, follows progress) */}
        <div
          className="absolute w-2.5 h-2.5 bg-background border border-primary rounded-full shadow-sm pointer-events-none group-hover:scale-125 transition-transform duration-100"
          style={{
            left: `${progress}%`,
            transform: 'translateX(-50%)'
          }}
        />
      </div>

      <span className="text-[9px] font-medium text-muted-foreground tabular-nums w-[30px] shrink-0">
        {formatTime(duration)}
      </span>
    </div>
  );
}
