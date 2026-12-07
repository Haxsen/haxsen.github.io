# haxsen.github.io

My personal site, DevSecOps engineer (cloud and Web3). Static Next.js export deployed to GitHub Pages.

| Route | What it is |
| --- | --- |
| `/` | Profile: security projects, experience, products, contact |
| `/hxquant` | hxQuant, ML crypto trading engine (simulated results, growth chart, monthly heatmap) |
| `/hxslst` | hxSLST, ERC-4626 liquid-staking vault (in development) |
| `/portfolio` | Redirects to `/` for old links |

## Updating content

- Profile, experience and projects: [`src/data/profile.ts`](src/data/profile.ts). Keep [`CVnew.md`](CVnew.md) in step.
- hxQuant live record: the section is commented out in [`src/app/hxquant/page.tsx`](src/app/hxquant/page.tsx). To show it, uncomment it, re-add the import, and keep `LIVE_RECORD` / `LIVE_AS_OF` in [`src/data/hxquant.ts`](src/data/hxquant.ts) current.
- Certifications: add to `CERTIFICATIONS` in [`src/data/profile.ts`](src/data/profile.ts) and put the badge image in [`public/badges/`](public/badges/). The home page, hero strip and JSON-LD update from that list.
- CV download: [`public/HassanAliDevSecOpsEngineerCV.pdf`](public/HassanAliDevSecOpsEngineerCV.pdf), printed from [`cv/cv.html`](cv/cv.html). After editing it, reprint with headless Chrome, then copy it over the old file name so existing links (LinkedIn, past applications) get the current CV:

  ```bash
  chrome --headless=new --no-pdf-header-footer --print-to-pdf=public/HassanAliDevSecOpsEngineerCV.pdf cv/cv.html
  cp public/HassanAliDevSecOpsEngineerCV.pdf public/HassanAliWeb3DevSecOpsEngineerCV.pdf
  ```

## Develop

```bash
npm ci
npm run dev      # http://localhost:3000
npm run build    # static export to ./out
```

`package.json` overrides `postcss` with the project's own version, because Next.js 15.5 pins postcss 8.4.31, which has known vulnerabilities. Next.js 16 ships a patched postcss, so remove the override after upgrading.

## Contact

[haxsenmail@gmail.com](mailto:haxsenmail@gmail.com) · [t.me/haxsen](https://t.me/haxsen) · [linkedin.com/in/haxsen](https://www.linkedin.com/in/haxsen/)
