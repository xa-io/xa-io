# XA-IO profile
Open XA-IO-preview.html beside this folder to review the saved snapshot offline. It follows the system color preference. Narrow preview windows stack cards for readability. GitHub controls the actual page layout and can cache images.

## Rebuild
Use Node 24 and PowerShell 7 from this directory. No npm install is needed. Skip the first line to render offline.

```powershell
node scripts/fetch.mjs
node scripts/render.mjs --preview
pwsh -File scripts/check.ps1
```

Stop on a failed command. The fetcher writes generated/public.json only after all required sources succeed. A missing feed, rate limit or unexpected calendar format can delay the entire update. Check the Actions logs and retry manually. GitHub Actions only publishes after validation succeeds.

## Customize
- config/profile.json controls introduction, HTTPS links, project order, exclusions and sections. Excluding a repository removes it from repository metrics, not the account calendar. Set animation to 0 to disable motion or 1 for normal speed. Change banner to a different local SVG path to replace the generated banner.
- config/applications.json and config/plugins.json contain ordered rows of display name, short description, page slug, PNG basename and GitHub repository name. Use the exact feed name for plugins. Place icons in assets. Review new public tools before adding them. Only the two desktop apps with confirmed stats endpoints are queried in fetch.mjs.
- config/theme.json sets font, colors and language palette. Theme arrays represent background, panel, outline, main text, secondary text and accent. scripts/banner.mjs draws the crystals and starfield.
- Generated graphics and README are replaced on refresh. When retiring cards, remove their unused light and dark files from generated after rendering. Original logo and product artwork come from Aethertek. XA Zod uses the Aethertek logo.

## Sources and scope
GitHub totals include all owned public repositories except exclusions, including any forks. Downloads count GitHub installer and distribution packages across all published releases including prereleases. Repeat downloads and automatic updates count. Source, documentation, checksums and signatures are excluded. Set repository-specific filename allowlists in config/packages.json with case-insensitive regular expressions. Unlisted repositories use the default installer and packaged archive rules in scripts/packages.mjs. Latest stable tags omit prereleases. Push dates use UTC. Language shares use GitHub bytes. The calendar uses the public contribution page including any anonymized counts. Aethertek download totals are separate from GitHub totals and do not count unique users. Plugin versions come from the public x.json feed with the XA repository manifest as fallback. Only versions are retained. No website download estimate is made for Auto 2FA Launcher.

## Publication
When approved, publish this directory's contents including .github at the root of the public xa-io/xa-io repository. Keep the preview outside it. Enable Actions and permit the workflow to write contents to the default branch. Run Refresh Aethertek profile manually to verify. It runs at 00:17, 06:17, 12:17 and 18:17 UTC using the built-in token. Do not store credentials in this folder.

