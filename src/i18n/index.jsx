import React, { createContext, useContext, useState } from 'react';
import en from './en.json';
import hi from './hi.json';
import mr from './mr.json';

const resources = { en, hi, mr };
const I18nContext = createContext();

export function I18nProvider({ children, defaultLocale = 'en' }){
  const [locale, setLocale] = useState(defaultLocale);
  const t = (key) => resources[locale][key] || key;
  return (
    <I18nContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n(){
  return useContext(I18nContext);
}
