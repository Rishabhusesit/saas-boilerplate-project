---
outline: deep
---

# Resend

Learn how to set up and use Resend for sending emails in your application.

> SaasPilot comes configured with Resend, but you can easily integrate other email services if you prefer. An email provider is required for essential features such as email verification, password resets, and other transactional emails.

<img src="/resend.png" alt="SaasPilot Resend Email Setup" width="100%" />

## Setup

1. **Create a Resend Account**: Visit [Resend](https://resend.com/emails) and sign up for a new account if you haven’t already.
2. **Add Your Domain**: In the Resend dashboard, go to the [Domains](https://resend.com/domains) page and add your domain.
3. **Verify Your Domain**: Complete the DNS verification steps provided by Resend. After updating your DNS records, click `Verify DNS Records` in the dashboard.
4. **Generate an API Key**: Navigate to [API Keys](https://resend.com/api-keys) page and create an API key.
5. **Save Your API Key Securely**: Copy the API key immediately, as it will only be shown once. Add it to your project's `.env`.

::: code-group

```txt [.env]
AUTH_RESEND_KEY = re_xxxxxxxxxxxxxxxxxxxx;
```

:::

## Configuration

Make sure your `config.ts` is updated to match your Resend configuration. Pay special attention to the `from` addresses and `supportEmail` fields to ensure emails are sent from the correct addresses:

::: code-group

```ts [config.ts]
export const appConfig = {
  resend: {
    fromNoReply: `SaasPilot <noreply@resend.yourdomain.com>`,
    fromAdmin: `SaasPilot <yourname@resend.yourdomain.com>`,
    supportEmail: "support@yourdomain.com",
    resendKey: process.env.AUTH_RESEND_KEY
  }
};
```

:::
