# Vercel Deployment Guide for Fabrica E-commerce

When deploying this project to Vercel, you need to add the following environment variables. All variables have been rebranded with the `FABRICA_` prefix.

## Environment Variable Mapping

| Original Variable Name | **New Variable Name (Use in Vercel)** | Description |
| :--- | :--- | :--- |
| `SUPABASE_URL` | `FABRICA_URL` | Your Supabase project URL |
| `SUPABASE_SERVICE_ROLE_KEY` | `FABRICA_SERVICE_ROLE_KEY` | Your Supabase service role key (Server-side) |
| `SUPABASE_ANON_KEY` | `FABRICA_ANON_KEY` | Your Supabase anonymous key |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | `NEXT_PUBLIC_FABRICA_ANON_KEY` | Public alias for the anonymous key |
| `SHIPPO_API_KEY` | `FABRICA_SHIPPO_API_KEY` | Your Shippo API key |
| `OPENROUTER_API_KEY` | `FABRICA_OPENROUTER_API_KEY` | Your OpenRouter API key for the AI chatbot |
| `NEXT_PUBLIC_SITE_URL` | `FABRICA_SITE_URL` | Your production site URL (e.g., https://your-site.vercel.app) |
| `UMAMI_API_KEY` | `FABRICA_UMAMI_API_KEY` | Your Umami API key |
| `UMAMI_WEBSITE_ID` | `FABRICA_UMAMI_WEBSITE_ID` | Your Umami website ID |
| `NEXT_PUBLIC_UMAMI_SHARE_URL` | `NEXT_PUBLIC_FABRICA_UMAMI_SHARE_URL` | Public share URL for Umami dashboard |
| `RAZORPAY_KEY_ID` | `FABRICA_RAZORPAY_KEY_ID` | Your Razorpay Key ID |
| `RAZORPAY_KEY_SECRET` | `FABRICA_RAZORPAY_KEY_SECRET` | Your Razorpay Key Secret |

## How to add these in Vercel:
1. Go to your project on the Vercel Dashboard.
2. Click on **Settings** > **Environment Variables**.
3. Add each **New Variable Name** and its corresponding value.
4. Redeploy your project for the changes to take effect.
