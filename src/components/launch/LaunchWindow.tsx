import { useState, useEffect } from "react";
import styles from "./LaunchWindow.module.css";
import { useScreenRecorder } from "../../hooks/useScreenRecorder";
import { Button } from "../ui/button";
import { motion } from "motion/react";
import {
  Circle,
  StopCircle,
  Monitor,
  GripVertical,
  Minus,
  X,
  Folder,
} from "lucide-react";
import { ModeToggle } from "@justpixelrepo/workspace-design-system";
import { SPRINGS, variants, interactions } from "@/lib/motion";
import { ContentClamp } from "../ui/content-clamp";
import { cn } from "@/lib/utils";

export function LaunchWindow() {
  const { recording, toggleRecording } = useScreenRecorder();
  const [recordingStart, setRecordingStart] = useState<number | null>(null);
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    let timer: NodeJS.Timeout | null = null;
    if (recording) {
      if (!recordingStart) setRecordingStart(Date.now());
      timer = setInterval(() => {
        if (recordingStart) {
          setElapsed(Math.floor((Date.now() - recordingStart) / 1000));
        }
      }, 1000);
    } else {
      setRecordingStart(null);
      setElapsed(0);
      if (timer) clearInterval(timer);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [recording, recordingStart]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };
  const [selectedSource, setSelectedSource] = useState("Screen");
  const [hasSelectedSource, setHasSelectedSource] = useState(false);

  useEffect(() => {
    const checkSelectedSource = async () => {
      if (window.electronAPI) {
        const source = await window.electronAPI.getSelectedSource();
        if (source) {
          setSelectedSource(source.name);
          setHasSelectedSource(true);
        } else {
          setSelectedSource("Screen");
          setHasSelectedSource(false);
        }
      }
    };

    checkSelectedSource();

    const interval = setInterval(checkSelectedSource, 500);
    return () => clearInterval(interval);
  }, []);

  const openSourceSelector = () => {
    if (window.electronAPI) {
      window.electronAPI.openSourceSelector();
    }
  };

  const openVideoFile = async () => {
    const result = await window.electronAPI.openVideoFilePicker();

    if (result.cancelled) {
      return;
    }

    if (result.success && result.path) {
      await window.electronAPI.setCurrentVideoPath(result.path);
      await window.electronAPI.switchToEditor();
    }
  };

  // IPC events for hide/close
  const sendHudOverlayHide = () => {
    if (window.electronAPI && window.electronAPI.hudOverlayHide) {
      window.electronAPI.hudOverlayHide();
    }
  };
  const sendHudOverlayClose = () => {
    if (window.electronAPI && window.electronAPI.hudOverlayClose) {
      window.electronAPI.hudOverlayClose();
    }
  };

  return (
    <div className="w-full h-full flex items-center justify-center bg-transparent">
      <motion.div
        className={cn(
          "w-full max-w-[500px] mx-auto flex items-center justify-between px-4 py-2 bg-card/80 backdrop-blur-xl rounded-lg shadow-glass border border-border",
          styles.electronDrag
        )}
        variants={variants.floatIn}
        initial="initial"
        animate="animate"
        transition={{ type: "spring", ...SPRINGS.smooth }}
      >
        <div className={cn("flex items-center gap-1", styles.electronDrag)}>
          <GripVertical size={18} className="text-muted-foreground" />
        </div>

        <motion.div {...interactions.subtleHover} className="flex-1">
          <Button
            variant="link"
            size="sm"
            className={cn(
              "gap-1 text-foreground hover:bg-transparent px-0 w-full justify-start text-xs",
              styles.electronNoDrag
            )}
            onClick={openSourceSelector}
            disabled={recording}
          >
            <Monitor size={14} className="text-foreground" />
            <ContentClamp truncateLength={6}>{selectedSource}</ContentClamp>
          </Button>
        </motion.div>

        <div className="w-px h-6 bg-border mx-2" />

        <motion.div {...interactions.subtleHover} className="flex-1">
          <Button
            variant="link"
            size="sm"
            onClick={hasSelectedSource ? toggleRecording : openSourceSelector}
            disabled={!hasSelectedSource && !recording}
            className={cn(
              "gap-1 text-foreground hover:bg-transparent px-0 w-full justify-center text-xs",
              styles.electronNoDrag
            )}
          >
            {recording ? (
              <>
                <StopCircle size={14} className="text-destructive" />
                <span className="text-destructive font-mono">{formatTime(elapsed)}</span>
              </>
            ) : (
              <>
                <Circle size={14} className={hasSelectedSource ? "text-foreground" : "text-muted-foreground"} />
                <span className={hasSelectedSource ? "text-foreground" : "text-muted-foreground"}>Record</span>
              </>
            )}
          </Button>
        </motion.div>

        <div className="w-px h-6 bg-border mx-2" />

        <motion.div {...interactions.subtleHover} className="flex-1">
          <Button
            variant="link"
            size="sm"
            onClick={openVideoFile}
            className={cn(
              "gap-1 text-foreground hover:bg-transparent px-0 w-full justify-end text-xs",
              styles.electronNoDrag,
              styles.folderButton
            )}
            disabled={recording}
          >
            <Folder size={14} className="text-foreground" />
            <span className={styles.folderText}>Open</span>
          </Button>
        </motion.div>

        {/* Separator before hide/close buttons */}
        <div className="w-px h-6 bg-border mx-2" />

        <div className={cn("flex items-center gap-1", styles.electronNoDrag)}>
          <ModeToggle />

          <motion.div {...interactions.buttonHover}>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-muted-foreground hover:text-foreground"
              title="Hide HUD"
              onClick={sendHudOverlayHide}
            >
              <Minus size={18} />
            </Button>
          </motion.div>

          <motion.div {...interactions.buttonHover}>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-muted-foreground hover:text-foreground"
              title="Close App"
              onClick={sendHudOverlayClose}
            >
              <X size={18} />
            </Button>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
