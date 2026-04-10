import { useEffect } from 'react';
import { trackPageView } from '../services/analyticsService';
export default function useAnalytics(page){ useEffect(()=>{ trackPageView(page); }, [page]); }
