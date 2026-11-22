import { createContext } from 'solid-js';

import { degradedI18n } from './degradedI18n';
import type { I18nContextValue } from './types';

export const I18nContext = createContext<I18nContextValue>(degradedI18n);
