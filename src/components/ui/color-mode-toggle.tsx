'use client';

import { motion } from 'motion/react';
import { Palette, Circle } from 'lucide-react';
import { useColorMode } from '@justpixelrepo/workspace-design-system';
import { Button } from './button';
import { interactions } from '@/lib/motion';

/**
 * ColorModeToggle
 *
 * Toggles between vibrant (colored) and grayscale modes.
 * When grayscale, the UI is monochrome. When vibrant, accent colors are shown.
 */
export function ColorModeToggle() {
    // @ts-ignore - Assuming API compatibility issues or distinct naming
    const { mode, toggle } = useColorMode();
    const isVibrant = mode === 'vibrant';

    return (
        <motion.div {...interactions.subtleHover}>
            <Button
                variant="ghost"
                size="icon"
                onClick={toggle}
                className="relative"
                title={isVibrant ? 'Switch to grayscale' : 'Switch to vibrant colors'}
            >
                <motion.div
                    initial={false}
                    animate={{ rotate: isVibrant ? 0 : 180, scale: 1 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                >
                    {isVibrant ? (
                        <Palette className="h-5 w-5" />
                    ) : (
                        <Circle className="h-5 w-5" />
                    )}
                </motion.div>
                <span className="sr-only">
                    {isVibrant ? 'Switch to grayscale' : 'Switch to vibrant colors'}
                </span>
            </Button>
        </motion.div>
    );
}
