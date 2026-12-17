# Carepit Pro website

Next.js website. Pages: Home, Services (with a page for each of the six services), Accessories, Guides (with four guides), About, Questions, Contact and Privacy.

## Run it

You need Node.js 20.9 or newer.

```
npm install
npm run dev
```

Open http://localhost:3000.

## Set up the enquiry email

1. Copy `.env.example` to `.env.local`.
2. Fill in the mailbox that sends the enquiries (`SMTP_...`) and the address that receives them (`ENQUIRY_TO`).
3. Restart the website and send a test enquiry from the Contact page.

With Gmail, turn on 2-step verification and create an app password. The normal password will not work.
If the settings are missing, the form tells the visitor that the message was not sent.
When a visitor gives an email address, pressing Reply in your inbox answers them directly.

## Change the content

| What | Where |
|---|---|
| Phone, WhatsApp, email, opening hours, Instagram, map | `lib/site.ts` |
| Service names, accessories, steps, coating comparison, questions | `lib/content.ts` |
| Text on each service page | `lib/services.ts` |
| Guides (add one to the list and its page appears) | `lib/guides.ts` |
| Privacy notice | `app/privacy/page.tsx` |
| Photos | `public/images` (keep the same file names) |
| Home page video | `public/video` (`services-wide.mp4` 16:9 for computers, `services-tall.mp4` 4:5 for phones) and the still pictures `public/images/video-wide.jpg` and `video-tall.jpg` |
| Colours and styles | `app/globals.css` |

Set `phone` at the top of `lib/site.ts` once: it is used for calls and WhatsApp. Until then, `npm run dev` shows a placeholder number and the published website shows none.
Contact details left empty in `lib/site.ts` stay hidden on the website.

## Put it online

The enquiry form needs hosting that runs Node.js. Plain file-only hosting will show the pages but cannot send the email.

### On Vercel

1. Import the GitHub repository in Vercel. The default Next.js settings are correct.
2. Open the project's environment variables settings and add these for Production (and Preview, if you want to test the form there):

   | Name | Value |
   |---|---|
   | `ENQUIRY_TO` | `info@carepitpro.com,hayathrosh@carepitpro.com` (separate addresses with commas) |
   | `SMTP_HOST` | `smtpout.secureserver.net` (GoDaddy email) |
   | `SMTP_PORT` | `465` (or `587` if your provider asks for it). Vercel blocks port 25. |
   | `SMTP_USER` | `info@carepitpro.com` |
   | `SMTP_PASS` | The password of that mailbox. Mark it as sensitive. |
   | `ENQUIRY_FROM` | Optional. Only if the sender differs from `SMTP_USER` and your provider allows it. |
   | `NEXT_PUBLIC_SITE_URL` | The real website address, starting with `https://` |

3. Redeploy. Changed values only apply to new deployments.
4. Send a test enquiry from the Contact page and check the inbox and the spam folder.

If it fails, open the project's logs in Vercel and look for `/api/enquiry`. "Enquiry email is not set up" means a value is missing. "Enquiry email failed" is followed by the reason from the mail server, such as a wrong password.

### On other hosting

1. Add the values from `.env.example` in the hosting settings, including the real `NEXT_PUBLIC_SITE_URL`.
2. Build with `npm run build` and start with `npm start`.

The limit of 5 enquiries per visitor in 10 minutes is kept in memory, so it applies to each server separately.

## Get found on Google

Already built in: page titles and descriptions, link previews, sitemap (`/sitemap.xml`), `robots.txt`, icons and structured data for the business, services, guides and questions. Edit titles where each page calls `pageMeta`; service page titles use `search` in `lib/services.ts`.

Do these when the website goes live:

1. Set `NEXT_PUBLIC_SITE_URL` to the real address, starting with `https://`, then build again. The build warns you if it is missing.
2. Fill in the phone, opening hours and Instagram link in `lib/site.ts`. They are also sent to Google.
3. Add the website in Google Search Console. Use DNS, or put the code in `GOOGLE_SITE_VERIFICATION` and build again. Then submit `sitemap.xml`.
4. In Bing Webmaster Tools, import the website from Search Console.
5. Create or claim the Google Business Profile. Use exactly the same name, address and phone as the website, add real photos, and link to the website. For a local shop this matters as much as the website.
6. Ask customers for Google reviews, and reply to them.
7. Test a page at https://search.google.com/test/rich-results.
