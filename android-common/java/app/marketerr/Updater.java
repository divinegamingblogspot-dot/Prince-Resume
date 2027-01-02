package app.marketerr;

import android.app.Activity;
import android.app.Dialog;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.IntentFilter;
import android.content.SharedPreferences;
import android.content.pm.PackageInfo;
import android.content.pm.PackageInstaller;
import android.content.pm.PackageManager;
import android.content.res.ColorStateList;
import android.graphics.Color;
import android.graphics.Typeface;
import android.graphics.drawable.ColorDrawable;
import android.graphics.drawable.GradientDrawable;
import android.net.Uri;
import android.os.Build;
import android.provider.Settings;
import android.util.DisplayMetrics;
import android.view.Gravity;
import android.view.View;
import android.view.ViewGroup;
import android.view.Window;
import android.webkit.JavascriptInterface;
import android.widget.Button;
import android.widget.ImageView;
import android.widget.LinearLayout;
import android.widget.ProgressBar;
import android.widget.ScrollView;
import android.widget.TextView;
import android.widget.Toast;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.security.MessageDigest;
import java.util.Locale;

/* "Update available", as people know it from the Play Store, for the apps that are downloaded from the website.
   The website keeps version.json next to the app file. When its number is higher than ours, the player sees what is new and one button:
   the file is downloaded, checked against the fingerprint in version.json and handed to Android, which only accepts it when it was signed
   with the same key as this app. The first time Android asks the player to allow updates from this app. */
public final class Updater {
    private static final String DONE = "app.marketerr.INSTALLED";
    private static final long REST = 20 * 3600_000L, AGAIN = 3 * 3600_000L;     // "Later" keeps quiet for a day; an open app looks again after three hours
    private final Activity app;
    private final String base, file;
    private final int accent, ink, card;
    private final int mine;
    private final String name;
    private final boolean on;
    private Dialog box;
    private TextView line, small;
    private ProgressBar bar;
    private Button go, later;
    private JSONObject next;
    private long looked;
    private boolean busy, asking, closed;
    private BroadcastReceiver answer;
    /* the app saves the game here: called just before an update is fetched */
    public Runnable before;

    /* base: the folder on the website with version.json and the app file */
    public Updater(Activity a, String base, String file, int card, int accent, int ink) {
        app = a; this.base = base; this.file = file; this.card = card; this.accent = accent; this.ink = ink;
        int code = 0; String n = "?"; boolean may = false;
        try {
            PackageInfo p = a.getPackageManager().getPackageInfo(a.getPackageName(), PackageManager.GET_PERMISSIONS);
            code = p.versionCode; n = p.versionName;
            if (p.requestedPermissions != null) for (String q : p.requestedPermissions) may |= "android.permission.REQUEST_INSTALL_PACKAGES".equals(q);
        } catch (Exception e) { /* then it simply never offers an update */ }
        mine = code; name = n; on = may && code > 0;
    }

    static SharedPreferences store(Context c) { return c.getSharedPreferences("updates", Context.MODE_PRIVATE); }

    /* ---------- called by the app ---------- */
    public void start() {
        if (!on) return;
        File old = new File(app.getCacheDir(), "update.apk");
        SharedPreferences s = store(app);
        int was = s.getInt("ran", mine);
        s.edit().putInt("ran", mine).apply();
        if (mine > was) { old.delete(); s.edit().remove("go").remove("later").apply(); Toast.makeText(app, "Updated to version " + name, Toast.LENGTH_LONG).show(); }
        look(false);
    }

    public void resume() {
        if (!on) return;
        if (asking) {                                       // back from the phone's settings
            asking = false;
            if (allowed()) { store(app).edit().remove("go").apply(); download(); } else ready("Switch on “Allow from this source” for this app, then the update can go in.");
            return;
        }
        if (looked > 0 && System.currentTimeMillis() - looked > AGAIN) look(false);
    }

    public void stop() {
        closed = true;
        if (answer != null) { try { app.unregisterReceiver(answer); } catch (Exception e) { /* already gone */ } answer = null; }
        if (box != null) { box.dismiss(); box = null; }
    }

    /* what the page may use: its own version, and "look for an update" from the settings */
    public Object bridge() {
        return new Object() {
            @JavascriptInterface public String version() { return name; }
            @JavascriptInterface public int code() { return mine; }
            @JavascriptInterface public boolean canUpdate() { return on; }
            /* the page's saved games, written at once. The browser part of the phone puts its own storage on disk only about once a minute, so without
               this copy a player who closes the app, or updates it, could lose the last minute. */
            @JavascriptInterface public synchronized boolean keep(String t) {
                if (t == null || t.length() > 12_000_000) return false;
                File f = new File(app.getFilesDir(), "saves.json"), n = new File(app.getFilesDir(), "saves.new");
                try (FileOutputStream o = new FileOutputStream(n)) { o.write(t.getBytes("UTF-8")); o.getFD().sync(); } catch (IOException e) { n.delete(); return false; }
                return n.renameTo(f);
            }
            @JavascriptInterface public synchronized String kept() {
                File f = new File(app.getFilesDir(), "saves.json");
                byte[] b = new byte[(int) f.length()];
                try (java.io.DataInputStream i = new java.io.DataInputStream(new FileInputStream(f))) { i.readFully(b); return new String(b, "UTF-8"); } catch (IOException e) { return ""; }
            }
            @JavascriptInterface public void check() { if (on) app.runOnUiThread(() -> { if (!busy && box == null) look(true); }); }
        };
    }

    /* ---------- is there a newer one? ---------- */
    private void look(boolean asked) {
        looked = System.currentTimeMillis();
        new Thread(() -> {
            JSONObject v = null;
            try { v = new JSONObject(new String(read(base + "version.json?t=" + looked), "UTF-8")); } catch (Exception e) { /* no internet, or no file yet */ }
            final JSONObject n = v;
            app.runOnUiThread(() -> {
                if (closed || box != null) return;
                int code = n == null ? 0 : n.optInt("code");
                if (code <= mine) {
                    if (asked) Toast.makeText(app, n == null ? "No connection. Try again in a moment." : "You have the newest version (" + name + ")", Toast.LENGTH_LONG).show();
                    return;
                }
                SharedPreferences s = store(app);
                boolean must = mine < n.optInt("min"), carryOn = s.getInt("go", 0) == code && allowed();
                long rest = System.currentTimeMillis() - s.getLong("laterAt", 0);
                if (!asked && !must && !carryOn && s.getInt("later", 0) == code && rest >= 0 && rest < REST) return;
                next = n;
                show(must);
                if (carryOn) { s.edit().remove("go").apply(); download(); }     // some phones restart the app when the permission is given
            });
        }).start();
    }

    private byte[] read(String url) throws IOException {
        HttpURLConnection c = open(url);
        try (InputStream in = c.getInputStream()) {
            ByteArrayOutputStream o = new ByteArrayOutputStream();
            byte[] b = new byte[8192];
            for (int n; (n = in.read(b)) > 0; ) { o.write(b, 0, n); if (o.size() > 65536) throw new IOException("too long"); }
            return o.toByteArray();
        } finally { c.disconnect(); }
    }

    private HttpURLConnection open(String url) throws IOException {
        HttpURLConnection c = (HttpURLConnection) new URL(url).openConnection();
        c.setConnectTimeout(12000); c.setReadTimeout(20000); c.setUseCaches(false);
        c.setRequestProperty("Cache-Control", "no-cache");
        if (c.getResponseCode() != 200) { c.disconnect(); throw new IOException("answer " + c.getResponseCode()); }
        return c;
    }

    /* ---------- the card ---------- */
    private int dp(float v) { return Math.round(v * app.getResources().getDisplayMetrics().density); }

    private TextView text(String t, float size, int color, boolean bold) {
        TextView v = new TextView(app);
        v.setText(t); v.setTextSize(size); v.setTextColor(color); v.setLineSpacing(dp(2), 1);
        if (bold) v.setTypeface(Typeface.DEFAULT_BOLD);
        return v;
    }

    private Button button(String t, int back, int color) {
        Button b = new Button(app, null, 0, android.R.style.Widget_Material_Button_Borderless);
        b.setText(t); b.setAllCaps(false); b.setTextSize(17); b.setTextColor(color); b.setTypeface(Typeface.DEFAULT_BOLD); b.setMinHeight(dp(52)); b.setMinimumHeight(dp(52));
        GradientDrawable g = new GradientDrawable(); g.setColor(back); g.setCornerRadius(dp(26)); b.setBackground(g);
        return b;
    }

    private void show(boolean must) {
        LinearLayout v = new LinearLayout(app);
        v.setOrientation(LinearLayout.VERTICAL); v.setPadding(dp(22), dp(22), dp(22), dp(18));
        LinearLayout top = new LinearLayout(app); top.setGravity(Gravity.CENTER_VERTICAL);
        ImageView i = new ImageView(app);
        try { i.setImageDrawable(app.getPackageManager().getApplicationIcon(app.getPackageName())); } catch (Exception e) { /* no picture then */ }
        top.addView(i, new LinearLayout.LayoutParams(dp(56), dp(56)));
        LinearLayout h = new LinearLayout(app); h.setOrientation(LinearLayout.VERTICAL); h.setPadding(dp(14), 0, 0, 0);
        h.addView(text("Update available", 21, Color.WHITE, true));
        h.addView(text("Version " + next.optString("name") + "  ·  " + mb(next.optLong("size")), 14, 0xCCFFFFFF, false));
        top.addView(h, new LinearLayout.LayoutParams(0, -2, 1)); v.addView(top);
        JSONArray l = next.optJSONArray("notes");
        if (l != null && l.length() > 0) {
            TextView n = text("What’s new", 15, accent, true); n.setPadding(0, dp(18), 0, dp(4)); v.addView(n);
            for (int k = 0; k < Math.min(6, l.length()); k++) { TextView q = text("•  " + l.optString(k), 15, 0xF2FFFFFF, false); q.setPadding(0, dp(3), 0, dp(3)); v.addView(q); }
        }
        line = text("", 15, Color.WHITE, true); line.setPadding(0, dp(18), 0, dp(6)); line.setVisibility(View.GONE); v.addView(line);
        bar = new ProgressBar(app, null, android.R.attr.progressBarStyleHorizontal);
        bar.setMax(1000); bar.setProgressTintList(ColorStateList.valueOf(accent)); bar.setProgressBackgroundTintList(ColorStateList.valueOf(0x66FFFFFF)); bar.setIndeterminateTintList(ColorStateList.valueOf(accent));
        bar.setVisibility(View.GONE); v.addView(bar, new LinearLayout.LayoutParams(-1, dp(18)));
        small = text(must ? "This version is too old to go on. The update keeps your progress." : "Your progress stays as it is.", 14, 0xCCFFFFFF, false); small.setPadding(0, dp(14), 0, dp(14)); v.addView(small);
        go = button("Update now", accent, ink); v.addView(go, new LinearLayout.LayoutParams(-1, -2));
        later = button("Later", 0x00000000, Color.WHITE); if (!must) v.addView(later, new LinearLayout.LayoutParams(-1, -2));
        go.setOnClickListener(q -> begin());
        later.setOnClickListener(q -> { store(app).edit().putInt("later", next.optInt("code")).putLong("laterAt", System.currentTimeMillis()).apply(); close(); });

        ScrollView s = new ScrollView(app); s.addView(v); s.setVerticalScrollBarEnabled(false);
        GradientDrawable g = new GradientDrawable(); g.setColor(card); g.setCornerRadius(dp(26)); g.setStroke(dp(2), accent & 0x66FFFFFF); s.setBackground(g);
        box = new Dialog(app); box.requestWindowFeature(Window.FEATURE_NO_TITLE); box.setContentView(s); box.setCanceledOnTouchOutside(false); box.setCancelable(false);
        if (!must) { box.setCancelable(true); box.setOnCancelListener(q -> { if (busy) return; store(app).edit().putInt("later", next.optInt("code")).putLong("laterAt", System.currentTimeMillis()).apply(); box = null; }); }
        Window w = box.getWindow();
        if (w != null) {
            DisplayMetrics m = app.getResources().getDisplayMetrics();
            w.setBackgroundDrawable(new ColorDrawable(0)); w.setDimAmount(.72f);
            w.setLayout(Math.min(m.widthPixels - dp(32), dp(420)), ViewGroup.LayoutParams.WRAP_CONTENT);
        }
        try { box.show(); } catch (Exception e) { box = null; }          // the app was just closed
    }

    private static String mb(long n) { return n <= 0 ? "" : String.format(Locale.ENGLISH, "%.1f MB", n / 1048576f); }
    private void close() { Dialog d = box; box = null; if (d != null) d.dismiss(); }

    private void say(String t, int permille) {
        if (box == null) return;
        line.setVisibility(View.VISIBLE); line.setText(t); bar.setVisibility(View.VISIBLE); bar.setIndeterminate(permille < 0); if (permille >= 0) bar.setProgress(permille);
        go.setVisibility(View.GONE); later.setVisibility(View.GONE); box.setCancelable(false);
    }

    private void ready(String why) {
        busy = false;
        if (box == null) return;
        line.setVisibility(View.GONE); bar.setVisibility(View.GONE); small.setText(why); go.setVisibility(View.VISIBLE); go.setText("Update now"); later.setVisibility(View.VISIBLE); box.setCancelable(mine >= next.optInt("min"));
    }

    /* ---------- permission, download, install ---------- */
    private boolean allowed() { return app.getPackageManager().canRequestPackageInstalls(); }

    private void begin() {
        if (busy) return;
        if (allowed()) { download(); return; }
        store(app).edit().putInt("go", next.optInt("code")).apply();
        asking = true;
        Toast.makeText(app, "One time only: switch on “Allow from this source”, then come back", Toast.LENGTH_LONG).show();
        try { app.startActivity(new Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES, Uri.parse("package:" + app.getPackageName()))); }
        catch (Exception e) { asking = false; ready("This phone does not let apps update themselves. Download the new version from the website."); }
    }

    private void download() {
        if (busy || box == null) return;
        busy = true;
        if (before != null) before.run();
        final long size = next.optLong("size");
        final String want = next.optString("sha256"), url = base + file + "?v=" + next.optInt("code");
        final File f = new File(app.getCacheDir(), "update.apk");
        say("Downloading… 0%", 0);
        new Thread(() -> {
            String bad = null;
            try {
                MessageDigest d = MessageDigest.getInstance("SHA-256");
                HttpURLConnection c = open(url);
                long got = 0, told = 0;
                try (InputStream in = c.getInputStream(); OutputStream o = new FileOutputStream(f)) {
                    byte[] b = new byte[32768];
                    for (int n; (n = in.read(b)) > 0; ) {
                        o.write(b, 0, n); d.update(b, 0, n); got += n;
                        if (size > 0 && got > size) throw new IOException("longer than expected");
                        if (System.currentTimeMillis() - told > 80) { told = System.currentTimeMillis(); final int k = size > 0 ? (int) (got * 1000 / size) : -1; app.runOnUiThread(() -> say(k < 0 ? "Downloading…" : "Downloading… " + k / 10 + "%", k)); }
                    }
                } finally { c.disconnect(); }
                StringBuilder s = new StringBuilder();
                for (byte q : d.digest()) s.append(String.format("%02x", q));
                if (!s.toString().equalsIgnoreCase(want)) { f.delete(); bad = "The file did not arrive in one piece. Try again."; }
            } catch (Exception e) { f.delete(); bad = "The download stopped. Check your connection and try again."; }
            final String why = bad;
            app.runOnUiThread(() -> { if (closed) return; if (why != null) { ready(why); return; } say("Installing…", -1); small.setText("The game closes when it is done. Open it again from its icon, your progress is there."); install(f); });
        }).start();
    }

    private void install(File f) {
        listen();
        new Thread(() -> {
            try {
                store(app).edit().putBoolean("reopen", true).commit();
                PackageInstaller pi = app.getPackageManager().getPackageInstaller();
                for (PackageInstaller.SessionInfo q : pi.getMySessions()) try { pi.abandonSession(q.getSessionId()); } catch (Exception e) { /* it was finished */ }
                PackageInstaller.SessionParams p = new PackageInstaller.SessionParams(PackageInstaller.SessionParams.MODE_FULL_INSTALL);
                p.setAppPackageName(app.getPackageName()); p.setSize(f.length());
                if (Build.VERSION.SDK_INT >= 31) p.setRequireUserAction(PackageInstaller.SessionParams.USER_ACTION_NOT_REQUIRED);
                int id = pi.createSession(p);
                try (PackageInstaller.Session s = pi.openSession(id)) {
                    try (InputStream in = new FileInputStream(f); OutputStream o = s.openWrite("app", 0, f.length())) {
                        byte[] b = new byte[65536];
                        for (int n; (n = in.read(b)) > 0; ) o.write(b, 0, n);
                        s.fsync(o);
                    }
                    s.commit(PendingIntent.getBroadcast(app, id, new Intent(DONE).setPackage(app.getPackageName()), PendingIntent.FLAG_UPDATE_CURRENT | (Build.VERSION.SDK_INT >= 31 ? PendingIntent.FLAG_MUTABLE : 0)).getIntentSender());
                }
            } catch (Exception e) { app.runOnUiThread(() -> ready("Android could not start the installation. Free some space and try again.")); }
        }).start();
    }

    private void listen() {
        if (answer != null) return;
        answer = new BroadcastReceiver() {
            @Override
            public void onReceive(Context c, Intent i) {
                int s = i.getIntExtra(PackageInstaller.EXTRA_STATUS, PackageInstaller.STATUS_FAILURE);
                if (s == PackageInstaller.STATUS_PENDING_USER_ACTION) {
                    Intent ask = Build.VERSION.SDK_INT >= 33 ? i.getParcelableExtra(Intent.EXTRA_INTENT, Intent.class) : (Intent) i.getParcelableExtra(Intent.EXTRA_INTENT);
                    try { app.startActivity(ask); say("Tap Update in the window of your phone", -1); } catch (Exception e) { ready("Android did not open its install window. Try again."); }
                } else if (s == PackageInstaller.STATUS_SUCCESS) close();
                else if (s == PackageInstaller.STATUS_FAILURE_ABORTED) ready("The update was not installed. You can do it any time.");
                else if (s == PackageInstaller.STATUS_FAILURE_STORAGE) ready("There is not enough free space on this phone.");
                else if (s == PackageInstaller.STATUS_FAILURE_CONFLICT || s == PackageInstaller.STATUS_FAILURE_INCOMPATIBLE) ready("This copy cannot be updated. Save your game to the cloud, then install the app again from the website.");
                else ready("Android did not accept the update. Try again, or download it from the website.");
            }
        };
        IntentFilter f = new IntentFilter(DONE);
        if (Build.VERSION.SDK_INT >= 33) app.registerReceiver(answer, f, Context.RECEIVER_NOT_EXPORTED); else app.registerReceiver(answer, f);
    }
}
