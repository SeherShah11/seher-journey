const { kv } = require('@vercel/kv');

const KV_KEY = 'seher_tracker_state';

module.exports = async function handler(req, res) {
  if (req.method === 'GET') {
    try {
      const data = await kv.get(KV_KEY);
      return res.status(200).json(data || {});
    } catch (e) {
      return res.status(500).json({ error: e.message });
    }
  }

  if (req.method === 'POST') {
    try {
      await kv.set(KV_KEY, req.body || {});
      return res.status(200).json({ success: true });
    } catch (e) {
      return res.status(500).json({ error: e.message });
    }
  }

  res.setHeader('Allow', 'GET, POST');
  return res.status(405).json({ error: 'Method not allowed' });
};