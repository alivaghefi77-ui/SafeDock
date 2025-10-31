const express = require('express');
const os = require('os');

const router = express.Router();

router.get('/', (req, res) => {
  const mem = process.memoryUsage();
  const memory = {
    rss: mem.rss,
    heapTotal: mem.heapTotal,
    heapUsed: mem.heapUsed,
    external: mem.external
  };

  const cpu = {
    loadAverage: os.loadavg(),
    cpuCount: os.cpus().length
  };

  const requestCount = req.app.locals.requestCount || 0;

  res.json({ memory, cpu, requestCount });
});

module.exports = router;

