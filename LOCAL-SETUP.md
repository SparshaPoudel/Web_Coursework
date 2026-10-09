# Run the website locally

MySQL Community Server 8.4.11 is installed in `.local/mysql-8.4.11-winx64`.
Official downloads: https://dev.mysql.com/downloads/mysql/

From this project folder, run:

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\start-local.ps1
```

Open http://127.0.0.1:5173. The API runs on port 5000 and MySQL on port 3306.
Run this command again after restarting Windows. It starts missing processes in the background.

## Database

- Database: `psr_makeovers`
- Host: `127.0.0.1`
- Port: `3306`
- Application user: `psr_app`
- Credentials: `.local/database-credentials.json`
- Application configuration: `backend/.env.local`
- Database files: `.local/mysql-data` (keep this folder to preserve your data)

The database contains 58 services from the repository's seed file.
Avoid rerunning `seedServices.js`, as it can add duplicates.

## Sign in

The existing development administrator is `admin@psrmakeovers.com`, password `admin123`.
Registration verification codes appear in `.local/backend.log`; the repository's OTP code does not send email.
Email credentials are blank in the local configuration, so notification emails are skipped.

## Logs

See `.local/backend.log`, `.local/backend-error.log`, `.local/frontend.log`, and `.local/mysql-error.log`.
Local credentials, logs, and database files are excluded from Git by the new root `.gitignore`.
