# React + GitHub Actions: environment variables, secrets & environments

A small Vite + React repo designed to make three GitHub Actions concepts visible:

1. **Environment variables** configure a process or a workflow/job/step. Their scope depends on where they are declared.
2. **Secrets** hold sensitive values (tokens/passwords). Workflows reference them through `secrets.*`; this demo checks presence without printing the value.
3. **GitHub environments** (here: `staging` and `production`) group deployment-specific variables/secrets and can enforce protection rules such as required reviewers.

## 1. Run the React app locally

```bash
cp .env.example .env.local
npm install
npm run dev
```

Open the local URL printed by Vite. The page reads:

- `VITE_APP_ENV`
- `VITE_API_BASE_URL`

Vite replaces these values during the build. They are part of the client-side JavaScript and are therefore **public**. Never put a secret in a `VITE_` variable.

To test a production-like build:

```bash
npm run build
npm run preview
```

## 2. Add this project to GitHub

Create an empty GitHub repository, then push this project:

```bash
git init
git add .
git commit -m "Add React GitHub Actions environment demo"
git branch -M master
git remote add origin https://github.com/YOUR-USER/YOUR-REPO.git
git push -u origin master
```

The `React CI` workflow runs on pushes to `master` and pull requests. It builds the app with public CI configuration.

## 3. Create GitHub repository environments

In the repository, open **Settings → Environments**.

Create two environments with these exact names:

- `staging`
- `production`

Inside **each** environment, add an environment variable:

| Name | Staging example | Production example |
|---|---|---|
| `API_BASE_URL` | `https://staging-api.example.com` | `https://api.example.com` |

Use your own harmless example URLs if you do not have APIs. These values are public configuration, not credentials.

Inside **each** environment, add an environment secret:

- Name: `DEMO_DEPLOY_TOKEN`
- Value: a dummy test string, e.g. `staging-demo-token` / `production-demo-token`

This is only to demonstrate secret scoping. Do not use a real production credential for this exercise.

For the production environment, optionally configure **Required reviewers** under its deployment protection rules. When the workflow targets production, GitHub pauses the job for approval before it can access the protected environment's values and proceed. Availability of protection features can depend on repository visibility and plan.

## 4. Run the environment demo

1. Open the repository's **Actions** tab.
2. Select **Environment and secrets demo**.
3. Click **Run workflow**.
4. Choose `staging` and run it.
5. Repeat with `production`.

Compare the logs:

- `TARGET_ENV` comes from the workflow dispatch input.
- `vars.API_BASE_URL` comes from the selected GitHub environment.
- `secrets.DEMO_DEPLOY_TOKEN` comes from that environment's secret store.
- The secret is only checked for presence; its value is never echoed.
- The React build receives `VITE_APP_ENV` and `VITE_API_BASE_URL`, which are intentionally public.

## 5. Understand the scopes

| Where declared | Example | Scope |
|---|---|---|
| Workflow `env:` | `BUILD_LABEL` | All jobs and steps in that workflow |
| Job `env:` | `BUILD_LABEL` | All steps in that job |
| Step `env:` | `VITE_APP_ENV` | Only that step |
| Repository variable | `vars.SOME_NAME` | Available to workflows in the repository (subject to context/precedence rules) |
| Repository secret | `secrets.SOME_TOKEN` | Available to workflows that are permitted to use it |
| Environment variable/secret | `vars.API_BASE_URL`, `secrets.DEMO_DEPLOY_TOKEN` | Job must declare `environment: staging` or `environment: production` |

A more specific `env` declaration overrides a less specific one when the same name is set at multiple levels.

## 6. Important distinctions

### `env:` versus `vars.*` versus `secrets.*`

- `env:` defines environment variables for workflow execution.
- `vars.NAME` reads a GitHub Actions configuration variable (not sensitive).
- `secrets.NAME` reads a GitHub Actions secret (sensitive).
- These are different mechanisms, even though a workflow step can map any of them into its process environment.

### GitHub environment versus operating-system environment variable

A GitHub **environment** is a deployment target/configuration boundary such as `staging` or `production`. A process **environment variable** is a name/value pair such as `API_BASE_URL`. A GitHub environment can provide variables and secrets to a job.

### Build-time versus runtime React configuration

This demo uses Vite. `VITE_*` values are injected at build time. Changing a GitHub variable does not magically change an already-built static website; you need to build again. A frontend cannot keep a value secret because browser users can inspect the delivered code and network requests.

## 7. Workflow files

- `.github/workflows/ci.yml` — automatic CI build on push/PR; demonstrates workflow/job/step environment-variable scope.
- `.github/workflows/deploy-demo.yml` — manual run; selects a GitHub environment, reads its variable and secret, then builds with public environment-specific configuration.

This is intentionally a **deployment demo**, not a real deployment. It does not publish the `dist/` folder to a hosting provider. Add a hosting/deployment action only after you understand the configuration and secret boundaries.

## Quick mental model

- **Variable:** configuration; usually safe to display if it is genuinely non-sensitive.
- **Secret:** sensitive input; pass only to the step that needs it; never print it.
- **Environment:** named deployment context that can supply its own variables/secrets and require approval.
