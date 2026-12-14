# readdir.dev

Personal blog built with Next.js

## Development

Install [gitleaks](https://github.com/gitleaks/gitleaks) before committing. A Husky `pre-commit` hook scans staged changes for secrets and blocks the commit if any are found.

```sh
brew install gitleaks
```

Run the scan manually:

```sh
npm run secrets:staged
```

## Tech Stack

- Next.js
- TypeScript
- Tailwind CSS
- Shadcn UI

MIT @ rajikaimal