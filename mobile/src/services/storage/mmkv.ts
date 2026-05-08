import { MMKV } from 'react-native-mmkv';

// MMKV is a fast, synchronous key-value store backed by native storage.
// For chat apps this is useful for small, frequently read values (session,
// feature flags, last-seen cursors) without bridge-heavy async storage calls.
export const storage = new MMKV();
