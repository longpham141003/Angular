import { createApp } from 'json-server/lib/app.js';
import { Service } from 'json-server/lib/service.js';
import fs from 'fs';

// Đọc dữ liệu từ db.json
const data = JSON.parse(fs.readFileSync('db.json', 'utf-8'));

// Tạo database object với cấu trúc mà Service yêu cầu
const db = {
  data: data,
  read: () => {},
  write: () => {}
};

const service = new Service(db);
const server = createApp(db);


// Middleware kiểm tra token
server.use((req, res, next) => {
  console.log('📨 Request:', req.method, req.url);

  // Skip auth endpoint (cho phép login)
  if (req.url.includes('/auth')) {
    console.log('🔓 Auth endpoint - no token required');
    return next();
  }

  // Kiểm tra Authorization header
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    console.log('❌ No token provided');
    return res.status(401).json({
      error: 'Unauthorized - Token required'
    });
  }

  const token = authHeader.split(' ')[1];

  // Validate fake token format
  if (!token.startsWith('fake-jwt-token-')) {
    console.log('❌ Invalid token format');
    return res.status(401).json({
      error: 'Unauthorized - Invalid token'
    });
  }

  console.log('✅ Valid token - allowing request');
  next();
});

// Start server
const PORT = 3000;
server.listen(PORT, () => {
  console.log('🚀 JSON Server with Auth running on http://localhost:3000');
});
