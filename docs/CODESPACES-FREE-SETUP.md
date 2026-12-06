# Free-tier development with GitHub Codespaces

This repository includes a development-container definition at `.devcontainer/devcontainer.json`. It prepares Node.js 22 and installs the frontend and API dependencies when a Codespace is created.

## Zero-spend safety checklist

Do not create a Codespace until all of these are true:

1. The GitHub account has no payment method available for Codespaces or other usage-based billing.
2. GitHub's Billing page confirms the account's included Codespaces allowance and current usage.
3. You understand that the included allowance is finite; once it is exhausted, stop using Codespaces for the rest of the monthly cycle.
4. You will select the smallest available machine (2 cores), avoid additional storage, and stop the Codespace when finished.
5. You will not enable a paid plan, paid trial, spending above $0, or billing authorization.

If GitHub requires a payment method or does not clearly show that overage is blocked, do not create a Codespace. Use a local editor or a browser-based terminal with a clearly stated free allowance instead.

## Create a Codespace only after the checklist passes

1. Open the repository and select Code → Codespaces → Create codespace on `setup/codespaces-free-devcontainer`.
2. Select the smallest machine type offered.
3. Wait for the container setup to install dependencies.
4. Start the frontend from the terminal:

   ```bash
   cd platform/app
   npm run dev
   ```

5. The forwarded port 5173 opens the Nova learner app preview.

The API requires local environment configuration and a database connection. Do not paste production database credentials into chat, commit them, or use the production database for development. Use a separate development database/branch and local-only environment variables.

## Cost and lifecycle

- This configuration does not create a Codespace or incur compute charges by itself.
- A Codespace uses the account's included allowance while running; stopping it releases compute but its storage may remain.
- Delete the Codespace when the work is complete if you no longer need its stored environment.
- Do not treat Codespaces or GitHub Actions as a 24/7 virtual machine.
- GitHub Actions workflows should be run only when needed and within the repository/account's free allowance.
