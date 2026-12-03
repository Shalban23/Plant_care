import { createContext, useContext } from 'react';

export const plantContext = createContext();

export function usePlants() {
  const ctx = useContext(plantContext);
  if (!ctx) {
    throw new Error('usePlants must be used within a PlantProvider');
  }
  return ctx;
}
