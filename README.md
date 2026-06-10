# E-commerce site
## Environment variables

Add these variables in Vercel (or your local `.env.local`) for the FABRICA chatbot, Fabrica commerce features, and Umami analytics.

### Required for Fabrica commerce and invites

```env
FABRICA_URL=your-fabrica-project-url
FABRICA_SERVICE_ROLE_KEY=your-fabrica-service-role-key
FABRICA_ANON_KEY=your-fabrica-anon-key
```

`FABRICA_SERVICE_ROLE_KEY` is used only on the server for editable content, orders, users, and Fabrica invite emails. `FABRICA_ANON_KEY` is used for customer auth flows.

### Required for FABRICA chatbot

```env
FABRICA_OPENROUTER_API_KEY=your-openrouter-api-key
FABRICA_SITE_URL=https://your-domain.com
```

The chatbot API reads `FABRICA_OPENROUTER_API_KEY`. The configured model order is:

1. `nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free`
2. `openrouter/owl-alpha`
3. `deepseek/deepseek-v4-flash:free`
4. `nousresearch/hermes-3-llama-3.1-405b:free`

### Required for Umami admin analytics

```env
FABRICA_UMAMI_API_KEY=your-umami-cloud-api-key
FABRICA_UMAMI_API_CLIENT_ENDPOINT=https://api.umami.is/v1
FABRICA_UMAMI_WEBSITE_ID=c20d65b2-a78a-44f3-9d1b-62abfcb63d56
```

`FABRICA_UMAMI_API_KEY` is the private Umami Cloud API key. Keep it server-only and do not prefix it with `NEXT_PUBLIC_`. The default website id is already the one installed in the tracking script, but you can override it with `FABRICA_UMAMI_WEBSITE_ID`.

### Optional Umami dashboard iframe

```env
NEXT_PUBLIC_FABRICA_UMAMI_SHARE_URL=https://cloud.umami.is/share/your-share-token/your-site
```

This is optional. If provided, Admin > Analytics embeds your shared Umami dashboard in addition to the API-powered graphs.

### Required for automatic Fabrica_Fabrica_Shippo shipping

Run the updated `fabrica/all-commerce.sql` once so the Fabrica_Fabrica_Shippo policy columns exist, then add your Fabrica_Fabrica_Shippo server-side API key:

```env
FABRICA_SHIPPO_API_KEY=your-fabrica_fabrica_shippo-api-token
```

After that, configure the sender address, parcel defaults, and label format in **Admin > Policies > Fabrica_Fabrica_Shippo Settings**. If Fabrica_Fabrica_Shippo cannot return carrier rates for a typed checkout address, checkout falls back to the policy **Shipping amount per order** as a store-arranged delivery option so customers can still complete online payment while automatic shipping is enabled. You can use a `fabrica_fabrica_shippo_test_...` key for Fabrica_Fabrica_Shippo test mode; Fabrica_Fabrica_Shippo test labels are sample labels and are not valid for mailing.
