import { createContext, useContext } from 'react';

export type BeachAtmosphere = 'day' | 'sunset' | 'night';

export interface BeachAtmosphereContextType {
  atmosphere: BeachAtmosphere;
  setAtmosphere: (mode: BeachAtmosphere) => void;
  isSoundOn: boolean;
  toggleSound: () => void;
  triggerSoundSplash: (intensity?: number) => void;
  triggerCorkPop: () => void;
}

export const BeachAtmosphereContext = createContext<BeachAtmosphereContextType | undefined>(undefined);

export const useBeachAtmosphere = (): BeachAtmosphereContextType => {
  const context = useContext(BeachAtmosphereContext);
  if (!context) {
    throw new Error('useBeachAtmosphere must be used within a BeachAtmosphereProvider');
  }
  return context;
};
