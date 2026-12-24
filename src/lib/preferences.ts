import { create } from "zustand";
import { persist } from "zustand/middleware";

/**
 * Device-local preferences. Separate from the exclusions store, whose schema is
 * deliberately nothing but a list of ids.
 */
type Preferences = {
  /**
   * Whether her toy is in the house. On by default. On deals the cards that
   * use it; off deals the ones asking whether you'd want one instead.
   */
  toysInHouse: boolean;
  /** Draw-rule instrumentation on the play screen. Off by default. */
  debugOverlay: boolean;
  setToysInHouse: (value: boolean) => void;
  setDebugOverlay: (value: boolean) => void;
};

export const usePreferences = create<Preferences>()(
  persist(
    (set) => ({
      toysInHouse: true,
      debugOverlay: false,
      setToysInHouse: (value) => set({ toysInHouse: value }),
      setDebugOverlay: (value) => set({ debugOverlay: value }),
    }),
    {
      name: "between-us-preferences",
      version: 2,
      // v1 defaulted the toy to off, so a saved "off" was never a real choice.
      migrate: (saved) => ({ ...(saved as Preferences), toysInHouse: true }),
    },
  ),
);

export function toysInHouse(): boolean {
  return usePreferences.getState().toysInHouse;
}
