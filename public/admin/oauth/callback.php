<?php
declare(strict_types=1);

const CONFIG_FILE = '/home/u402447732/.decap-oauth.php';
const CALLBACK_URL = 'https://amiteshray.com/admin/oauth/callback.php';
const POST_TARGET = 'https://amiteshray.com';

function render_result(bool $ok, array $payload, int $status = 200): never
{
    http_response_code($status);
    header('Content-Type: text/html; charset=utf-8');
    header('Cache-Control: no-store');
    header('X-Robots-Tag: noindex, nofollow, noarchive');
    header('Referrer-Policy: no-referrer');

    $event = $ok ? 'success' : 'error';
    $message = 'authorization:github:' . $event . ':' . json_encode(
        $payload,
        JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT | JSON_UNESCAPED_SLASHES
    );

    $messageJson = json_encode(
        $message,
        JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT | JSON_UNESCAPED_SLASHES
    );

    $heading = $ok ? 'GitHub connected' : 'Authentication failed';
    $detail = $ok
        ? 'The writing desk is receiving the sign-in result.'
        : (string) ($payload['message'] ?? 'GitHub did not complete authentication.');

    $safeHeading = htmlspecialchars($heading, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
    $safeDetail = htmlspecialchars($detail, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');

    echo '<!doctype html><html lang="en"><head><meta charset="utf-8">';
    echo '<meta name="viewport" content="width=device-width,initial-scale=1">';
    echo '<meta name="robots" content="noindex,nofollow,noarchive">';
    echo '<title>' . $safeHeading . '</title>';
    echo '<style>html,body{margin:0;min-height:100%;background:#0a0a0a;color:#e9e6df}';
    echo 'body{display:grid;place-items:center;font:15px/1.6 system-ui,sans-serif}';
    echo 'main{width:min(520px,calc(100% - 40px));padding:24px;border:1px solid #2a2a2a;background:#121212}';
    echo 'h1{margin:0 0 8px;font-size:20px;color:#ff9f1c}p{margin:0;color:#a09c93}</style>';
    echo '</head><body><main><h1>' . $safeHeading . '</h1><p>' . $safeDetail . '</p></main>';
    echo '<script>(()=>{const msg=' . $messageJson . ';';
    echo 'if(window.opener){window.opener.postMessage(msg,' . json_encode(POST_TARGET) . ');';
    echo 'setTimeout(()=>window.close(),700);}})();</script>';
    echo '</body></html>';
    exit;
}

function post_form(string $url, array $fields, array $headers = []): array
{
    $body = http_build_query($fields, '', '&', PHP_QUERY_RFC3986);
    $headers = array_merge([
        'Accept: application/json',
        'Content-Type: application/x-www-form-urlencoded',
        'User-Agent: amiteshray.com-decap-oauth',
    ], $headers);

    if (function_exists('curl_init')) {
        $ch = curl_init($url);
        if ($ch === false) {
            return [0, '', 'Could not initialise the HTTP client.'];
        }

        curl_setopt_array($ch, [
            CURLOPT_POST => true,
            CURLOPT_POSTFIELDS => $body,
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_FOLLOWLOCATION => false,
            CURLOPT_CONNECTTIMEOUT => 10,
            CURLOPT_TIMEOUT => 20,
            CURLOPT_HTTPHEADER => $headers,
        ]);

        $response = curl_exec($ch);
        $error = curl_error($ch);
        $status = (int) curl_getinfo($ch, CURLINFO_RESPONSE_CODE);
        curl_close($ch);

        return [$status, is_string($response) ? $response : '', $error];
    }

    $context = stream_context_create([
        'http' => [
            'method' => 'POST',
            'header' => implode("\r\n", $headers),
            'content' => $body,
            'timeout' => 20,
            'ignore_errors' => true,
        ],
    ]);

    $response = @file_get_contents($url, false, $context);
    $status = 0;

    if (isset($http_response_header) && is_array($http_response_header)) {
        foreach ($http_response_header as $line) {
            if (preg_match('/^HTTP\/\S+\s+(\d{3})/', $line, $m)) {
                $status = (int) $m[1];
            }
        }
    }

    return [$status, is_string($response) ? $response : '', $response === false ? 'HTTP request failed.' : ''];
}

if (!is_file(CONFIG_FILE)) {
    render_result(false, ['message' => 'OAuth is not configured.'], 503);
}

$config = require CONFIG_FILE;
if (
    !is_array($config) ||
    empty($config['client_id']) ||
    empty($config['client_secret'])
) {
    render_result(false, ['message' => 'OAuth configuration is incomplete.'], 503);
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

if (isset($_GET['error'])) {
    $description = isset($_GET['error_description'])
        ? (string) $_GET['error_description']
        : (string) $_GET['error'];
    render_result(false, ['message' => $description], 400);
}

$code = isset($_GET['code']) ? (string) $_GET['code'] : '';
$receivedState = isset($_GET['state']) ? (string) $_GET['state'] : '';
$expectedState = isset($_SESSION['oauth_state']) ? (string) $_SESSION['oauth_state'] : '';
$startedAt = isset($_SESSION['oauth_started_at']) ? (int) $_SESSION['oauth_started_at'] : 0;

unset($_SESSION['oauth_state'], $_SESSION['oauth_started_at']);

if (
    $code === '' ||
    $receivedState === '' ||
    $expectedState === '' ||
    !hash_equals($expectedState, $receivedState) ||
    $startedAt < (time() - 600)
) {
    session_destroy();
    render_result(false, ['message' => 'The OAuth state was missing, expired or invalid.'], 400);
}

[$status, $raw, $transportError] = post_form(
    'https://github.com/login/oauth/access_token',
    [
        'client_id' => (string) $config['client_id'],
        'client_secret' => (string) $config['client_secret'],
        'code' => $code,
        'redirect_uri' => CALLBACK_URL,
        'state' => $receivedState,
    ]
);

session_destroy();

if ($transportError !== '') {
    render_result(false, ['message' => 'GitHub could not be reached: ' . $transportError], 502);
}

$data = json_decode($raw, true);
if (
    $status < 200 ||
    $status >= 300 ||
    !is_array($data) ||
    empty($data['access_token'])
) {
    $message = is_array($data) && !empty($data['error_description'])
        ? (string) $data['error_description']
        : 'GitHub did not return an access token.';
    render_result(false, ['message' => $message], 502);
}

render_result(true, [
    'token' => (string) $data['access_token'],
    'provider' => 'github',
]);
