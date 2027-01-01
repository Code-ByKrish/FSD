const fs = require('fs');
const path = require('path');

const envPath = path.join(__dirname, '..', '.env');
if (fs.existsSync(envPath)) {
  for (const line of fs.readFileSync(envPath, 'utf8').split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const [key, ...rest] = trimmed.split('=');
    if (key && !process.env[key]) process.env[key] = rest.join('=').trim();
  }
}

console.log('Experiment 10: GitHub-Ready Project');
console.log(`Environment: ${process.env.APP_ENV || 'development'}`);
console.log(`Configured Port: ${process.env.PORT || 3010}`);
console.log('Project is clean, documented, and ready for Git version control.');
