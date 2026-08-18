export const PAYSTACK_BASE = 'https://api.paystack.co'

export function paystackHeaders(secret?: string) {
  return {
    Authorization: `Bearer ${secret ?? process.env.PAYSTACK_SECRET_KEY}`,
    'Content-Type': 'application/json'
  }
}
