# Deployment

Live website: https://karonpey.com/
Hosting: Cloudflare Pages. Project: `karon-portfolio`.

The website currently uses a manually uploaded production build. Pushing to
GitHub does not automatically update the live site.

1. From `web/`, run `npm ci` and `npm run build`.
2. Run `npm run preview` and check the model, language switch and project details.
3. Upload the contents of `web/dist/` to a Cloudflare Pages production deployment.
4. Verify the deployed site over HTTPS.

The repository's model uses lossless WebP textures and is below Pages' 25 MiB
asset limit. The redistributed environment map is a documented CC0 asset; its
lighting may differ from the existing live deployment. See NOTICE.
