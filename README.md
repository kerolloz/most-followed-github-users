<h1 align="center">Most Followed GitHub Users</h1>
<p align="center">
  Display the top 50 most followed GitHub users in a particular country
  <br />
  <a href="https://gh-most-followed.pages.dev">gh-most-followed.pages.dev</a>
</p>
<p align="center">
  <img src="https://img.shields.io/static/v1?logo=svelte&label=&message=svelte&&color=white&style=for-the-badge" alt="svelte" />
  <img src="https://img.shields.io/static/v1?logo=Typescript&label=&message=Typescript&&color=white&style=for-the-badge" alt="ts" />
  <img src="https://img.shields.io/static/v1?logo=vite&label=&message=vite&&color=white&style=for-the-badge" alt="vite" />
</p>

![image](https://user-images.githubusercontent.com/36763164/230741220-5057221c-f1c0-4013-898b-1a4e9bb8e520.png)

## Getting Started

To get started with the project, follow these steps:

1. Clone the repository
1. Use Node.js 22 (see `.node-version`)
1. Install dependencies using `yarn install`
1. Update the `VITE_API_BASE_URL` variable in the `.env` file (and `VITE_SITE_URL` if you deploy elsewhere).
1. Start the development server using `yarn dev`

## Building for Production

To build the project for production, run the following command:

```bash
yarn build
```

Run `yarn run check` to type-check the project.

## Adding a country

Add an entry to `src/assets/countries.json` mapping the lowercase country name to its
[ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) code (used for the flag), for example `"egypt": "eg"`.
The sitemap is generated from this file at build time.

## Agent discovery

The site publishes machine-readable entry points for AI agents:

- `/.well-known/api-catalog`, `/openapi.json`, `/.well-known/ai-catalog.json`, `/llms.txt`
- `/.well-known/agent-skills/` (the index and its digests are generated at build time)
- Markdown versions of pages for `Accept: text/markdown`, plus `Link` headers, served by `functions/_middleware.ts` (Cloudflare Pages Functions; run `npx wrangler pages dev dist` to try it locally)
- WebMCP tools registered in the browser (`src/lib/webmcp.ts`)

## Issues

If you encounter any issues with the project, please report them on the GitHub issue tracker.

## Contributing

If you would like to contribute to the project, please follow these steps:

1. Fork the repository
2. Create a new branch for your feature or bug fix
3. Make your changes and commit them
4. Push your changes to your forked repository
5. Open a pull request
