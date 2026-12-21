const BASE = import.meta.env.VITE_API_BASE
const PATH = import.meta.env.VITE_API_PATH

// 共用的請求函式：統一檢查 HTTP 狀態與 API 的 success 欄位
async function request(url, options) {
  const res = await fetch(url, options)
  const json = await res.json().catch(() => null)

  if (!res.ok || !json?.success) {
    throw new Error(json?.message || `連線失敗（HTTP ${res.status}）`)
  }
  return json
}

export async function clearCart() {
  const { data } = await request(`${BASE}/v2/api/${PATH}/cart`)
  // 購物車已經是空的，就不用再送刪除請求
  if (data.carts.length === 0) return

  await request(`${BASE}/v2/api/${PATH}/carts`, { method: 'DELETE' })
}

export async function addToCart(product_id, qty) {
  await request(`${BASE}/v2/api/${PATH}/cart`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ data: { product_id, qty } }),
  })
}

export async function createOrder(user, message) {
  return request(`${BASE}/v2/api/${PATH}/order`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ data: { user, message } }),
  })
}
