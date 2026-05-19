import { useEffect } from 'react';
import { bootDevRevPlug } from '../lib/devrevPlug';

/**
 * Initializes DevRev Plug on every page (mounted at app root).
 * @see https://developer.devrev.ai/sdks/web/user-identity
 */
export default function DevRevPlug() {
  useEffect(() => {
    bootDevRevPlug();
  }, []);

  return null;
}
