import { useState, useCallback, useEffect } from 'react';
import type { LineItem } from '@/utils/estimatorPricing';

export interface EstimatorState {
  // Step 2 – Property
  propertyType: string;
  projectType: string;
  windowCount: string;

  // Step 3 – Location
  suburb: string;
  postcode: string;
  state: string;
  inServiceArea: boolean | null;

  // Step 4 – Rooms
  rooms: string[];

  // Step 5 – Product selection
  selectionMode: 'know' | 'recommend' | '';
  priorities: string[];
  selectedProducts: string[];
  recommendedProducts: string[];

  // Step 6 – Window details (line items)
  lineItems: LineItem[];

  // Step 7 – Material (stored per line item)

  // Step 8 – Motorisation
  motorisationPreference: 'manual' | 'motorised' | 'smart' | '';

  // Step 9 – Photos
  photoFiles: File[];
  photoUrls: string[];

  // Step 11 – Contact
  firstName: string;
  lastName: string;
  mobile: string;
  email: string;
  address: string;
  contactSuburb: string;
  contactPostcode: string;
  preferredContact: string;
  bestTime: string;
  timeline: string;
  notes: string;
  consent: boolean;
}

const STORAGE_KEY = 'tiptop-estimator-state';

const initialState: EstimatorState = {
  propertyType: '',
  projectType: '',
  windowCount: '',
  suburb: '',
  postcode: '',
  state: 'VIC',
  inServiceArea: null,
  rooms: [],
  selectionMode: '',
  priorities: [],
  selectedProducts: [],
  recommendedProducts: [],
  lineItems: [],
  motorisationPreference: '',
  photoFiles: [],
  photoUrls: [],
  firstName: '',
  lastName: '',
  mobile: '',
  email: '',
  address: '',
  contactSuburb: '',
  contactPostcode: '',
  preferredContact: '',
  bestTime: '',
  timeline: '',
  notes: '',
  consent: false,
};

export function useEstimatorState() {
  const [currentStep, setCurrentStep] = useState(0);
  const [state, setState] = useState<EstimatorState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        // Don't restore files
        return { ...initialState, ...parsed, photoFiles: [], photoUrls: [] };
      }
    } catch { /* ignore */ }
    return initialState;
  });

  // Persist (excluding File objects)
  useEffect(() => {
    try {
      const { photoFiles, photoUrls, ...rest } = state;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(rest));
    } catch { /* ignore */ }
  }, [state]);

  const updateState = useCallback((partial: Partial<EstimatorState>) => {
    setState((prev) => ({ ...prev, ...partial }));
  }, []);

  const nextStep = useCallback(() => setCurrentStep((s) => s + 1), []);
  const prevStep = useCallback(() => setCurrentStep((s) => Math.max(0, s - 1)), []);
  const goToStep = useCallback((step: number) => setCurrentStep(step), []);

  const resetEstimator = useCallback(() => {
    setState(initialState);
    setCurrentStep(0);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  return {
    state,
    updateState,
    currentStep,
    nextStep,
    prevStep,
    goToStep,
    resetEstimator,
    totalSteps: 11,
  };
}
