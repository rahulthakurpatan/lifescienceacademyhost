# Life Science Academy — Combined Chrome Admin Dashboard

This folder contains the first Chrome-extension build of the admin dashboard.

## Current build: 0.1.1\n\nPayU editor target: https://payu.in/business/buttons/113912660 (Button ID 113912660). Official PayU documentation says existing button details including fixed amount can be edited; clicking Update Button generates a new button code. Confirm the replacement code/link is reflected wherever the button is embedded before treating the change as complete.\n

- Opens Cloudflare, Firebase Console, and PayU merchant dashboard in Chrome.
- Checks whether each service appears to have an authenticated dashboard session.
- Displays the fixed PayU Payment Button ID: `113912660`.
- Provides fields for the intended INR price and intro video file.
- Does not collect or store passwords, cookies, API keys, merchant salt, or service-account secrets.

## Install in Chrome

1. Download this repository branch as a ZIP, or clone it.
2. Open `chrome://extensions`.
3. Enable **Developer mode**.
4. Choose **Load unpacked**.
5. Select the `admin-dashboard/chrome-extension` folder.
6. Click the extension icon to open the dashboard.
7. Open each provider and sign in manually. Then run the login checks.

## Important safety boundary

Version 0.1.0 is a login-verification shell, not yet an update-capable release. The write controls are intentionally locked. The live PayU Button editor, Cloudflare R2 upload flow, and Firebase Remote Config editor must be identified and tested against the authenticated UI before enabling automation. No update should be reported successful until the new values are read back from each provider.

## Planned update targets

- PayU: Payment Button ID `113912660` — edit the existing button's fixed amount.
- Firebase Remote Config: `india_target_price` and `intro_video_url`.
- Cloudflare: R2 object for the intro video, intended bucket `lsa-intro-video-private`, object key `intro/current.mp4`.

These targets are configuration references, not proof that the current account has the required permissions or that the bucket/object already exists.
