import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface AnimationState {
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  play: () => void;
  pause: () => void;
  reset: () => void;
  setTime: (time: number) => void;
  setDuration: (duration: number) => void;
}

export const useAnimationStore = create<AnimationState>()(
  persist(
    (set) => ({
      isPlaying: false,
      currentTime: 0,
      duration: 10000, // 默认10秒
      play: () => set({ isPlaying: true }),
      pause: () => set({ isPlaying: false }),
      reset: () => set({ currentTime: 0, isPlaying: false }),
      setTime: (time) => set({ currentTime: time }),
      setDuration: (duration) => set({ duration }),
    }),
    {
      name: 'animation-storage',
    }
  )
);
