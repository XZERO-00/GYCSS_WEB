import { trackEvent } from '../config/analytics';
export function trackPageView(page){ trackEvent('page_view', { page }); }
export function trackDownload(version){ trackEvent('apk_download', { version }); }
