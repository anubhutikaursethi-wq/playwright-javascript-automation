export function futureDateValue(daysAhead = 7) {
    const date = new Date();
    date.setDate(date.getDate() + daysAhead);   // shift N days into the future
  
    const pad = (n) => String(n).padStart(2, '0');
    const yyyy = date.getFullYear();
    const mm   = pad(date.getMonth() + 1);       // months are 0-indexed
    const dd   = pad(date.getDate());
    const hh   = pad(date.getHours());
    const min  = pad(date.getMinutes());
  
    return `${yyyy}-${mm}-${dd}T${hh}:${min}`;    // e.g. "2026-06-09T13:04"
  }