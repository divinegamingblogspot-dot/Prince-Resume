package app.galimonsters;

import android.app.Activity;
import android.content.ClipData;
import android.content.ContentValues;
import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Environment;
import android.provider.DocumentsContract;
import android.provider.MediaStore;
import android.util.Base64;
import android.view.View;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;

import app.marketerr.Updater;

import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;

/* Gali Monsters, upright and full screen. The page behind it is the live one, so changes to the game arrive by themselves; a new app file is offered by the Updater.
   Without internet the copy inside the app answers at the same address, so the saves are the same ones. */
public class MainActivity extends Activity {
    private static final String HOST = "marketerr.divinegamingblogspot.workers.dev";
    private static final String HOME = "https://" + HOST + "/games/gali-monsters/?source=apk";
    private static final String INSIDE = HOME + "&offline=1";
    private static final int PICK = 7;
    private WebView web;
    private Updater updater;
    private ValueCallback<Uri[]> picking;

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        updater = new Updater(this, BuildConfig.UPDATE_BASE, "gali-monsters.apk", 0xFF073B42, 0xFFF5A623, 0xFF2A1408);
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
        web.setHapticFeedbackEnabled(false);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setTextZoom(100);
        s.setSupportZoom(false);
        web.addJavascriptInterface(new Keep(), "GaliApp");
        web.addJavascriptInterface(updater.bridge(), "MKApk");      // the page shows the version and can ask for an update
        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> cb, FileChooserParams p) {
                if (picking != null) picking.onReceiveValue(null);
                picking = cb;
                try {
                    // opens in the folder where the game puts its save files
                    startActivityForResult(new Intent(Intent.ACTION_OPEN_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType("*/*")
                            .putExtra(DocumentsContract.EXTRA_INITIAL_URI, DocumentsContract.buildDocumentUri("com.android.externalstorage.documents", "primary:Download/Gali Monsters")), PICK);
                } catch (Exception e) { picking = null; return false; }
                return true;
            }
        });
        web.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                Uri u = r.getUrl();
                if ("https".equals(u.getScheme()) && HOST.equals(u.getHost())) return false;
                try { startActivity(new Intent(Intent.ACTION_VIEW, u)); } catch (Exception e) { /* no app for this link */ }
                return true;
            }
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
                if (!r.isForMainFrame() || !INSIDE.equals(r.getUrl().toString())) return null;
                try { return new WebResourceResponse("text/html", "utf-8", getAssets().open("game.html")); } catch (IOException e) { return null; }
            }
            @Override
            public void onPageCommitVisible(WebView v, String url) { v.setBackgroundColor(0xFF073B42); }
            @Override
            public void onReceivedError(WebView v, WebResourceRequest r, WebResourceError e) { if (r.isForMainFrame() && !INSIDE.equals(r.getUrl().toString())) v.loadUrl(INSIDE); }
            @Override
            public void onReceivedHttpError(WebView v, WebResourceRequest r, WebResourceResponse a) { if (r.isForMainFrame() && a.getStatusCode() >= 500) v.loadUrl(INSIDE); }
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

    @Override
    protected void onActivityResult(int code, int result, Intent data) {
        super.onActivityResult(code, result, data);
        if (code != PICK || picking == null) return;
        Uri u = result == RESULT_OK && data != null ? data.getData() : null;
        picking.onReceiveValue(u == null ? null : new Uri[]{u});
        picking = null;
    }

    /* The game sends a photo, a replay video or a save file in pieces; it lands in Downloads and the share sheet opens. */
    private final class Keep {
        private File file;
        private OutputStream out;

        @JavascriptInterface
        public synchronized boolean begin(String name) {
            try {
                close();
                String n = String.valueOf(name).replaceAll("[^A-Za-z0-9._-]+", "-").replaceAll("^\\.+", "");
                if (n.isEmpty() || n.length() > 100) n = "gali-monsters.bin";
                File dir = Files.folder(MainActivity.this);
                File[] old = dir.listFiles();
                if (old != null) for (File f : old) f.delete();
                file = new File(dir, n);
                out = new FileOutputStream(file);
                return true;
            } catch (IOException e) { return false; }
        }

        @JavascriptInterface
        public synchronized boolean add(String base64) {
            try {
                if (out == null) return false;
                out.write(Base64.decode(base64, Base64.DEFAULT));
                return true;
            } catch (Exception e) { return false; }
        }

        @JavascriptInterface
        public synchronized boolean end() {
            if (out == null) return false;
            try { close(); } catch (IOException e) { return false; }
            final File f = file;
            final boolean kept = toDownloads(f);
            runOnUiThread(() -> {
                if (kept) Toast.makeText(MainActivity.this, "Saved in Downloads", Toast.LENGTH_SHORT).show();
                Uri u = Files.link(f);
                Intent i = new Intent(Intent.ACTION_SEND).setType(Files.kind(f.getName())).putExtra(Intent.EXTRA_STREAM, u).addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                i.setClipData(ClipData.newRawUri(null, u));
                try { startActivity(Intent.createChooser(i, "Share")); } catch (Exception e) { /* nothing to share with */ }
            });
            return true;
        }

        private void close() throws IOException { if (out != null) { out.close(); out = null; } }
    }

    private boolean toDownloads(File f) {
        if (Build.VERSION.SDK_INT < 29) return false;      // older phones use the share sheet
        ContentValues v = new ContentValues();
        v.put(MediaStore.Downloads.DISPLAY_NAME, f.getName());
        v.put(MediaStore.Downloads.MIME_TYPE, Files.kind(f.getName()));
        v.put(MediaStore.Downloads.RELATIVE_PATH, Environment.DIRECTORY_DOWNLOADS + "/Gali Monsters");
        try {
            Uri u = getContentResolver().insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, v);
            if (u == null) return false;
            try (InputStream in = new FileInputStream(f); OutputStream o = getContentResolver().openOutputStream(u)) {
                if (o == null) return false;
                byte[] b = new byte[65536];
                int n;
                while ((n = in.read(b)) > 0) o.write(b, 0, n);
            }
            return true;
        } catch (Exception e) { return false; }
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
    @Override protected void onPause() { super.onPause(); web.evaluateJavascript("dispatchEvent(new Event('pagehide'))", null); web.onPause(); }
    @Override protected void onResume() { super.onResume(); web.onResume(); updater.resume(); }
    @Override protected void onDestroy() { updater.stop(); web.destroy(); super.onDestroy(); }

    /* Back closes what is open in the game first; with nothing open it leaves the app */
    @Override
    public void onBackPressed() {
        web.evaluateJavascript("window.MKBack ? !!window.MKBack() : false", handled -> { if (!"true".equals(handled)) moveTaskToBack(true); });
    }
}
