import { useSyncExternalStore } from 'react';

const never = () => () => {};

/** False in the built HTML, true once the scripts run: a control that needs them shows only then. */
export const useReady = () => useSyncExternalStore(never, () => true, () => false);
