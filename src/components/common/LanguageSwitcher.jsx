import React from 'react';
import { useI18n } from '../../i18n/index';
export default function LanguageSwitcher(){
  const { locale, setLocale } = useI18n();
  return (
    <select value={locale} onChange={e=>setLocale(e.target.value)}>
      <option value="en">EN</option>
      <option value="hi">HI</option>
      <option value="mr">MR</option>
    </select>
  );
}
