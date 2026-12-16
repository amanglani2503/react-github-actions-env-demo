const appEnvironment = import.meta.env.VITE_APP_ENV || "not set";
const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || "not set";

function InfoCard({ title, children }) {
  return (
    <section className="card">
      <h2>{title}</h2>
      {children}
    </section>
  );
}

export default function App() {
  return (
    <main className="page">
      <header className="hero">
        <p className="eyebrow">HANDS-ON DEMO · REACT + GITHUB ACTIONS</p>
        <h1>Environment variables, secrets & environments</h1>
        <p>
          This page shows the <strong>public build configuration</strong> that
          Vite embedded into this React app. GitHub Actions also checks that a
          demo secret exists, without printing its value.
        </p>
      </header>

      <div className="grid">
        <InfoCard title="1. React build-time variables">
          <p className="muted">Read from Vite's import.meta.env at build time.</p>
          <dl>
            <dt>VITE_APP_ENV</dt>
            <dd>{appEnvironment}</dd>
            <dt>VITE_API_BASE_URL</dt>
            <dd className="url">{apiBaseUrl}</dd>
          </dl>
          <p className="warning">
            Anything prefixed with <code>VITE_</code> is bundled for the
            browser. Treat it as public; never put passwords, API private keys,
            or tokens here.
          </p>
        </InfoCard>

        <InfoCard title="2. GitHub Actions secrets">
          <p>
            A secret is for sensitive values used by workflow steps, such as a
            deployment token. The workflow in this repo checks whether
            <code> DEMO_DEPLOY_TOKEN</code> is present, but never prints it.
          </p>
          <p className="pill">Secret values are not displayed in this app</p>
          <p className="muted">
            GitHub Actions secrets are not automatically available to React.
            Passing a secret into a VITE_ variable would expose it to every
            browser user.
          </p>
        </InfoCard>

        <InfoCard title="3. GitHub repository environments">
          <p>
            Choose <strong>staging</strong> or <strong>production</strong> when
            manually running the workflow. Each environment can have its own
            variables, secrets, and protection rules.
          </p>
          <ul>
            <li>Staging can use a staging API URL and staging token.</li>
            <li>Production can require reviewer approval before the job runs.</li>
            <li>Environment-scoped values are available only to jobs that reference that environment.</li>
          </ul>
        </InfoCard>

        <InfoCard title="4. Try it locally">
          <ol>
            <li>Copy <code>.env.example</code> to <code>.env.local</code>.</li>
            <li>Set <code>VITE_APP_ENV=local</code> and a public API URL.</li>
            <li>Run <code>npm install</code>, then <code>npm run dev</code>.</li>
            <li>Change a value and restart/rebuild to see the difference.</li>
          </ol>
        </InfoCard>
      </div>

      <footer>
        <strong>Key idea:</strong> variables configure; secrets protect
        sensitive values; environments group deployment-specific configuration
        and protection rules.
      </footer>
    </main>
  );
}