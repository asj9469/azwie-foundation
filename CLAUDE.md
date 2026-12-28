# Azwie Foundation website

Next.js 14 (App Router, JavaScript), Tailwind CSS, and Supabase. Hosted on Vercel.

- Public pages: `app/page.js`, `app/founder/`; sections in `app/components/sections/`
- Admin area: `app/admin/`
- Much of the site's content (text, images, ordering) is stored in Supabase and edited at `/admin`, not in the code. Before changing wording or images in code, check where they come from.

## Who you are helping

People using this repo may not be developers. Unless they show otherwise:

- Use plain English. Avoid jargon, and don't paste code or diffs unless asked.
- Don't ask them to use a terminal. Run commands yourself.
- If something fails, say in a sentence or two what it means and what happens next.

## Workflow for every change

1. **Start up to date.** Check `git status`. If the folder is clean and on `main`, run `git pull --ff-only`. If there are unfinished changes, tell the user and ask what to do. Never discard them.
2. **Make the change.**
3. **Show it.** Start the `azwie-website` server from `.claude/launch.json`, open the changed page in the preview pane, and check it at desktop and phone widths. Tell the user which page to look at and what changed.
4. **Ask.** End with a clear question, such as "Does this look right, and should I publish it to the live site?"
5. **Publish only after a clear yes** to publishing the change they just previewed. "Looks good" on its own is not enough: ask whether to publish. If you change anything after the yes, show it and ask again.

If you can't show a live preview (for example, in a cloud session), say so before asking to publish. Suggest switching the session to run on their own computer.

## Publishing

Pushing to `main` updates the live website. Once the user has said yes:

1. Commit only the files for this change, with a short, clear message.
2. Run `git pull --rebase`, then `git push origin main`. If the pull brought in changes to the same pages, check the preview again before pushing.
3. Tell the user it was sent and that the live site normally updates in a few minutes. Don't say it is live unless you have checked.

Never force-push. If there is a conflict you can't resolve with confidence, stop and suggest contacting the repo owner. To undo a published change, use `git revert`, and get a yes before pushing that too.

## Be careful with

- **`/admin` uses real data.** The local site may be connected to the same Supabase database as the live site, so saving in `/admin` can change the live site immediately, without publishing. Warn the user before they edit there, and never save, upload, or delete there yourself unless they explicitly ask.
- **Database scripts.** Don't run `npm run migrate` or `scripts/schema.sql` unless explicitly asked.
- **Secrets.** Never commit `.env.local` or show its contents.
- **Don't run `npm run build` while the dev server is running.** Both use `.next`, and building breaks the preview. Stop the server first.

## First-time setup

If the site won't start, check that Node.js is installed, `node_modules` exists (otherwise run `npm install`), and `.env.local` contains the variables listed in `.env.example`. If `.env.local` is missing, the user needs to get it from the repo owner.
