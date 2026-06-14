// Intentional sandbox-only security fixture for GitHub CodeQL/dependency-advisory smoke testing.
// Do not copy into production code.
import express from 'express';
import { exec } from 'node:child_process';

const app = express();

app.get('/sandbox-command-fixture', (req, res) => {
  const cmd = String(req.query.cmd || 'echo sandbox');
  exec(cmd, (error, stdout, stderr) => {
    if (error) {
      res.status(500).send(stderr || error.message);
      return;
    }
    res.send(stdout);
  });
});

export default app;
