import { useEffect, useState } from 'react';
import { checkLatestApk } from '../services/apkService';
export default function useApkUpdate(){
  const [latest, setLatest] = useState(null);
  useEffect(()=>{ checkLatestApk().then(setLatest); }, []);
  return { latest };
}
