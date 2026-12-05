HAMWATAN MASTER COPY (website + app), latest version

website/    -> Upload the WHOLE contents of this folder to the website host (GitHub Pages / hlanguagesolutions.com).
               Keep the CNAME file. Do not upload only index.html: the site now needs the assets/ folder too.
               Separate pages: one folder per page (/services/, /price/, /interpretation/, /translation/, /on-demand/, /partners/, /career/, /contact/, /quote/, /shop/, /blog/, /map/, /policy/). Home is index.html.
               Older standalone files (interpreting.html, translation.html, on-demand.html, partners.html, how-we-work*.html, terms.html and others) are older copies and are no longer linked from the homepage.
cloudflare/ -> Checkout Worker (worker.js). Goes to Cloudflare Workers, NOT to the website host. Deferred.
app/        -> The freelancer app (Node server). NOT uploaded to the website host. Deployed separately.

Do not upload cloudflare/ or app/ to the website host.
