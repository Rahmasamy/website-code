# Cloudflare Origin Certificate (production only)

Place `origin.pem` (certificate) and `origin.key` (private key) here on the production server.
Create them in the Cloudflare dashboard (SSL/TLS > Origin Server > Create Certificate) and set the
zone's SSL mode to **Full (strict)**. These files are git-ignored and must never be committed.
