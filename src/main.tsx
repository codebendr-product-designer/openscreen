import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ThemeProvider,
  ColorModeProvider,
  MotionModeProvider,
} from '@justpixelrepo/workspace-design-system';
import App from './App';
import './index.css';

/**
 * OpenScreen Entry Point
 *
 * Provider Hierarchy (matching Drift):
 * 1. ThemeProvider - Manages light/dark/system theme
 * 2. ColorModeProvider - Manages vibrant/grayscale color mode
 * 3. MotionModeProvider - Manages animation preferences
 */
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider defaultTheme="system" storageKey="openscreen-theme">
      <ColorModeProvider>
        <MotionModeProvider>
          <App />
        </MotionModeProvider>
      </ColorModeProvider>
    </ThemeProvider>
  </StrictMode>
);
