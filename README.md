# xingwangcs.com

Static corporate website for **Xingwang International Limited** (Hong Kong), published at
**[https://xingwangcs.com](https://xingwangcs.com)** via GitHub Pages with HTTPS enforced.

## Tech

- Pure HTML5 + CSS + vanilla JavaScript (no frameworks, no build step)
- All icons / logo / favicon are SVG; large imagery is PNG
- Folder layout: `css/`, `js/`, `images/`
- Single locale: English

## Pages

| URL | File | Purpose |
| --- | --- | --- |
| `/` | `index.html` | Home |
| `/services.html` | `services.html` | Business Services (6 lines of business + mobile app) |
| `/culture.html` | `culture.html` | Corporate Culture (mission, values, timeline) |
| `/news.html` | `news.html` | News &amp; Insights |
| `/contact.html` | `contact.html` | Contact (form + map + FAQ) |
| `/privacy.html` | `privacy.html` | Privacy Policy (GDPR / CCPA / PIPL / LGPD / COPPA + 20 ad SDKs) |
| `/terms.html` | `terms.html` | Terms of Service |
| `/404.html` | `404.html` | Custom 404 |

## Deployment

- Hosted on GitHub Pages from the `main` branch
- Custom domain: `xingwangcs.com` (configured via `CNAME`)
- HTTPS enforced (Pages → Enforce HTTPS)
- `app-ads.txt` at the root

## Local preview

```bash
# from the repository root
python -m http.server 8000
# then open http://localhost:8000/
```

## Contact

- General: support@xingwangcs.com
- Key accounts: yangshiwei@xingwangcs.com
- Privacy: privacy@xingwangcs.com
- Office: RM 11, 9/F, THE CLOUD, 111 TUNG CHAU ST, Hong Kong
