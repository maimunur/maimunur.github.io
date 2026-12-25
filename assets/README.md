# Maimunur — YouTube SEO Strategist

A responsive personal portfolio website with a premium dark, gold and teal visual identity. It positions Maimunur as a YouTube SEO Strategist while retaining Digital Marketing services and package options.

## Features
- Responsive layout and mobile navigation
- Dark/light theme toggle
- Six clickable YouTube SEO service cards with detailed scope, process and relevant case-study proof
- Packages & Pricing section with custom-quote cards and contact-form preselection
- Process, skills, case studies, testimonials placeholder, FAQ and contact sections
- Four real, supplied YouTube Studio case studies with screenshot evidence; filterable project grid
- Animated circular hero portrait frame, orbit rings, floating badges and WhatsApp pulse
- Scroll reveal, ticker motion, animated skill rings and package detail popups
- Netlify Forms support on Netlify
- Email fallback for GitHub Pages
- Configurable WhatsApp and social profile links

## Configure before publishing
Edit `config.js` and add confirmed contact details:
- `email`: email address for GitHub Pages mailto fallback
- `whatsapp`: international digits only, e.g. `8801XXXXXXXXX`
- `linkedin`: full LinkedIn profile URL
- `instagram`: optional full URL

Add your approved professional photo as `assets/profile.jpg` (square image recommended; the circular portrait frame and orbit animations are already configured) and add original analytics screenshots and client testimonials only when you have permission. The pricing cards currently use “Custom quote” rather than invented fixed rates. Confirm your actual fees before publishing any numeric prices. The current case-study numbers are historical figures; attach source screenshots, dates and exact scope before presenting them as fully verified public case studies. Skill rings are illustrative, not certified scores.

## Deploy to Netlify
1. Sign in to Netlify and choose **Add new site → Deploy manually**.
2. Drag the `maimunur-seo-portfolio` folder (or its contents) into the deploy area.
3. Netlify Forms is enabled in the contact form. After the first deployment, check the Forms tab and enable form detection if prompted, then redeploy.

## Deploy to GitHub Pages
1. Create a GitHub repository (for example `maimunur.github.io`).
2. Upload the contents of this folder to the repository root.
3. Open **Settings → Pages**, select **Deploy from a branch**, choose `main` and `/ (root)`, then save.
4. Set your email in `config.js`; GitHub Pages does not process Netlify Forms. The contact form uses an email-app fallback there.

This is a static website and requires no build step.


## Profile photo
Place your own portrait image at `assets/profile.jpg` (create the `assets` folder if it is not present).
The Home and About sections both use this same image. If it is missing, the page displays the built-in `M.` fallback instead of leaving a broken image.



## Footer social profiles
The footer displays only five brand icons: LinkedIn, Instagram, Facebook, Upwork, and Fiverr. Their profile URLs are configured in `config.js`. Email remains in the contact section and WhatsApp remains available through the floating contact button.
