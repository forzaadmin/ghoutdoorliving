
import Head from "next/head";

const CONFIG = {
  brand: { name: "GOLDEN HOUR", tagline: "Outdoor Living", logoText: "GH" },
  theme: { primaryFrom: "#C67A7A", primaryTo: "#A75E5E", accent: "#C67A7A" },
  cta: { phone: "832-352-2880", email: "info@goldenhouroutdoor.com" },
  hero: {
    headline: "GOLDEN HOUR",
    subhead: "Outdoor Living",
    backgroundUrl: "/images/1928918E-7A72-435E-B0BD-F8536B1F2801.jpeg",
    bullets: ["Covered patios","Outdoor kitchens","Hardscapes, pavers, decks & fencing"],
  },
  services: [
    { title: "Covered Patios", body: "Custom designs that extend your living space." },
    { title: "Outdoor Kitchens", body: "Built for game days, family dinners, and midnight snacks." },
    { title: "Hardscapes & Pavers", body: "Curved walkways and patio installs that last." },
    { title: "Decks & Fencing", body: "Fresh wood, clean lines, solid builds." },
    { title: "Painting", body: "Exterior finishes that stand up to the elements." },
  ],
  testimonials: [
    { quote: "Adam and his crew are amazing! They turned our boring backyard into a beautiful covered patio where we spend every evening now. Fair pricing and super easy to work with.", author: "Sarah L., Houston" },
    { quote: "Golden Hour is the real deal. They showed up on time, communicated every step, and delivered exactly what they promised. Highly recommend for anyone wanting a reliable contractor.", author: "James P., Katy" },
    { quote: "We finally have our dream outdoor kitchen thanks to Adam. The attention to detail is unmatched — even my picky husband was impressed. We’ll be using them again for the pool deck!", author: "Maria G., Cypress" },
    { quote: "I was worried about cost and timing, but they gave us a clear quote, stuck to the budget, and finished early. Our new paver walkway is perfect.", author: "Dan R., Sugar Land" },
  ],
  faqs: [
    { q: "How quickly can we get started?", a: "Most jobs are quoted within 24–48 hours and scheduled promptly." },
    { q: "Are you licensed and insured?", a: "Yes — documentation available upon request." },
  ],
  portfolio: {
    images: [
      "/images/IMG_5104.jpeg","/images/IMG_5098.jpeg","/images/IMG_4782.jpeg","/images/IMG_4097.jpeg",
      "/images/IMG_7511.jpeg","/images/IMG_2872.jpeg","/images/IMG_5719.jpeg","/images/55D5833B-A050-4406-964E-5CC0D178654B.jpeg",
      "/images/IMG_2839.jpeg","/images/IMG_2504.jpeg","/images/IMG_2251.jpeg","/images/IMG_0491.jpeg",
      "/images/77068309634__2D9A4FC4-B4B8-4D93-8A84-8563131A7629.jpeg",
    ],
    captions: [
      "Two-level cedar deck with a killer view — perfect for BBQs and morning coffee.",
      "Fresh wood, clean lines, and plenty of space to entertain.",
      "Custom steel-frame RV cover — built to last, with room for the toys.",
      "Storage + shade structure that keeps life tidy and dry.",
      "Pergola vibes — evenings hit different under this cedar build.",
      "Clean front steps with modern railing — safe, sturdy, and sharp.",
      "Outdoor kitchen that’s ready for game day and midnight snacks.",
      "Stone walkway with river rock flair — low-maintenance curb appeal.",
      "Deck stairs with crisp lines and smooth transitions.",
      "Paver patio that turns a yard into a hangout spot.",
      "Poolside pergola for shade, style, and sunset chats.",
      "Grill station with storage — functional meets beautiful.",
      "Before/after transformation — the kind of upgrade you can feel.",
    ],
  },
};

export default function Home() {
  return (
    <>
      <Head>
        <title>Golden Hour Outdoor Living</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content="Decks, patios, pergolas, outdoor kitchens, hardscapes and more." />
        <link rel="icon" href="/favicon.ico" />
        <link rel="manifest" href="/manifest.json" />
      </Head>

      <div className="min-h-screen text-neutral-800">
        <nav className="sticky top-0 z-40 backdrop-blur bg-white/70 border-b">
          <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-2xl grid place-items-center text-white font-bold"
                   style={{backgroundImage:`linear-gradient(135deg, ${CONFIG.theme.primaryFrom}, ${CONFIG.theme.primaryTo})`}}> 
                {CONFIG.brand.logoText}
              </div>
              <div>
                <p className="font-semibold leading-tight">{CONFIG.brand.name}</p>
                <p className="text-xs text-neutral-500 -mt-0.5">{CONFIG.brand.tagline}</p>
              </div>
            </div>
            <div className="hidden md:flex items-center gap-4 text-sm">
              <a href="#services" className="hover:underline">Services</a>
              <a href="#portfolio" className="hover:underline">Work</a>
              <a href="#testimonials" className="hover:underline">Reviews</a>
              <a href="#quote" className="hover:underline">Quote</a>
              <a href="#quote" className="ml-2 px-3 py-2 rounded-lg text-white"
                 style={{backgroundImage:`linear-gradient(135deg, ${CONFIG.theme.primaryFrom}, ${CONFIG.theme.primaryTo})`}}>Book now</a>
            </div>
            <div className="md:hidden">
              <a href="#quote" className="text-sm underline">Book</a>
            </div>
          </div>
        </nav>

        <header className="relative overflow-hidden" id="home">
          <div className="absolute inset-0">
            <div className="h-full w-full bg-cover bg-center" style={{ backgroundImage: `url(${CONFIG.hero.backgroundUrl})` }} />
            <div className="absolute inset-0" style={{backgroundColor:"rgba(110,20,30,0.35)"}} />
          </div>
          <div className="relative mx-auto max-w-6xl px-4 py-24 grid items-center">
            <div className="text-white drop-shadow-lg">
              <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight">{CONFIG.hero.headline}</h1>
              <p className="mt-2 text-2xl md:text-3xl font-medium">{CONFIG.hero.subhead}</p>
              <ul className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
                {CONFIG.hero.bullets.map((b, i) => (
                  <li key={i} className="bg-white/15 backdrop-blur rounded-xl px-4 py-2">{b}</li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#quote" className="px-5 py-3 rounded-lg text-white font-medium shadow"
                   style={{backgroundImage:`linear-gradient(135deg, ${CONFIG.theme.primaryFrom}, ${CONFIG.theme.primaryTo})`}}>Request a Quote</a>
                <a href={`tel:+1${CONFIG.cta.phone.replace(/[^0-9]/g, "")}`} className="px-5 py-3 rounded-lg bg-white/90 font-medium">Call {CONFIG.cta.phone}</a>
              </div>
            </div>
          </div>
        </header>

        <section id="services" className="py-16 bg-neutral-50">
          <div className="mx-auto max-w-6xl px-4">
            <h2 className="text-3xl font-bold mb-6">What We Build</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {CONFIG.services.map((s, i) => (
                <div key={i} className="rounded-2xl border bg-white p-5">
                  <h3 className="font-semibold text-lg">{s.title}</h3>
                  <p className="text-sm text-neutral-600 mt-2">{s.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="portfolio" className="py-16 bg-neutral-100">
          <div className="mx-auto max-w-6xl px-4">
            <h2 className="text-3xl font-bold mb-6">See Our Work</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {CONFIG.portfolio.images.map((src, i) => (
                <figure key={i} className="rounded-xl overflow-hidden bg-neutral-200">
                  <img src={src} alt={CONFIG.portfolio.captions[i] || `Project ${i+1}`} className="w-full h-56 object-cover" />
                  {CONFIG.portfolio.captions[i] && (<figcaption className="p-3 text-sm text-neutral-700">{CONFIG.portfolio.captions[i]}</figcaption>)}
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section id="quote" className="py-16 bg-white">
          <div className="mx-auto max-w-3xl px-4">
            <div className="rounded-2xl border p-6 bg-white">
              <h2 className="text-2xl font-bold mb-4">Request a Quote</h2>
              <form action={`https://formsubmit.co/${CONFIG.cta.email}`} method="POST" className="space-y-4">
                <input type="hidden" name="_subject" value="New Quote Request — Golden Hour" />
                <input type="hidden" name="_template" value="table" />
                <input type="hidden" name="_captcha" value="false" />
                <input type="hidden" name="_next" value="/thank-you" />
                <input type="text" name="_honey" className="hidden" tabIndex={-1} autoComplete="off" />
                <div className="grid md:grid-cols-2 gap-4">
                  <input name="name" placeholder="Full name" required className="border rounded-lg px-3 py-2" />
                  <input name="email" placeholder="Email" type="email" required className="border rounded-lg px-3 py-2" />
                  <input name="phone" placeholder="Phone" required className="border rounded-lg px-3 py-2" />
                  <input name="location" placeholder="City / ZIP" className="border rounded-lg px-3 py-2" />
                </div>
                <textarea name="message" placeholder="Tell us about your project (e.g., covered patio, outdoor kitchen, timeline, budget)" required className="border rounded-lg px-3 py-2 w-full h-28"></textarea>
                <div className="flex gap-3">
                  <button type="submit" className="min-w-40 px-5 py-3 rounded-lg text-white font-medium"
                          style={{backgroundImage:`linear-gradient(135deg, ${CONFIG.theme.primaryFrom}, ${CONFIG.theme.primaryTo})`}}>Submit</button>
                  <a className="px-5 py-3 rounded-lg border" href={`tel:+1${CONFIG.cta.phone.replace(/[^0-9]/g, "")}`}>Prefer to call? {CONFIG.cta.phone}</a>
                </div>
                <p className="text-xs text-neutral-500">By submitting, you agree to be contacted about your project. We never spam.</p>
              </form>
            </div>
          </div>
        </section>

        <section id="testimonials" className="py-16 bg-neutral-50">
          <div className="mx-auto max-w-6xl px-4">
            <h2 className="text-3xl font-bold mb-6">What Neighbors Say</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {CONFIG.testimonials.map((t, i) => (
                <div key={i} className="rounded-2xl border bg-white p-6">
                  <p className="italic">“{t.quote}”</p>
                  <p className="mt-3 text-sm text-neutral-600">— {t.author}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <footer className="border-t bg-white">
          <div className="mx-auto max-w-6xl px-4 py-10 grid md:grid-cols-3 gap-8">
            <div>
              <div className="h-10 w-10 rounded-2xl grid place-items-center text-white font-bold"
                   style={{backgroundImage:`linear-gradient(135deg, ${CONFIG.theme.primaryFrom}, ${CONFIG.theme.primaryTo})`}}>
                {CONFIG.brand.logoText}
              </div>
              <p className="mt-3 font-semibold">{CONFIG.brand.name}</p>
              <p className="text-sm text-neutral-500">{CONFIG.brand.tagline}</p>
            </div>
            <div>
              <p className="font-semibold mb-2">Get in touch</p>
              <ul className="text-sm space-y-1">
                <li><a href={`tel:+1${CONFIG.cta.phone.replace(/[^0-9]/g, "")}`} className="hover:underline">{CONFIG.cta.phone}</a></li>
                <li><a href={`mailto:${CONFIG.cta.email}`} className="hover:underline">{CONFIG.cta.email}</a></li>
                <li><a href="#quote" className="hover:underline">Request a quote</a></li>
              </ul>
            </div>
            <div>
              <p className="font-semibold mb-2">Quick links</p>
              <ul className="text-sm space-y-1">
                <li><a href="#services" className="hover:underline">Services</a></li>
                <li><a href="#portfolio" className="hover:underline">See our work</a></li>
                <li><a href="#testimonials" className="hover:underline">Reviews</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t text-center text-xs text-neutral-500 py-4">© {new Date().getFullYear()} Golden Hour Outdoor Living. All rights reserved.</div>
        </footer>
      </div>
    </>
  );
}
