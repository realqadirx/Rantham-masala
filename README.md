# RANTHAM website

Trade enquiry website for RANTHAM spices, for wholesalers, distributors, retailers and food businesses. Buyers browse the range, build an enquiry list and press one **Send Enquiry** button. The server sends it to the business by email and WhatsApp at the same time. There are no prices on the site: the business replies to each enquiry with a quotation.

It has no database, accounts, online payment or admin panel. Enquiries live in the business inbox and WhatsApp.

**Built with:** Next.js (App Router), JavaScript, Tailwind CSS, React Context, Lucide icons and Nodemailer.

## Run it

You need Node.js 20.12 or newer.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000. The site works without any settings. Email and WhatsApp sending stay switched off until you add them.

| Command | What it does |
| --- | --- |
| `npm run dev` | Local development |
| `npm run build` then `npm start` | Production build |
| `npm run lint` | Code checks |
| `npm run check:launch` | Lists every placeholder, missing setting and pending approval |

## Settings

Put these in `.env.local` on your computer, and in your host's environment settings for the live site. Never commit real values.

| Name | What it is |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Live address, for example `https://www.example.com` |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Public number for the "chat with us" link, and the default enquiry recipient. Country code first, digits only: `91XXXXXXXXXX` |
| `SMTP_HOST`, `SMTP_PORT` | Leave as `smtp.gmail.com` and `465` for Gmail |
| `SMTP_USER` | Gmail address that sends the emails |
| `SMTP_PASS` | Gmail App Password for that address |
| `MAIL_FROM` | Sender of enquiry emails. Must be the same address as `SMTP_USER` |
| `OWNER_EMAIL` | Inbox that receives every trade enquiry |
| `ENQUIRY_RECEIVER_EMAIL` | Inbox for contact messages and newsletter sign-ups. Falls back to `ORDER_RECEIVER_EMAIL` (older name), then `SMTP_USER` |
| `WHATSAPP_ACCESS_TOKEN`, `WHATSAPP_PHONE_NUMBER_ID` | WhatsApp Business Cloud API credentials from Meta |
| `WHATSAPP_TEMPLATE_NAME`, `WHATSAPP_TEMPLATE_LANGUAGE` | The approved enquiry template, for example `new_trade_enquiry` and `en` |
| `WHATSAPP_API_VERSION` | Graph API version, default `v23.0` |
| `WHATSAPP_ENQUIRY_TO` | WhatsApp number that receives enquiries, if different from the public one |
| `SEND_CUSTOMER_COPY` | `false` stops the copy emailed to buyers who give an email address |

`NEXT_PUBLIC_` values are visible to visitors and are fixed at build time, so rebuild after changing them. The SMTP values are only read on the server.

### Gmail App Password

1. Turn on 2-Step Verification for the Gmail account.
2. Create an App Password by following [Google's steps](https://support.google.com/accounts/answer/185833).
3. Put it in `SMTP_PASS`. The normal account password won't work.

Gmail limits how many emails an account can send per day. If enquiries grow, move to a transactional email service. Only the `SMTP_` settings need to change.

## Where to change things

All content is in `src/data`. No other file needs editing for day-to-day changes.

| To change | Edit |
| --- | --- |
| Contact details, social links, packs per carton for each size, minimum order, enquiry units, business types | `site.js` |
| Products, featured picks, pack sizes (100 g, 500 g, 1 kg) | `products.js` |
| Who we supply, enquiry steps | `trade.js` |
| Descriptions, ingredients, storage, nutrition | `product-details.js` |
| Categories | `categories.js` |
| Homepage slider | `hero.js` |
| Recipes | `recipes.js` |
| Journal articles and cooking tips | `journal.js` |
| Our Story milestones | `story.js` |
| Quality points, certificates | `quality.js` |
| FAQ | `faqs.js` |
| Policies | `policies.js` |
| Menus | `navigation.js` |

To add a product, copy an entry in `products.js` and `product-details.js`, keep the same `slug` in both, and add two images to `public/images/products`: `<slug>-angle.webp` and `<slug>-front.webp`.

## How enquiries work

Buyers add products to an enquiry list (saved in their browser) with a rough quantity in cartons or packs, then fill in their business details on `/enquiry`. A general enquiry with no products is allowed if it has a message.

**One button, two channels:** the browser sends the list and business details to `/api/enquiry`. The server checks every field, looks product names up again from the catalogue and gives the enquiry a reference such as `EQ-261221-K7QP`. Then it sends it, at the same time:

- **by email** to `OWNER_EMAIL` through Gmail SMTP (`src/lib/mailer.js`), with a copy to the buyer if they gave an email address, and
- **by WhatsApp** to the business number, through Meta's WhatsApp Business Cloud API, using an approved template.

The buyer sees "sent" once at least one channel accepts it. A channel that fails or isn't set up is logged on the server; the other still goes through. Only if both fail does the buyer see an error, with their list still saved.

**Setting up WhatsApp sending:** create a Meta Business account and a WhatsApp Business phone number, then in WhatsApp Manager create a **Utility** template (for example `new_trade_enquiry`, English) with five body variables: reference, business, contact, products and message. The suggested wording is in `src/services/whatsappCloudService.js`. Once Meta approves it, add the `WHATSAPP_*` settings. Meta charges per template message, so check current pricing first.

**Spam protection:** hidden field, minimum fill time, same-site check, size limit, and 8 submissions per 10 minutes for each visitor. The limit is kept in memory, so hosts that run several copies of the app apply it per copy. If spam becomes a problem, add your host's firewall rules or a captcha.

## Before launch

Run `npm run check:launch`, then work through this list:

- [ ] Real contact details, WhatsApp number, FSSAI licence number and social links
- [ ] Carton size and minimum order in `site.js` (or leave them as "Confirmed with your quote")
- [ ] Ingredients and allergens for each product checked against the pack label
- [ ] FAQ answers in [square brackets]: supply areas, payment methods, shelf life, private label and export
- [ ] Trade copy (who we supply, distributor wording, hero slides) approved by the business
- [ ] Policies reviewed by the business and a legal adviser, then `POLICIES_APPROVED = true`
- [ ] One test enquiry by email and one by WhatsApp on the live site
- [ ] Site checked on an iPhone (Safari), an Android phone and in Firefox
- [ ] Manager approval to publish, then Head of Department approval for legal pages and public statements

## Hosting

Any host that runs Next.js with Node.js works. Static-only hosting won't, because enquiries need the server. Choose an Indian region such as Mumbai if the host offers one, so pages and enquiry emails respond faster.

## Project layout

```
public/images     Photos, packs and icons
scripts           Launch check
src/app           Pages and API routes
src/components    Interface, grouped by area
src/context       Enquiry list and open panels
src/data          All content
src/lib           Enquiry lines, search, validation, SEO
src/services      Email and WhatsApp
```

Photo sources are in [docs/IMAGE-CREDITS.md](docs/IMAGE-CREDITS.md).
