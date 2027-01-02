package app.galimonsters;

import android.content.ContentProvider;
import android.content.ContentValues;
import android.content.Context;
import android.database.Cursor;
import android.database.MatrixCursor;
import android.net.Uri;
import android.os.ParcelFileDescriptor;
import android.provider.OpenableColumns;

import java.io.File;
import java.io.FileNotFoundException;

/* Hands one shared video, photo or save file to the app the player picks. Nothing else can be read through it. */
public class Files extends ContentProvider {
    static File folder(Context c) { File f = new File(c.getCacheDir(), "share"); f.mkdirs(); return f; }
    static Uri link(File f) { return new Uri.Builder().scheme("content").authority("app.galimonsters.files").appendPath(f.getName()).build(); }

    private File find(Uri u) throws FileNotFoundException {
        String n = u.getLastPathSegment();
        if (n == null || !n.matches("[A-Za-z0-9._-]{1,100}") || n.startsWith(".")) throw new FileNotFoundException();
        File f = new File(folder(getContext()), n);
        if (!f.isFile()) throw new FileNotFoundException();
        return f;
    }

    static String kind(String n) {
        return n.endsWith(".mp4") ? "video/mp4" : n.endsWith(".webm") ? "video/webm" : n.endsWith(".jpg") ? "image/jpeg" : n.endsWith(".png") ? "image/png" : n.endsWith(".json") ? "application/json" : "application/octet-stream";
    }

    @Override public boolean onCreate() { return true; }
    @Override public ParcelFileDescriptor openFile(Uri u, String mode) throws FileNotFoundException { return ParcelFileDescriptor.open(find(u), ParcelFileDescriptor.MODE_READ_ONLY); }
    @Override public String getType(Uri u) { return kind(String.valueOf(u.getLastPathSegment())); }
    @Override public Cursor query(Uri u, String[] p, String s, String[] a, String o) {
        MatrixCursor c = new MatrixCursor(new String[]{OpenableColumns.DISPLAY_NAME, OpenableColumns.SIZE});
        try { File f = find(u); c.addRow(new Object[]{f.getName(), f.length()}); } catch (FileNotFoundException e) { /* an empty answer */ }
        return c;
    }
    @Override public Uri insert(Uri u, ContentValues v) { return null; }
    @Override public int delete(Uri u, String s, String[] a) { return 0; }
    @Override public int update(Uri u, ContentValues v, String s, String[] a) { return 0; }
}
