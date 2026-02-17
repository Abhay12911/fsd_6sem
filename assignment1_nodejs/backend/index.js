const express = require('express');
const cors = require('cors');
const os = require('os');

const app = express();
app.use(cors());

// 1. Total Memory
app.get('/api/total-memory', (req, res) => {
  const totalMemoryBytes = os.totalmem();
  const totalMemoryMB = (totalMemoryBytes / (1024 * 1024)).toFixed(2);
  const totalMemoryGB = (totalMemoryBytes / (1024 * 1024 * 1024)).toFixed(2);
  res.json({
    title: 'Total Memory',
    bytes: totalMemoryBytes,
    megabytes: totalMemoryMB + ' MB',
    gigabytes: totalMemoryGB + ' GB',
  });
});

// 2. Free Memory
app.get('/api/free-memory', (req, res) => {
  const freeMemoryBytes = os.freemem();
  const freeMemoryMB = (freeMemoryBytes / (1024 * 1024)).toFixed(2);
  const freeMemoryGB = (freeMemoryBytes / (1024 * 1024 * 1024)).toFixed(2);
  res.json({
    title: 'Free Memory',
    bytes: freeMemoryBytes,
    megabytes: freeMemoryMB + ' MB',
    gigabytes: freeMemoryGB + ' GB',
  });
});

// 3. User Info
app.get('/api/user-info', (req, res) => {
  const userInfo = os.userInfo();
  res.json({
    title: 'User Info',
    username: userInfo.username,
    homedir: userInfo.homedir,
    shell: userInfo.shell,
    uid: userInfo.uid,
    gid: userInfo.gid,
  });
});

// 4. CPU Architecture
app.get('/api/cpu-architecture', (req, res) => {
  const cpus = os.cpus();
  res.json({
    title: 'CPU Architecture',
    architecture: os.arch(),
    platform: os.platform(),
    cpuModel: cpus[0]?.model || 'N/A',
    numberOfCores: cpus.length,
  });
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});