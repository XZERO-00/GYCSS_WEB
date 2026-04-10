import React from 'react';
import { I18nProvider } from './i18n/index';
import Home from './pages/Home';

export default function App(){
  return (
    <I18nProvider>
      <Home />
    </I18nProvider>
  );
}
