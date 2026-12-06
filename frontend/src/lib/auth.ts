// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
const TOKEN_KEY = "zfundpilot_token"

export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY)
}

export function setToken(token: string): void {
  localStorage.setItem(TOKEN_KEY, token)
}

export function clearToken(): void {
  localStorage.removeItem(TOKEN_KEY)
}
