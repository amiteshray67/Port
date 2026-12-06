<?php
declare(strict_types=1);

/**
 * Minimal GitHub OAuth entry point for Decap CMS.
 *
 * Secrets live outside public_html:
 * /home/u402447732/.decap-oauth.php
 *
 * Expected file:
 * <?php
 * return [
 *   'client_id' => 'YOUR_GITHUB_CLIENT_ID',
 *   'client_secret' => 'YOUR_GITHUB_CLIENT_SECRET',
 * ];
 */

const CONFIG_FILE = '/home/u402447732/.decap-oauth.php';
const CALLBACK_URL = 'https://amiteshray.com/admin/oauth/callback.php';

function fail_page(string $message, int $status = 500): never
{
    http_response_code($status);
    header('Content-Type: text/html; charset=utf-8');
    header('Cache-Control: no-store');
    header('X-Robots-Tag: noindex, nofollow, noarchive');

    $safe = htmlspecialchars($message, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');

    echo '<!doctype html><html lang="en"><head><meta charset="utf-8">';
    echo '<meta name="viewport" content="width=device-width,initial-scale=1">';
    echo '<meta name="robots" content="noindex,nofollow">';
    echo '<title>CMS authentication error</title>';
    echo '<style>body{margin:0;padding:40px;background:#0a0a0a;color:#e9e6df;';
    echo 'font:16px/1.6 system-ui,sans-serif}main{max-width:680px;margin:auto;';
    echo 'padding:24px;border:1px solid #ff5c5c;background:#121212}h1{margin-top:0;color:#ff5c5c}</style>';
    echo '</head><body><main><h1>Authentication could not start</h1><p>' . $safe . '</p>';
    echo '<p>Close this window and return to the writing desk.</p></main></body></html>';
    exit;
}

if (!is_file(CONFIG_FILE)) {
    fail_page('The OAuth configuration file is missing. Access remains disabled.');
}

$config = require CONFIG_FILE;
if (
    !is_array($config) ||
    empty($config['client_id']) ||
    empty($config['client_secret'])
) {
    fail_page('The OAuth configuration is incomplete. Access remains disabled.');
}

session_name('ar_decap_oauth');
session_set_cookie_params([
    'lifetime' => 600,
    'path' => '/admin/oauth/',
    'domain' => 'amiteshray.com',
    'secure' => true,
    'httponly' => true,
    'samesite' => 'Lax',
]);

if (session_status() !== PHP_SESSION_ACTIVE) {
    session_start();
}

try {
    $state = bin2hex(random_bytes(32));
} catch (Throwable $e) {
    fail_page('The server could not create a secure authentication state.');
}

$_SESSION['oauth_state'] = $state;
$_SESSION['oauth_started_at'] = time();

$params = http_build_query([
    'client_id' => (string) $config['client_id'],
    'redirect_uri' => CALLBACK_URL,
    'scope' => 'repo',
    'state' => $state,
    'allow_signup' => 'false',
], '', '&', PHP_QUERY_RFC3986);

$authorizeUrl = 'https://github.com/login/oauth/authorize?' . $params;
$authorizeJson = json_encode(
    $authorizeUrl,
    JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT | JSON_UNESCAPED_SLASHES
);

header('Content-Type: text/html; charset=utf-8');
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex, nofollow, noarchive');
header('Referrer-Policy: no-referrer');
?>
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="robots" content="noindex,nofollow,noarchive">
  <title>Connecting to GitHub</title>
  <style>
    html,body{margin:0;min-height:100%;background:#0a0a0a;color:#e9e6df}
    body{display:grid;place-items:center;font:15px/1.6 system-ui,sans-serif}
    main{width:min(520px,calc(100% - 40px));padding:24px;border:1px solid #2a2a2a;background:#121212}
    h1{margin:0 0 8px;font-size:20px;color:#ff9f1c}
    p{margin:0;color:#a09c93}
  </style>
</head>
<body>
  <main>
    <h1>Connecting to GitHub</h1>
    <p>This window will continue to GitHub and return to the writing desk.</p>
  </main>
  <script>
    (() => {
      const authorizeUrl = <?php echo $authorizeJson; ?>;
      let redirected = false;

      const redirect = () => {
        if (redirected) return;
        redirected = true;
        location.replace(authorizeUrl);
      };

      // Decap expects the provider to announce itself to the opener.
      if (window.opener) {
        window.opener.postMessage("authorizing:github", "https://amiteshray.com");
      }

      // Do not make authentication depend on the opener's reply.
      setTimeout(redirect, 180);
    })();
  </script>
</body>
</html>
