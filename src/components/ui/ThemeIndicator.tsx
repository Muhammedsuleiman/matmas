import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Palette, Pause, Play, ChevronLeft, ChevronRight } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';
import { THEMES } from '../../themes';

const THEME_COLORS: string[] = ['#E4CBAE', '#FF8058', '#FFD5DC', '#CC4878', '#FFD0BE'];

export default function ThemeIndicator() {
  const { currentTheme, themeName, setTheme, nextTheme, isCycling, toggleCycling } = useTheme();
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="fixed bottom-24 right-4 z-50 flex flex-col items-end gap-2">
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="bg-white rounded-2xl shadow-xl p-4 w-56"
          >
            <p className="text-xs font-semibold text-bark-700 mb-3 uppercase tracking-wide">Themes</p>
            <div className="space-y-1.5">
              {THEMES.map((theme, i) => (
                <button
                  key={theme.name}
                  onClick={() => { setTheme(i); }}
                  className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-left transition-all text-sm ${
                    currentTheme === i
                      ? 'bg-bark-800 text-white'
                      : 'hover:bg-bark-50 text-bark-700'
                  }`}
                >
                  <div
                    className="w-4 h-4 rounded-full flex-shrink-0 border border-bark-200"
                    style={{ backgroundColor: THEME_COLORS[i] }}
                  />
                  <span className="font-medium">{theme.name}</span>
                </button>
              ))}
            </div>
            <div className="mt-3 pt-3 border-t border-bark-100 flex items-center gap-2">
              <button
                onClick={toggleCycling}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-bark-600 hover:bg-bark-50 transition-colors"
              >
                {isCycling ? <Pause size={12} /> : <Play size={12} />}
                {isCycling ? 'Pause' : 'Play'}
              </button>
              <button
                onClick={nextTheme}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-bark-600 hover:bg-bark-50 transition-colors"
              >
                <ChevronRight size={12} />
                Next
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setExpanded(!expanded)}
        className="w-12 h-12 rounded-full bg-bark-800 text-white shadow-lg flex items-center justify-center hover:bg-bark-700 transition-colors"
      >
        <Palette size={20} />
      </motion.button>
    </div>
  );
}
