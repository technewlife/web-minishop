const path = require('path');
const express = require('express');
const app = express();
app.use(express.json());
// chạy ở máy: đưa luôn trang web ra tại http://localhost:3000
if (!process.env.RENDER) app.use(express.static(path.join(__dirname, '..', 'web')));

const sanPham = [
  { id: 1, ten: 'Bàn phím cơ', gia: 890000 },
  { id: 2, ten: 'Chuột không dây', gia: 350000 },
  { id: 3, ten: 'Tai nghe', gia: 590000 },
];
const donHang = [];

// cho web ở địa chỉ khác được gọi sang
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', 'https://web-minishop.vercel.app');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  next();
});

app.get('/api/san-pham', (req, res) => res.json(sanPham));
app.get('/api/don-hang', (req, res) => res.json(donHang));
app.post('/api/don-hang', (req, res) => {
  if (!req.body?.sanPhamId) return res.status(400).json({ loi: 'Thiếu sanPhamId' });
  const don = { id: donHang.length + 1, sanPhamId: req.body.sanPhamId, luc: new Date().toISOString() };
  donHang.push(don);
  console.log('Đơn mới:', don);
  res.status(201).json(don);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, '0.0.0.0'); // nhận khách trên mọi đường mạng của máy
