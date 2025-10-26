---
outline: deep
---

# Stripe

SaasPilot comes with Stripe integration to manage payment and subscriptions. This guide covers setting up Stripe, creating subscription plans, generating keys, and configuring webhooks.

<img src="/stripe.png" alt="SaasPilot Stripe Setup" width="100%" />

<!-- ## Setting up Stripe account

If you don’t have a Stripe account yet, visit the [Stripe website](https://dashboard.stripe.com/register) to create one.
After your account is ready, proceed with the following steps:

1. Log in to your Stripe Dashboard
2. Navigate to the Developers section
3. Find your API keys (publishable key and secret key)

## Webhook Handling

Your backend API endpoint (e.g., `/api/webhook/stripe`) listens for selected Stripe webhook events. It verifies the incoming request using the webhook secret and processes the event. -->

## Setting up Stripe account

Configure your Stripe account settings:

1. **Account**: Create a new account on [Stripe](https://dashboard.stripe.com/register) and activate payments.
2. **Public Details**: In your [Account Settings > Public Details](https://dashboard.stripe.com/settings/public), add your website URL.
3. **Branding**: In [Settings > Branding](https://dashboard.stripe.com/settings/branding), add your logo and colors.
4. **Customer Emails**: In [Settings > Customer emails](#), turn on emails for successful payments & refunds.
5. **Customer Portal**: In [Settings > Billing > Customer Portal](https://dashboard.stripe.com/settings/billing/portal), consider activating the link to the customer portal if needed later.
6. **Fraud Prevention Rules**: In the dashboard search box, type 'rules' and click [Fraud Prevention > Rules](https://dashboard.stripe.com/radar/rules). Ensure the first 3D Secure rule ("Request 3D Secure if 3D Secure is required for card") is enabled. Consider turning on the second one ("Request 3D Secure if 3D Secure is supported for card"). Ensure payments are blocked if CVC verification fails.
7. **Test Mode**: Turn ON Test Mode in the dashboard.
8. **Product & Price**: Create a new product and associated price plan in the [Products](https://dashboard.stripe.com/products) section. Copy the Price ID (e.g., `price_1ju5GD...`).
9. **Configuration**: Add the copied Price ID to your application's configuration file (e.g., `config.ts` or similar, depending on your setup).

## Local Development Setup

Configure environment variables and webhooks for your local machine:

1. API Keys: [In Developers > API Keys](https://dashboard.stripe.com/apikeys) (while in Test Mode), copy your Publishable key (`pk*test*...`) and Secret key (`sk*test*...`).
2. Environment File: Add these keys to your `.env` file as `STRIPE_PUBLIC_KEY` and `STRIPE_SECRET_KEY` respectively.
3. Webhook Setup:
   - Install the [Stripe CLI](https://docs.stripe.com/stripe-cli) and log in stripe.
   - Forward webhook events to your local API endpoint using the command: `stripe listen --forward-to - localhost:3000/api/webhook/stripe` (adjust the port and path if necessary).
   - The CLI will provide a Webhook Signing Secret (`whsec\_...`).
4. Webhook Secret: Add this signing secret to your `.env` file as `STRIPE_WEBHOOK_SECRET`.

## Production Setup

Configure Stripe for your live application:

1. **Live Mode**: Turn OFF Test Mode in your Stripe Dashboard.
2. **Live API Keys**: In [Developers > API Keys](https://dashboard.stripe.com/apikeys), copy your live Publishable (`pk*live*...`) and Secret (`sk*live*...`) keys.
3. **Production Environment Variables**: Add the live keys and the live Price ID to your production environment variables (e.g., Vercel, Netlify).
4. **Live Webhook Endpoint**:
   - In [Developers > Webhooks](https://dashboard.stripe.com/webhooks), click "Add endpoint".
   - Set the **Endpoint URL** to your production domain + your webhook API path (e.g., `https://yourdomain.com/api/webhook/stripe`).
   - Select the necessary events to listen for (e.g., `checkout.session.completed, customer.subscription.updated, customer.subscription.deleted`).
   - Create the endpoint.
5. **Live Webhook Secret**: Copy the live Webhook Signing Secret (`whsec\_...`) provided after creating the endpoint.
6. **Production Webhook Secret**: Add this live signing secret as `STRIPE_WEBHOOK_SECRET` in your production environment variables.
