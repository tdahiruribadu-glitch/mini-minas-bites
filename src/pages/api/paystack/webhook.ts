import type { NextApiRequest, NextApiResponse } from 'next'

// Placeholder Paystack webhook handler (validate with PAYSTACK_SECRET_KEY and signature)
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  // TODO: validate signature and process payment events
  console.log('Paystack webhook received', req.body)
  res.status(200).json({ received: true })
}
