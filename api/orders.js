module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { customer, items, total } = req.body;

    if (!customer || !customer.name || !customer.email || !customer.phone || !customer.address || !customer.city) {
      return res.status(400).json({ error: 'Please fill in all required shipping details, including email.' });
    }

    const orderId = 'DBL-' + Math.floor(100000 + Math.random() * 900000);
    const itemsList = (items || [])
      .map((item) => `${item.name} x${item.qty || 1} (PKR ${Number(item.price).toLocaleString()})`)
      .join('\n');

    console.log('NEW ORDER RECEIVED:', JSON.stringify({ orderId, customer, items, total }));

    const accessKey = process.env.WEB3FORMS_KEY || '7e74d282-7d55-406a-b584-8de6fae6e7e7';

    let emailSent = false;
    try {
      const emailResponse = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          'User-Agent': 'Mozilla/5.0',
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `New DBL Tech Order: ${orderId}`,
          from_name: 'DBL Tech Store',
          'Order ID': orderId,
          'Customer Name': customer.name,
          'Customer Email': customer.email,
          Phone: customer.phone,
          Address: `${customer.address}, ${customer.city}`,
          'Payment Method': customer.paymentMethod || 'Cash on Delivery',
          Items: itemsList || 'N/A',
          Total: `PKR ${Number(total).toLocaleString()}`,
        }),
      });

      const rawText = await emailResponse.text();
      if (rawText.trim().startsWith('{')) {
        const emailResult = JSON.parse(rawText);
        if (emailResponse.ok && emailResult.success) {
          emailSent = true;
        } else {
          console.error('Web3Forms error:', emailResult);
        }
      } else {
        console.error('Web3Forms returned non-JSON (status ' + emailResponse.status + '):', rawText.slice(0, 150));
      }
    } catch (emailErr) {
      console.error('Web3Forms request failed:', emailErr.message);
    }

    return res.status(200).json({
      success: true,
      orderId,
      emailSent,
      message: 'Order confirmed and logged.',
    });
  } catch (err) {
    console.error('Order API error:', err);
    return res.status(500).json({ error: 'Server error while placing order.' });
  }
};