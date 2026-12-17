export async function api(path, body) {
  const response = await fetch('/api' + path, {
    cache: 'no-store',
    ...(body === undefined ? {} : {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    }),
  })
  const data = response.headers.get('content-type')?.includes('application/json') ? await response.json() : null
  if (path === '/session' && (data?.enabled === false || (response.ok && !data) || response.status === 404)) {
    return { enabled: false }
  }
  if (!response.ok || !data) throw new Error(data?.error || 'Le service est momentanément indisponible.')
  return data
}
