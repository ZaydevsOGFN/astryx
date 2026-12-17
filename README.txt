ASTRYX WEBSITE
==============

Files:
- index.html   Home page
- status.html  Status dashboard
- styles.css   Shared styling
- status.js    Services/Regions tab behavior

Preview:
Open index.html in a browser. The Status link opens status.html.

Discord:
Both Discord buttons link to https://discord.gg/JkFKh5kyyc

Download:
The home-page download button intentionally says "Coming Soon" and is not clickable.

Status data:
The status page is a visual placeholder. It does not yet connect to a live monitoring provider, so it correctly says "Monitoring not connected" rather than showing invented uptime or service health.

Hosting:
Upload the contents of this folder to your web host's public website directory. For a .dev domain, configure HTTPS/SSL.


LIVE STATUS CONNECTION
======================
The status page now reads the live status from the ASTRYX backend:
  GET https://YOUR-BACKEND-HOST:3551/api/status

If the website is hosted on a different domain from the backend, add this
line immediately before status.js in status.html:
  <script>window.ASTRYX_STATUS_API = "https://YOUR-BACKEND-HOST:3551/api/status";</script>

The backend serves a public, read-only status endpoint. The Discord command
/setstatus is used to change the status. Available choices:
  Green - Operational
  Yellow - Updating
  Red - Down

Only users listed in Config/config.json -> moderators, or Discord server
administrators, can change the public status. Replace the placeholder
moderator ID with your own Discord user ID. Restart the backend after
installing the updated files so Discord can register the new slash command.
