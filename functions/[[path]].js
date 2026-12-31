export function onRequest() {
  return new Response(null, {
    status: 301,
    headers: {
      Location: 'https://tools.monroes.space/merge',
      'Strict-Transport-Security': 'max-age=31536000',
      'Cache-Control': 'public, max-age=3600'
    }
  });
}
