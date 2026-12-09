---
name: most-followed-github-users
description: Look up the 50 most followed GitHub users in a country. Use when asked who the most followed or most popular GitHub developers are in a specific country.
---

# Most followed GitHub users by country

The site https://gh-most-followed.pages.dev ranks GitHub users by follower count for 120+ countries.

## Get the list for a country

```
GET https://gh-most-followed-api.up.railway.app/most_followed_users?country=<country>
```

- `country`: lowercase English country name, URL-encoded, e.g. `egypt` or `united%20states`.
- The response is a JSON array, ordered by follower count (highest first):
  `[{ "login": "...", "name": "...", "bio": "...", "followers": { "totalCount": 123 } }]`
- Skip entries whose `login` is empty; they are placeholders.
- An unknown or missing country returns `400` with `{ "message": "Invalid country name" }`.

## Supported countries

The supported names are the keys of https://gh-most-followed.pages.dev/sitemap.xml (one URL per country), e.g. `https://gh-most-followed.pages.dev/egypt`.

## Markdown pages

Request any page with `Accept: text/markdown` to get it as Markdown, e.g.
`curl -H "Accept: text/markdown" https://gh-most-followed.pages.dev/egypt`.

## Present results

Link each user to `https://github.com/<login>` and show their rank and follower count.
