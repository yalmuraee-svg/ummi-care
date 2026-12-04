package com.almuraee.ummicare;

import android.Manifest;
import android.app.Activity;
import android.app.ActivityManager;
import android.app.AlertDialog;
import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.Context;
import android.content.Intent;
import android.content.IntentFilter;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.media.AudioManager;
import android.net.Uri;
import android.os.BatteryManager;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.provider.Settings;
import android.speech.tts.TextToSpeech;
import android.text.InputType;
import android.view.Gravity;
import android.view.View;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.PermissionRequest;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.EditText;
import android.widget.FrameLayout;
import android.widget.LinearLayout;
import android.widget.Toast;

import java.util.Locale;

public class MainActivity extends Activity {

    private static final String BASE = "https://yalmuraee-svg.github.io/ummi-care/tablet.html";

    private WebView web;
    private SharedPreferences prefs;
    private TextToSpeech tts;
    private boolean ttsReady = false;
    private int cornerTaps = 0;
    private long lastTap = 0;
    private final Handler handler = new Handler(Looper.getMainLooper());
    private final Runnable retry = this::loadStart;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        prefs = getSharedPreferences("ummi", MODE_PRIVATE);

        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON
                | WindowManager.LayoutParams.FLAG_SHOW_WHEN_LOCKED
                | WindowManager.LayoutParams.FLAG_TURN_SCREEN_ON
                | WindowManager.LayoutParams.FLAG_DISMISS_KEYGUARD);
        setVolumeControlStream(AudioManager.STREAM_MUSIC);

        FrameLayout root = new FrameLayout(this);
        root.setBackgroundColor(0xFF0E1A17);
        web = new WebView(this);
        root.addView(web, new FrameLayout.LayoutParams(-1, -1));

        // hidden admin corner: tap the top-left corner 7 times quickly
        View corner = new View(this);
        corner.setOnClickListener(v -> onCornerTap());
        root.addView(corner, new FrameLayout.LayoutParams(dp(90), dp(90), Gravity.TOP | Gravity.LEFT));
        setContentView(root);

        setupWeb();
        tts = new TextToSpeech(this, status -> {
            if (status == TextToSpeech.SUCCESS) {
                int r = tts.setLanguage(new Locale("ar", "SA"));
                if (r < 0) tts.setLanguage(new Locale("ar"));
                tts.setSpeechRate(0.85f);
                ttsReady = true;
            }
        });

        requestMediaPermissions();
        handleIntent(getIntent());
        if (prefs.getString("token", null) == null) askForLink();
        loadStart();
        if (prefs.getBoolean("lock", true)) lock();
    }

    // ---------- web ----------
    private void setupWeb() {
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setCacheMode(WebSettings.LOAD_DEFAULT);
        s.setTextZoom(100);
        web.setBackgroundColor(0xFF0E1A17);
        web.addJavascriptInterface(new Bridge(), "UmmiApp");

        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public void onPermissionRequest(final PermissionRequest request) {
                // camera + microphone for calls are granted without asking
                runOnUiThread(() -> request.grant(request.getResources()));
            }
        });

        web.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest req) {
                return false;
            }

            @Override
            public void onReceivedError(WebView view, WebResourceRequest req, WebResourceError err) {
                if (req.isForMainFrame()) {
                    handler.removeCallbacks(retry);
                    handler.postDelayed(retry, 10000);
                }
            }
        });
    }

    private void loadStart() {
        String t = prefs.getString("token", null);
        web.loadUrl(t != null ? BASE + "#t=" + t : BASE);
    }

    private class Bridge {
        @JavascriptInterface
        public void speak(String text) {
            if (ttsReady) tts.speak(text, TextToSpeech.QUEUE_FLUSH, null, "ummi");
        }

        @JavascriptInterface
        public String battery() {
            Intent b = registerReceiver(null, new IntentFilter(Intent.ACTION_BATTERY_CHANGED));
            if (b == null) return "";
            int level = b.getIntExtra(BatteryManager.EXTRA_LEVEL, -1);
            int scale = b.getIntExtra(BatteryManager.EXTRA_SCALE, 100);
            int status = b.getIntExtra(BatteryManager.EXTRA_STATUS, -1);
            boolean charging = status == BatteryManager.BATTERY_STATUS_CHARGING || status == BatteryManager.BATTERY_STATUS_FULL;
            return (level * 100 / Math.max(1, scale)) + "," + charging;
        }

        @JavascriptInterface
        public String version() {
            return "1";
        }
    }

    // ---------- linking ----------
    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        handleIntent(intent);
    }

    private void handleIntent(Intent intent) {
        if (intent == null || !Intent.ACTION_VIEW.equals(intent.getAction()) || intent.getData() == null) return;
        if (saveLink(intent.getData().toString())) {
            Toast.makeText(this, "تم ربط الجهاز ✅", Toast.LENGTH_LONG).show();
            loadStart();
        }
    }

    /** Accepts ummicare://setup?t=TOKEN or the full https tablet link (#t=TOKEN). */
    private boolean saveLink(String s) {
        if (s == null) return false;
        String t = null;
        try {
            Uri u = Uri.parse(s.trim());
            if (u.getQueryParameter("t") != null) t = u.getQueryParameter("t");
            if (t == null && u.getFragment() != null && u.getFragment().startsWith("t=")) t = u.getFragment().substring(2);
        } catch (Exception ignored) { }
        if (t == null && s.trim().matches("[0-9a-f]{40,64}")) t = s.trim();
        if (t == null || t.length() < 20) return false;
        prefs.edit().putString("token", t).apply();
        return true;
    }

    private void askForLink() {
        EditText input = new EditText(this);
        input.setHint("الصق رابط التابلت هنا");
        ClipboardManager cm = (ClipboardManager) getSystemService(Context.CLIPBOARD_SERVICE);
        if (cm != null && cm.hasPrimaryClip()) {
            ClipData clip = cm.getPrimaryClip();
            if (clip != null && clip.getItemCount() > 0 && clip.getItemAt(0).getText() != null) {
                input.setText(clip.getItemAt(0).getText());
            }
        }
        new AlertDialog.Builder(this)
                .setTitle("ربط الجهاز")
                .setMessage("امسح باركود الربط بالكاميرا، أو الصق رابط التابلت هنا.")
                .setView(pad(input))
                .setPositiveButton("ربط", (d, w) -> {
                    if (saveLink(input.getText().toString())) {
                        Toast.makeText(this, "تم ربط الجهاز ✅", Toast.LENGTH_LONG).show();
                        loadStart();
                    } else {
                        Toast.makeText(this, "الرابط غير صحيح", Toast.LENGTH_LONG).show();
                    }
                })
                .setNegativeButton("لاحقًا", null)
                .show();
    }

    // ---------- lock & admin ----------
    private void lock() {
        try { startLockTask(); } catch (Exception ignored) { }
    }

    private void unlock() {
        try { stopLockTask(); } catch (Exception ignored) { }
    }

    private void onCornerTap() {
        long now = System.currentTimeMillis();
        if (now - lastTap > 1500) cornerTaps = 0;
        lastTap = now;
        cornerTaps++;
        if (cornerTaps >= 7) {
            cornerTaps = 0;
            adminGate();
        }
    }

    private void adminGate() {
        String pin = prefs.getString("pin", null);
        EditText input = new EditText(this);
        input.setInputType(InputType.TYPE_CLASS_NUMBER | InputType.TYPE_NUMBER_VARIATION_PASSWORD);
        if (pin == null) {
            new AlertDialog.Builder(this)
                    .setTitle("اختر رمز سري")
                    .setMessage("هذا الرمز يفتح إعدادات الجهاز. احفظه عندك.")
                    .setView(pad(input))
                    .setPositiveButton("حفظ", (d, w) -> {
                        String p = input.getText().toString().trim();
                        if (p.length() >= 4) {
                            prefs.edit().putString("pin", p).apply();
                            adminMenu();
                        } else {
                            Toast.makeText(this, "الرمز لازم 4 أرقام على الأقل", Toast.LENGTH_LONG).show();
                        }
                    })
                    .setNegativeButton("إلغاء", null)
                    .show();
            return;
        }
        new AlertDialog.Builder(this)
                .setTitle("الرمز السري")
                .setView(pad(input))
                .setPositiveButton("دخول", (d, w) -> {
                    if (pin.equals(input.getText().toString().trim())) adminMenu();
                    else Toast.makeText(this, "رمز غلط", Toast.LENGTH_SHORT).show();
                })
                .setNegativeButton("إلغاء", null)
                .show();
    }

    private void adminMenu() {
        boolean locked = isLocked();
        String[] items = {
                "تحديث الصفحة",
                locked ? "إيقاف القفل" : "تشغيل القفل",
                "إعدادات الجهاز",
                "إعدادات الشاشة الرئيسية (اختيار التطبيق)",
                "ربط الجهاز من جديد",
                "تغيير الرمز السري",
        };
        new AlertDialog.Builder(this)
                .setTitle("إعدادات تابلت أمي")
                .setItems(items, (d, which) -> {
                    switch (which) {
                        case 0: web.reload(); break;
                        case 1:
                            if (locked) { prefs.edit().putBoolean("lock", false).apply(); unlock(); }
                            else { prefs.edit().putBoolean("lock", true).apply(); lock(); }
                            break;
                        case 2: unlock(); startActivity(new Intent(Settings.ACTION_SETTINGS)); break;
                        case 3: unlock(); startActivity(new Intent(Settings.ACTION_HOME_SETTINGS)); break;
                        case 4: askForLink(); break;
                        case 5: prefs.edit().remove("pin").apply(); adminGate(); break;
                    }
                })
                .show();
    }

    private boolean isLocked() {
        ActivityManager am = (ActivityManager) getSystemService(Context.ACTIVITY_SERVICE);
        return am != null && am.getLockTaskModeState() != ActivityManager.LOCK_TASK_MODE_NONE;
    }

    // ---------- permissions ----------
    private void requestMediaPermissions() {
        boolean cam = checkSelfPermission(Manifest.permission.CAMERA) == PackageManager.PERMISSION_GRANTED;
        boolean mic = checkSelfPermission(Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED;
        if (!cam || !mic) {
            requestPermissions(new String[]{Manifest.permission.CAMERA, Manifest.permission.RECORD_AUDIO}, 7);
        }
    }

    @Override
    public void onRequestPermissionsResult(int code, String[] perms, int[] results) {
        super.onRequestPermissionsResult(code, perms, results);
        web.reload();
    }

    // ---------- screen ----------
    private void hideSystemUi() {
        getWindow().getDecorView().setSystemUiVisibility(
                View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
                        | View.SYSTEM_UI_FLAG_FULLSCREEN
                        | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                        | View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                        | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION
                        | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN);
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) hideSystemUi();
    }

    @Override
    protected void onResume() {
        super.onResume();
        web.onResume();
        hideSystemUi();
    }

    @Override
    protected void onPause() {
        // keep the page running (calls, reminders) — do not pause the WebView
        super.onPause();
    }

    @Override
    public void onBackPressed() {
        // the back button does nothing on the mother's screen
    }

    @Override
    protected void onDestroy() {
        if (tts != null) tts.shutdown();
        super.onDestroy();
    }

    // ---------- helpers ----------
    private int dp(int v) {
        return Math.round(v * getResources().getDisplayMetrics().density);
    }

    private View pad(View v) {
        LinearLayout l = new LinearLayout(this);
        l.setPadding(dp(20), dp(8), dp(20), 0);
        l.addView(v, new LinearLayout.LayoutParams(-1, -2));
        return l;
    }
}
