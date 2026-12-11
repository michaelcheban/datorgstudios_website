# Datorg Studios Website — Project Instructions

## Publishing

Project repository: `C:\Users\micha\Developer\datorgstudioswebsite`

- GitHub repository: `https://github.com/michaelcheban/datorgstudios_website`
- Remote: `origin`
- Production branch: `main`
- Hosting: Cloudflare Pages, connected to GitHub for automatic deployment
- Live website: `https://datorgstudios-website.pages.dev`

### Explicit authorization required

During normal development, edit and validate the website locally. Keep local development separate from production publishing. Never publish automatically after ordinary edits.

Only start the publishing workflow when the user explicitly asks to publish, for example: “Publish changes,” “Publish the website,” “Push the update,” “Deploy the website,” “Commit and push,” or an equivalent instruction requesting publication. An explicit publication request authorizes the normal Git commit and push workflow; do not ask for redundant confirmation.

### Publishing workflow

When publication is explicitly requested, complete all of these steps:

1. Verify that the current directory is the correct project repository.
2. Verify the Git remote and current branch.
3. Check Git status and review all changes.
4. Check for remote changes and safely reconcile them when necessary.
5. Run the production build with `npm run build`.
6. Run the existing link validation and relevant automated tests.
7. Fix build or validation errors before publishing; never bypass failed builds or tests.
8. Ensure secrets, credentials, environment files, generated build files, and unnecessary dependencies are not included.
9. Stage only the intended website changes. Do not commit unrelated files.
10. Generate a concise, descriptive commit message based on the actual changes.
11. Commit the changes.
12. Push the commit to `origin main`.
13. Verify that the push succeeded.
14. Check Cloudflare deployment status if accessible. Do not claim deployment succeeded unless verified.
15. Report the publishing results.

### Safety and reliability

- Never force-push.
- Never overwrite or discard existing work.
- Never commit secrets or credentials.
- Never silently resolve significant merge conflicts; report them and stop for guidance.
- If authentication is required, notify the user.
- If there are no changes to publish, report that the website is already up to date.
- Cloudflare Pages deploys commits pushed to `main`; no manual Wrangler deployment is needed.

### Publishing report

After publishing, report:

- Summary of changes
- Commit message and commit hash
- Build and validation results
- GitHub push status
- Cloudflare deployment status, if available
- Live website URL
- Any remaining issues
