# Free-tier development with GitHub Codespaces

This repository includes a development-container definition at `.devcontainer/devcontainer.json`. It prepares Node.js 22 and installs the frontend and API dependencies when a Codespace is created.

## Zero-spend safety checklist

Do not create a Codespace until all of these are true:

1. Either no valid payment method is on the GitHub account, or a Codespaces product-level budget of $0 is configured with “Stop usage when budget limit is reached” enabled.
2. GitHub's Billing page confirms the account's included Codespaces allowance and current usage.
3. GitHub Free personal accounts currently include 120 compute core-hours and 15 GB-month of Codespaces storage per month. On a 2-core machine, 120 core-hours is approximately 60 active clock-hours. The allowance resets each billing cycle.
4. You will select the smallest available machine (2 cores), avoid additional storage, and stop the Codespace when finished.
5. You will not enable a paid plan, paid trial, spending above $0, or billing authorization.

If there is no valid payment method on the account, GitHub documents that Codespaces usage is blocked when the included quota is exhausted. If any valid payment method is listed, do not create a Codespace until a Codespaces product-level budget of $0 with “Stop usage when budget limit is reached” is confirmed. If the budget controls are unavailable or unclear, do not create a Codespace. Use a local editor or another browser-based environment with a clearly stated free allowance instead.

## Create a Codespace only after the checklist passes

1. Open GitHub Billing at https://github.com/settings/billing and select **Budgets and alerts**. If available, choose **New budget → Product-level budget → Codespaces**, set the amount to **$0**, and enable **Stop usage when budget limit is reached**. This is the hard-stop setting; email alerts alone do not stop usage.
2. Only after the hard stop is confirmed (or you have verified that no valid payment method is on file), open the repository and select Code → Codespaces → Create codespace on `setup/codespaces-free-devcontainer`.
3. Select the smallest machine type offered (2 cores).
4. Wait for the container setup to install dependencies.
5. Start the frontend from the terminal:

   ```bash
   cd platform/app
   npm run dev
   ```

6. The forwarded port 5173 opens the Nova learner app preview.

The API requires local environment configuration and a database connection. Do not paste production database credentials into chat, commit them, or use the production database for development. Use a separate development database/branch and local-only environment variables.

## Cost and lifecycle

- This configuration does not create a Codespace or incur compute charges by itself.
- A Codespace uses the account's included allowance while running; stopping it releases compute but its storage may remain.
- Delete the Codespace when the work is complete if you no longer need its stored environment.
- Do not treat Codespaces or GitHub Actions as a 24/7 virtual machine.
- GitHub Actions workflows should be run only when needed and within the repository/account's free allowance.
