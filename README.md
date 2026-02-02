# GitHub Profile - UptimeAI Assignment

Angular app that replicates a GitHub user profile page with API integration and responsive UI.

## Features

- **Responsive UI** – Layout adapts to mobile, tablet, and desktop.
- **User profile (API)** – Left sidebar uses [GitHub Users API](https://api.github.com/users/shreeramk) for avatar, name, bio, company, location, email, blog, followers/following.
- **Contribution heatmap (API)** – Green heatmap uses GitHub GraphQL API (`contributionsCollection.contributionCalendar`). If the API fails (e.g. no token), a mock calendar is shown.
- **Tabs** – Repositories, Projects, and Packages tabs work via routing; content can be empty as per requirements.
- **Mock data** – Popular repositories, activity, and code review stats use mock data.
- **Styling** – CSS aligned with the provided GitHub-like design (header, sidebar, cards, footer).

## Run locally

If you see `EPERM` or cache errors when running `npm install`, fix npm cache ownership (once):

```bash
sudo chown -R $(whoami) ~/.npm
```

Then:

```bash
npm install
npm start
```

Open http://localhost:4200

## Build

```bash
npm run build
```

Output is in `dist/github-profile/`.

## Optional: Contribution graph with real data

GitHub GraphQL for `contributionsCollection` often requires an authenticated request. To use a token:

1. Create a [GitHub Personal Access Token](https://github.com/settings/tokens) with no scopes (read-only).
2. In `GithubService`, add an HTTP interceptor or pass `Authorization: Bearer <token>` for requests to `https://api.github.com/graphql`.

Without a token, the app falls back to a generated mock contribution calendar so the heatmap still displays.

## Tech stack

- Angular 18, standalone components, signals
- Angular Router for tabs
- HttpClient for GitHub REST and GraphQL
- ECharts (ngx-echarts) for the contribution heatmap
- CSS for layout and styling
