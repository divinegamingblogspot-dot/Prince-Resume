package app.aikosquest;

import android.app.Activity;
import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.view.WindowManager;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import app.marketerr.Updater;

/* The game and nothing else: icon, loading screen, title screen, play. The page behind it is the live one, so changes to the game arrive by themselves; a new app file is offered by the Updater;
   its files are saved on the phone by the page. */
public class MainActivity extends Activity {
    private static final String HOST = "marketerr.divinegamingblogspot.workers.dev";
    private static final String HOME = "https://" + HOST + "/aiko?source=apk#aikos-quest";
    private WebView web;
    private Updater updater;

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        updater = new Updater(this, BuildConfig.UPDATE_BASE, "aikos-quest.apk", 0xFF1C1446, 0xFFFFD166, 0xFF2A1850);
        updater.before = () -> web.evaluateJavascript("dispatchEvent(new Event('mk-keep'))", null);
        open();
        updater.start();
    }

    private void open() {
        web = new WebView(this);
        web.setBackgroundColor(0);                         // the start picture of the window stays until the page has something to show
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        web.setVerticalScrollBarEnabled(false);
        web.setHorizontalScrollBarEnabled(false);
        web.setLongClickable(false);
        web.setOnLongClickListener(v -> true);
        web.setHapticFeedbackEnabled(false);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setTextZoom(100);
        s.setSupportZoom(false);
        web.addJavascriptInterface(updater.bridge(), "MKApk");      // the page shows the version and can ask for an update
        web.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                Uri u = r.getUrl();
                if ("https".equals(u.getScheme()) && HOST.equals(u.getHost())) return false;
                try { startActivity(new Intent(Intent.ACTION_VIEW, u)); } catch (Exception e) { /* no app for this link */ }
                return true;
            }
            @Override
            public void onPageCommitVisible(WebView v, String url) { v.setBackgroundColor(0xFF1C1446); }
            @Override
            public void onReceivedError(WebView v, WebResourceRequest r, WebResourceError e) {
                if (r.isForMainFrame()) v.loadDataWithBaseURL(null, "<meta name='viewport' content='width=device-width'><body style='margin:0;height:100vh;display:grid;place-content:center;justify-items:center;gap:14px;background:#1c1446;color:#fff;font:17px sans-serif;text-align:center'><b style='font-size:22px'>No connection</b><span>The game needs the internet the first time.</span><a style='background:#ffd166;color:#2a1850;padding:12px 26px;border-radius:99px;text-decoration:none;font-weight:700' href='" + HOME + "'>Try again</a>", "text/html", "utf-8", null);
            }
            /* a phone that runs out of memory may close the page; then it simply starts again (the save is on the phone) */
            @Override
            public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) {
                if (v == web) { v.destroy(); open(); hideBars(); }
                return true;
            }
        });
        setContentView(web);
        web.loadUrl(HOME);
    }

    private void hideBars() {
        if (Build.VERSION.SDK_INT >= 30) {
            WindowInsetsController c = getWindow().getDecorView().getWindowInsetsController();
            if (c == null) return;
            c.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
            c.hide(WindowInsets.Type.systemBars());
        } else web.setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_STABLE);
    }

    @Override public void onWindowFocusChanged(boolean focus) { super.onWindowFocusChanged(focus); if (focus) hideBars(); }
    @Override protected void onPause() { super.onPause(); web.onPause(); }
    @Override protected void onResume() { super.onResume(); web.onResume(); updater.resume(); }
    @Override protected void onDestroy() { updater.stop(); web.destroy(); super.onDestroy(); }

    /* Back closes what is open in the game first; on the title screen it leaves the app */
    @Override
    public void onBackPressed() {
        web.evaluateJavascript("window.MKBack ? !!window.MKBack() : false", handled -> { if (!"true".equals(handled)) moveTaskToBack(true); });
    }
}
