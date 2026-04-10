export async function checkLatestApk(){
  const res = await fetch('/apk/latest.json');
  return res.json();
}

export function downloadApk(url){ window.location.href = url; }
