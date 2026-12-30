require('dotenv').config();
const app = require('./app');

const PORT = process.env.PORT || 5000;

if (require.main === module && !process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`🚀 MANTECH Admin Backend running on port ${PORT}`);
    console.log(`📡 Endpoints available:`);
    console.log(`   - GET http://localhost:${PORT}/api/dashboard/stats`);
    console.log(`   - GET http://localhost:${PORT}/api/dashboard/recent-projects`);
    console.log(`   - GET http://localhost:${PORT}/api/dashboard/recent-assets`);
    console.log(`   - GET http://localhost:${PORT}/api/dashboard/recent-messages`);
    console.log(`   - GET http://localhost:${PORT}/api/dashboard/overview`);
  });
}

module.exports = app;
