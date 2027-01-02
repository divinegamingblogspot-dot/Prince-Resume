#!/usr/bin/env bash
# Fetches the signing key of one app for the build:   bash scripts/apps/signing_key.sh gali|aiko games/<slug>/download/version.json
# Android only installs an update over an app when both were signed with the same key, so this key must never change.
# It is kept in a DRAFT release called app-key-<name>, which only people who can write to this repository see. The repository itself is public, so the
# key is never written into it. A repository secret <NAME>_KEY_B64 (the same file in base64) is used first when the owner has made one.
set -euo pipefail
name=$1; people=$2; store=app-key-$name; key="$RUNNER_TEMP/$name.keystore"
if [ -n "${KEY_B64:-}" ]; then echo "$KEY_B64" | base64 -d > "$key"; echo "Key: repository secret"
elif gh release download "$store" -p "$name.keystore" -O "$key" --clobber 2>/dev/null && [ -s "$key" ]; then echo "Key: kept copy"
elif git fetch -q origin main && git cat-file -e "origin/main:$people" 2>/dev/null; then
  echo "::error::The signing key of this app is gone, and people have an app that was signed with it. A new key would break their updates, so nothing was built. Put $name.keystore back into the draft release $store."; exit 1
else
  keytool -genkeypair -keystore "$key" -storepass android -keypass android -alias androiddebugkey -dname "CN=marketerr $name,O=marketerr,C=IN" -keyalg RSA -keysize 2048 -validity 14600
  gh release create "$store" "$key" --draft --title "PRIVATE: signing key of the $name app. Keep as draft, never publish, never delete" --notes "This file signs the Android app. Updates only work while it stays the same. As a draft only people with write access to this repository can see it. Keep a second copy somewhere safe."
  echo "Key: new, saved in the draft release $store"
fi
echo "APP_KEY_FILE=$key" >> "$GITHUB_ENV"
