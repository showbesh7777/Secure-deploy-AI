const path = require('path');
const dotenv = require('dotenv');

dotenv.config({ path: path.resolve(__dirname, '..', '.env') });

const appMode = (process.env.APP_MODE || 'real').toLowerCase() === 'demo' ? 'demo' : 'real';

const env = {
  appMode,
  nodeEnv: process.env.NODE_ENV || 'development',
  port: Number(process.env.PORT || 5000),
  frontendUrl: process.env.FRONTEND_URL || 'http://localhost:5173',
  backendUrl: process.env.BACKEND_URL || 'http://localhost:5000',

  jwtSecret: process.env.JWT_SECRET || '',
  jwtRefreshSecret: process.env.JWT_REFRESH_SECRET || '',
  encryptionKey: process.env.ENCRYPTION_KEY || '',
  csrfSecret: process.env.CSRF_SECRET || '',
  cookieSecure: process.env.COOKIE_SECURE === 'true',

  supabaseUrl: process.env.SUPABASE_URL || '',
  supabaseAnonKey: process.env.SUPABASE_ANON_KEY || '',
  supabaseServiceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY || '',

  githubClientId: process.env.GITHUB_CLIENT_ID || '',
  githubClientSecret: process.env.GITHUB_CLIENT_SECRET || '',
  githubCallbackUrl: process.env.GITHUB_CALLBACK_URL || 'http://localhost:5000/api/github/callback',

  aiProvider: (process.env.AI_PROVIDER || 'gemini').toLowerCase(),
  geminiApiKey: process.env.GEMINI_API_KEY || '',
  geminiModel: process.env.GEMINI_MODEL || 'gemini-2.5-flash',
  openaiApiKey: process.env.OPENAI_API_KEY || '',
  openaiModel: process.env.OPENAI_MODEL || 'gpt-4o-mini',

  smtpHost: process.env.SMTP_HOST || '',
  smtpPort: Number(process.env.SMTP_PORT || 587),
  smtpUser: process.env.SMTP_USER || '',
  smtpPass: process.env.SMTP_PASS || '',
  emailFrom: process.env.EMAIL_FROM || 'SecureDeploy AI <no-reply@securedeploy.local>',

  scanTimeoutMs: Number(process.env.SCAN_TIMEOUT_MS || 120000),
  scanMaxFileSizeBytes: Number(process.env.SCAN_MAX_FILE_SIZE_BYTES || 2097152),
  scanTempDir: path.resolve(__dirname, '..', process.env.SCAN_TEMP_DIR || './tmp-scans'),

  toolPaths: {
    gitleaks: process.env.GITLEAKS_PATH || 'gitleaks',
    semgrep: process.env.SEMGREP_PATH || 'semgrep',
    trivy: process.env.TRIVY_PATH || 'trivy',
    osvScanner: process.env.OSV_SCANNER_PATH || 'osv-scanner',
    checkov: process.env.CHECKOV_PATH || 'checkov'
  }
};

function isSupabaseConfigured() {
  return Boolean(
    env.supabaseUrl &&
    env.supabaseServiceRoleKey &&
    !env.supabaseUrl.includes('your-project-ref') &&
    !env.supabaseServiceRoleKey.includes('your-supabase')
  );
}

function isGitHubConfigured() {
  return Boolean(
    env.githubClientId &&
    env.githubClientSecret &&
    !env.githubClientId.includes('your-github')
  );
}

module.exports = { env, isSupabaseConfigured, isGitHubConfigured };
