package app.marketerr;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;

/* Runs once right after an update was put in place. Android closed the app for it, so the app opens again where the phone allows that. */
public class Updated extends BroadcastReceiver {
    @Override
    public void onReceive(Context c, Intent i) {
        if (!Intent.ACTION_MY_PACKAGE_REPLACED.equals(i.getAction()) || !Updater.store(c).getBoolean("reopen", false)) return;
        Updater.store(c).edit().remove("reopen").apply();
        Intent open = c.getPackageManager().getLaunchIntentForPackage(c.getPackageName());
        if (open == null) return;
        try { c.startActivity(open.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)); } catch (Exception e) { /* the player taps the icon */ }
    }
}
