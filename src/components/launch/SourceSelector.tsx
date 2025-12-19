import { useState, useEffect } from "react";
import { Button } from "../ui/button";
import { Check } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Card } from "../ui/card";
import styles from "./SourceSelector.module.css";
import { motion } from "motion/react";
import { SPRINGS, variants, staggerContainer } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface DesktopSource {
  id: string;
  name: string;
  thumbnail: string | null;
  display_id: string;
  appIcon: string | null;
}

export function SourceSelector() {
  const [sources, setSources] = useState<DesktopSource[]>([]);
  const [selectedSource, setSelectedSource] = useState<DesktopSource | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchSources() {
      setLoading(true);
      try {
        const rawSources = await window.electronAPI.getSources({
          types: ['screen', 'window'],
          thumbnailSize: { width: 320, height: 180 },
          fetchWindowIcons: true
        });
        setSources(
          rawSources.map(source => ({
            id: source.id,
            name:
              source.id.startsWith('window:') && source.name.includes(' — ')
                ? source.name.split(' — ')[1] || source.name
                : source.name,
            thumbnail: source.thumbnail,
            display_id: source.display_id,
            appIcon: source.appIcon
          }))
        );
      } catch (error) {
        console.error('Error loading sources:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchSources();
  }, []);

  const screenSources = sources.filter(s => s.id.startsWith('screen:'));
  const windowSources = sources.filter(s => s.id.startsWith('window:'));

  const handleSourceSelect = (source: DesktopSource) => setSelectedSource(source);
  const handleShare = async () => {
    if (selectedSource) await window.electronAPI.selectSource(selectedSource);
  };

  if (loading) {
    return (
      <div className={cn("h-full flex items-center justify-center bg-background/80", styles.glassContainer)} style={{ minHeight: '100vh' }}>
        <div className="text-center">
          <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary mx-auto mb-2" />
          <p className="text-xs text-muted-foreground">Loading sources...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={cn("min-h-screen flex flex-col items-center justify-center bg-background", styles.glassContainer)}>
      <motion.div
        className="flex-1 flex flex-col w-full max-w-xl p-0"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", ...SPRINGS.smooth }}
      >
        <Tabs defaultValue="screens" className="flex flex-col h-[320px]">
          <TabsList className="grid grid-cols-2 mb-3 bg-muted rounded-full w-full max-w-xs mx-auto">
            <TabsTrigger value="screens" className="rounded-full text-xs py-1 data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm">Screens</TabsTrigger>
            <TabsTrigger value="windows" className="rounded-full text-xs py-1 data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm">Windows</TabsTrigger>
          </TabsList>

          <TabsContent value="screens" className="flex-1 overflow-hidden">
            <motion.div
              className="grid grid-cols-2 gap-3 h-full overflow-y-auto px-2 pb-2"
              variants={staggerContainer}
              initial="initial"
              animate="animate"
            >
              {screenSources.map(source => (
                <motion.div key={source.id} variants={variants.scaleIn} layoutId={source.id}>
                  <Card
                    className={cn(
                      "cursor-pointer p-2 transition-all duration-200 hover:border-foreground/20 hover:shadow-md",
                      selectedSource?.id === source.id ? "ring-2 ring-primary border-primary" : "border-border"
                    )}
                    onClick={() => handleSourceSelect(source)}
                  >
                    <div className="relative mb-2">
                      <img
                        src={source.thumbnail || ''}
                        alt={source.name}
                        className="w-full aspect-video object-cover rounded bg-muted"
                      />
                      {selectedSource?.id === source.id && (
                        <motion.div
                          initial={{ scale: 0 }} animate={{ scale: 1 }}
                          className="absolute -top-1 -right-1"
                        >
                          <div className="w-4 h-4 bg-primary text-primary-foreground rounded-full flex items-center justify-center shadow-md">
                            <Check size={12} />
                          </div>
                        </motion.div>
                      )}
                    </div>
                    <div className="text-xs font-medium truncate text-center">{source.name}</div>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </TabsContent>

          <TabsContent value="windows" className="flex-1 overflow-hidden">
            <motion.div
              className="grid grid-cols-2 gap-3 h-full overflow-y-auto px-2 pb-2"
              variants={staggerContainer}
              initial="initial"
              animate="animate"
            >
              {windowSources.map(source => (
                <motion.div key={source.id} variants={variants.scaleIn} layoutId={source.id}>
                  <Card
                    className={cn(
                      "cursor-pointer p-2 transition-all duration-200 hover:border-foreground/20 hover:shadow-md",
                      selectedSource?.id === source.id ? "ring-2 ring-primary border-primary" : "border-border"
                    )}
                    onClick={() => handleSourceSelect(source)}
                  >
                    <div className="relative mb-2">
                      <img
                        src={source.thumbnail || ''}
                        alt={source.name}
                        className="w-full aspect-video object-cover rounded bg-muted"
                      />
                      {selectedSource?.id === source.id && (
                        <motion.div
                          initial={{ scale: 0 }} animate={{ scale: 1 }}
                          className="absolute -top-1 -right-1"
                        >
                          <div className="w-4 h-4 bg-primary text-primary-foreground rounded-full flex items-center justify-center shadow-md">
                            <Check size={12} />
                          </div>
                        </motion.div>
                      )}
                    </div>
                    <div className="flex items-center gap-2 justify-center">
                      {source.appIcon && (
                        <img
                          src={source.appIcon}
                          alt="App icon"
                          className="w-4 h-4 rounded-sm flex-shrink-0"
                        />
                      )}
                      <div className="text-xs font-medium truncate">{source.name}</div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </TabsContent>
        </Tabs>
      </motion.div>

      <motion.div
        className="border-t border-border p-4 w-full max-w-xl"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <div className="flex justify-center gap-3">
          <Button variant="outline" onClick={() => window.close()} className="min-w-[80px]">Cancel</Button>
          <Button onClick={handleShare} disabled={!selectedSource} className="min-w-[80px]">Share</Button>
        </div>
      </motion.div>
    </div>
  );
}
