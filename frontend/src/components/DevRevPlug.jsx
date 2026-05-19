import { useEffect } from 'react';
import { loadDevRevPlugScript } from '../lib/devrevPlug';

/**
 * Loads and initializes the DevRev Plug chat widget (same pattern as banking demo).
 */
export default function DevRevPlug() {
  useEffect(() => {
    loadDevRevPlugScript();
  }, []);

  return null;
}
