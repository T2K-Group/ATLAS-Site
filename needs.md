# ATLAS — items needed to finish

The site now focuses on ballot box tracking: home, a case studies listing, the approved Plymouth case study on its own page, and an election enquiry page. Privacy and terms remain available. Former industry, solution, about and resource pages point visitors to the focused home page; their previous content remains in Git history. Product documentation remains at /docs/ for existing users.

- RESPONSE: GOOD

## Screenshots — supplied and integrated

- `atlas-demomap-manchster-.webp`: used on the How it works page alongside live location reporting.
- `atlas-demomap-devicehistory.webp`: used on the How it works page alongside journey review and audit exports. Copy describes movement history; the screenshot does not demonstrate a delayed departure.
- Both images are labelled as ATLAS demo screenshots and open in an accessible on-page lightbox. The homepage keeps the five-step text overview and links to `/how-it-works/` through a Learn more button.
- The return-to-count card is omitted for now, as requested. No arrival screenshot is needed for this version.
- All six PNG assets have lossless WebP versions. PNG originals are retained as source assets; website references use WebP.

## Needed before launch

- Confirmed: atlas@t2k.group is the monitored enquiry address.
- Send a test enquiry on the target deployment and confirm receipt, including the existing form endpoint and Cloudflare Turnstile configuration. The existing integration has been retained; delivery cannot be proved by a local static check.
- Check the existing privacy notice and terms still describe the live service and enquiry handling accurately.
- Configure permanent server-side redirects for the retired pages if the hosting platform supports them. HTML redirects currently preserve incoming links, and the sitemap lists the focused marketing pages only.

## Optional assets

- Supplied: `Plymouth_City_Council_logo.webp`, integrated on the home page, case-study card and full Plymouth case study.
- No tracker/deployment photograph will be supplied; the existing ballot-box hero image remains.

## Already supplied

- Customer-approved web case study from `Plymouth_ATLAS_Print_Web_and_Social.docx`.
- Full approved quote and attribution: Glenda Favor-Ankersen, Head of Democratic and Electoral Services, Plymouth City Council. The case-study page uses the full statement unchanged; the home page uses the exact short excerpt supplied in the document.
- Deployment figures: 149 boxes, average reporting interval of 1 minute 6 seconds, and approximately 1,000 kilometres of combined movement. These describe Plymouth’s 2024 deployment, not service-wide guarantees.

No further case-study copy or quote approval is requested. Pricing tables, other industries, comparison articles and a wider resource hub are outside the current site scope.
