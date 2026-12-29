#!/bin/sh
node proxy.js &
exec ./node_modules/.bin/dsh web --no-open --port 3080 ${PUBLIC_URL:+--public-url "$PUBLIC_URL"} ${TRUSTED_HOST:+--trusted-host "$TRUSTED_HOST"}
