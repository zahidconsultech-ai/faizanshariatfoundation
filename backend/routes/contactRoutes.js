import express from 'express';

const router = express.Router();

router.post('/', (req, res) => {
  const name = String(req.body.name || '').trim();
  const phone = String(req.body.phone || '').trim();
  const message = String(req.body.message || '').trim();

  if (!name || !phone || !message) {
    return res.status(400).json({ message: 'Name, phone, and message are required' });
  }

  // Generate reference ID for instant confirmation & optional WhatsApp follow-up
  const ref = `MSG-${Date.now().toString(36).toUpperCase().slice(-6)}`;
  return res.status(201).json({
    referenceId: ref,
    message: 'آپ کا پیغام موصول ہو گیا ہے، فوری جواب کے لیے واٹس ایپ پر رابطہ فرمائیں۔',
  });
});

export default router;
