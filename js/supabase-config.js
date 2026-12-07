// Shared public data store - Supabase
const SUPABASE_URL = 'https://smzbmzrvkztrrxpucekq.supabase.co';
const SUPABASE_KEY = 'sb_publishable_yj6k-2-H2tL6bXCSUpOpbQ_qlL5glcE';

async function sbFetch(table, options = {}) {
  const url = `${SUPABASE_URL}/rest/v1/${table}${options.query || ''}`;
  const res = await fetch(url, {
    method: options.method || 'GET',
    headers: {
      'apikey': SUPABASE_KEY,
      'Authorization': `Bearer ${SUPABASE_KEY}`,
      'Content-Type': 'application/json',
      'Prefer': options.prefer || 'return=representation'
    },
    body: options.body ? JSON.stringify(options.body) : undefined
  });
  if (!res.ok) {
    const err = await res.text();
    console.error('Supabase error:', err);
    throw new Error(err);
  }
  return res.json();
}
