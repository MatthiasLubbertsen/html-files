export default async function handler(req, res) {
  // Only allow POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const ipData = req.body;

    // Validate required fields
    if (!ipData || typeof ipData !== 'object') {
      return res.status(400).json({ error: 'Invalid request body' });
    }

    const { ip, country, city, isp, timezone } = ipData;

    if (!ip || typeof ip !== 'string') {
      return res.status(400).json({ error: 'Missing or invalid IP address' });
    }

    // Log metadata only (not sensitive data)
    console.log('Received IP data from:', country || 'unknown country');

    // In production, you might store this in a database
    // For now, we just acknowledge receipt

    // Respond with success
    return res.status(200).json({
      success: true,
      message: 'IP data received successfully',
      receivedAt: new Date().toISOString()
    });
  } catch (error) {
    console.error('Error processing request:', error.message);
    return res.status(500).json({ error: 'Internal server error' });
  }
}
