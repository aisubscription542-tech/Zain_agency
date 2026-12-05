Zain website - static multi-page site (Arabic at /, English at /en/).

Deploy on Vercel (or any host): upload everything in this folder to the project root and deploy.
Domain is already set to https://zainagency.vercel.app in canonical, hreflang, sitemap.xml and robots.txt.
If you move to a custom domain later:  python3 set-domain.py https://newdomain.com  (replaces the old domain) - or ask Claude to rebuild.

After deploy check:
  /robots.txt   /sitemap.xml   /services/seo/   /en/services/seo/   /work/maw/
Then add the site in Google Search Console and submit /sitemap.xml
