# Authentication and deployment

## Local use
Run `npm run dev` from the parent folder and open http://127.0.0.1:5173 (or http://localhost:5173). Use one hostname consistently. The frontend sends same-origin `/api` requests through the Vite proxy. Log in again after this upgrade: previous JWTs are no longer accepted. Existing users, password hashes, bookings, and roles are retained.

Authentication uses random 256-bit session IDs in HttpOnly, SameSite=Strict cookies. Only SHA-256 session hashes are stored in MySQL. Sessions expire after 30 minutes idle or eight hours total; logout deletes the server session. Password changes require the current password and revoke all sessions for that user. New passwords require at least 12 characters and at most 72 UTF-8 bytes (bcrypt's limit). Existing passwords still work; change any default or shared password, especially the existing admin account's default password, before deployment.

New deployments no longer automatically create an admin with a published password. To bootstrap an absent admin account, provide a strong `ADMIN_INITIAL_PASSWORD` in the backend environment; remove that variable after creation. It does not overwrite existing accounts.

Registration uses a cryptographic six-digit OTP with five-minute expiry and three verification attempts. Development codes are in `.local/backend.log`. Production sends codes via configured Gmail credentials and does not log them.

## Production configuration
Set backend environment variables through the hosting provider or an untracked environment file:

```
NODE_ENV=production
APP_ORIGINS=https://your-website.example
EMAIL_USER=your-mail-account
EMAIL_PASS=your-mail-app-password
EMAIL_FROM=your-mail-account
```

Keep existing DB_NAME, DB_USER, DB_PASS, and DB_HOST configuration. JWT_SECRET is no longer used by this application's authentication. Never commit passwords or environment files.

Serve the frontend over HTTPS and reverse-proxy `/api` and `/uploads` to the backend under the same website origin. Preserve the browser's Origin header. The Vite development proxy is not included in the production build. Production cookies use Secure and the __Host- prefix. APP_ORIGINS must contain exact HTTPS origins, comma-separated if necessary; wildcard origins are unsupported. API mutations require an allowed Origin and `X-PSR-Request: 1`. The shared Axios client adds this header; future API integrations must honor this contract.

The backend deliberately does not trust forwarded IP headers. Configure Express trust proxy for the exact trusted proxy topology before using per-client rate limits behind a proxy. Authentication is limited to 30 login/register/OTP requests per IP per 15 minutes. The limiter and pending OTPs currently live in process memory: use a shared Redis/database store before running multiple backend instances. MySQL sessions already persist across restarts and are shared between instances.

Existing startup code synchronizes database schemas automatically in development. Production creates missing tables without altering existing tables; use reviewed database migrations and backups for later schema changes. Schedule cleanup of expired Sessions rows for a large deployment (expired rows are also removed when issuing sessions).

These measures reduce session theft risk; continue maintaining XSS prevention, dependencies, TLS, and access controls. HttpOnly cookies do not prevent injected scripts from acting as the signed-in user.

## Verification
With the local services running:

```
node Web_Coursework/backend/tests/auth-check.cjs
npm run build
```

Run from the parent project directory. The integration check creates a temporary regular user and removes it and its sessions afterward. It checks login, protected routes, admin denial, cookie flags, hashed session persistence, cross-site write protection, logout, session expiry, password-change revocation, and rate limiting.
