import express from 'express';
import axios from 'axios';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('./'));

const PI_API_KEY = process.env.PI_API_KEY;
const PI_API_URL = 'https://api.minepi.com/v2';

if (!PI_API_KEY) {
  console.error("خطأ: PI_API_KEY غير موجود في متغيرات البيئة!");
}

app.get('/', (req, res) => {
  res.json({ status: 'success', message: 'Eidy Pi Server is running!' });
});

app.post('/api/approve-payment', async (req, res) => {
  const { paymentId } = req.body;
  
  try {
    const response = await axios.post(
      `${PI_API_URL}/payments/${paymentId}/approve`,
      {},
      { headers: { Authorization: `Key ${PI_API_KEY}` } }
    );
    res.json({ success: true, data: response.data });
  } catch (error) {
    console.error("خطأ في الموافقة:", error.response?.data || error.message);
    res.status(500).json({ success: false, error: 'فشل في الموافقة على الدفع' });
  }
});

app.post('/api/complete-payment', async (req, res) => {
  const { paymentId, txid } = req.body;
  
  try {
    const response = await axios.post(
      `${PI_API_URL}/payments/${paymentId}/complete`,
      { txid },
      { headers: { Authorization: `Key ${PI_API_KEY}` } }
    );
    res.json({ success: true, data: response.data });
  } catch (error) {
    console.error("خطأ في الإكمال:", error.response?.data || error.message);
    res.status(500).json({ success: false, error: 'فشل في إكمال الدفع' });
  }
});

app.post('/api/incomplete-payment', (req, res) => {
  console.log("تم استلام إشعار دفع غير مكتمل:", req.body);
  res.status(200).send('OK');
});
app.get('/validation-key.txt', (req, res) => {
  res.send('4e38041106f2c557ee9aba35978a78db014f4a948f2f0f17da9ca4a0ecacfabd411b4285a13bf2ad34874e9942d45d4c906e858167a656c1f6d164d489949310');
});
export default app;
