/**
 * The FLEXON home's businesses (D-31). `useHome()` reads them and keeps them current through `site:home`, so an
 * open home updates when an organiser saves; the two writes are the organiser editor's.
 */
import { useApiMutation, useApiQuery } from './query';

/** The four businesses in order, for the home and the editor. Public. */
export const useHome = () => useApiQuery('site', 'getHome');
/** Saves one business (organiser). Refusals: `play_status_locked`, `validation` (field `line`, `title`, `photoId`). */
export const useUpdateBusiness = () => useApiMutation('site', 'updateBusiness');
/** Puts the four businesses in a new order (organiser). */
export const useReorderBusinesses = () => useApiMutation('site', 'reorderBusinesses');
