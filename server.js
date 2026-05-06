const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
// Render 배포 환경에서는 process.env.PORT를 사용합니다.
const PORT = process.env.PORT || 8080;
const frontendDistPath = path.join(__dirname, 'dist');

app.use(cors());
app.use(express.json());

// 단순 테스트용 API 라우트
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: '🚀 Backend server is running normally!' });
});

app.use(express.static(frontendDistPath));

app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api')) {
    return next();
  }

  res.sendFile(path.join(frontendDistPath, 'index.html'));
});

// 서버 구동
app.listen(PORT, () => {
    console.log(`Backend server is running on http://localhost:${PORT}`);
});
