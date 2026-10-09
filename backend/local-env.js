const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env.local') });
// Empty local mail placeholders should not hide configured mail credentials.
for (const key of ['EMAIL_USER', 'EMAIL_PASS', 'EMAIL_FROM', 'SMTP_HOST', 'SMTP_PORT']) {
  if (process.env[key] === '') delete process.env[key];
}
require('dotenv').config({ path: path.join(__dirname, '.env') });
