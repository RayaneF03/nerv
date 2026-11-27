const appId = '6a885653939c2342d1889696';
const query = new URLSearchParams(window.location.search);

function storedParam(name) {
  const value = query.get(name);
  if (value) {
    localStorage.setItem(`base44_${name}`, value);
    if (name === 'access_token') {
      query.delete(name);
      const cleanUrl = `${window.location.pathname}${query.toString() ? `?${query}` : ''}${window.location.hash}`;
      window.history.replaceState({}, document.title, cleanUrl);
    }
    return value;
  }
  return localStorage.getItem(`base44_${name}`);
}

if (query.get('clear_access_token') === 'true') {
  localStorage.removeItem('base44_access_token');
  localStorage.removeItem('base44_token');
}

export const appParams = {
  appId,
  token: storedParam('access_token'),
  functionsVersion: storedParam('functions_version') || 'prod',
  serverUrl: import.meta.env.DEV ? 'https://nervsicredi2026.base44.app' : '',
  appBaseUrl: storedParam('app_base_url') || 'https://app.base44.com',
};
