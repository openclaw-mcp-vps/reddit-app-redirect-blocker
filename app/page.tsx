export default function Page() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="max-w-2xl mx-auto px-4 py-16">
      {/* Hero */}
      <section className="text-center mb-16">
        <div className="inline-block bg-[#161b22] border border-[#30363d] rounded-full px-4 py-1 text-sm text-[#58a6ff] mb-6">
          Chrome &amp; Firefox &bull; Manifest V3
        </div>
        <h1 className="text-4xl font-bold text-white mb-4">
          Stop Reddit From Hijacking Your Browser
        </h1>
        <p className="text-lg text-[#8b949e] mb-8">
          Reddit constantly tries to redirect you to its app. This extension blocks those redirects and keeps you on the mobile web — no app required.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors"
        >
          Get It for $3/mo
        </a>
        <p className="text-sm text-[#8b949e] mt-3">Cancel anytime. Works instantly after install.</p>
      </section>

      {/* Features strip */}
      <section className="grid grid-cols-3 gap-4 mb-16 text-center">
        {[
          ["Blocks App Banners", "No more \"Open in App\" banners interrupting your browsing"],
          ["Kills Redirects", "Intercepts and cancels all app-store redirect attempts"],
          ["Stays Out of the Way", "Runs silently in the background with zero performance impact"]
        ].map(([title, desc]) => (
          <div key={title} className="bg-[#161b22] border border-[#30363d] rounded-lg p-4">
            <div className="text-[#58a6ff] font-semibold text-sm mb-1">{title}</div>
            <div className="text-[#8b949e] text-xs">{desc}</div>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-xl p-8 max-w-sm mx-auto text-center">
          <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-wide mb-2">Pro</div>
          <div className="text-5xl font-bold text-white mb-1">$3</div>
          <div className="text-[#8b949e] text-sm mb-6">per month</div>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Block all Reddit app redirects",
              "Remove app download banners",
              "Chrome &amp; Firefox support",
              "Automatic updates",
              "Priority support"
            ].map((feature) => (
              <li key={feature} className="flex items-center gap-2 text-sm">
                <span className="text-[#58a6ff]">&#10003;</span>
                <span dangerouslySetInnerHTML={{ __html: feature }} />
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold py-3 rounded-lg transition-colors"
          >
            Subscribe Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            [
              "Which browsers are supported?",
              "The extension supports Chrome (and Chromium-based browsers like Edge and Brave) as well as Firefox. It uses Manifest V3 for Chrome and the equivalent for Firefox."
            ],
            [
              "How does it work?",
              "The extension uses declarativeNetRequest rules to intercept Reddit's redirect URLs before they load, and a content script removes app-download banners from the page DOM."
            ],
            [
              "What happens if I cancel?",
              "You can cancel anytime from your billing portal. The extension will stop working at the end of your billing period. No questions asked."
            ]
          ].map(([q, a]) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-lg p-5">
              <div className="font-semibold text-white mb-2">{q}</div>
              <div className="text-[#8b949e] text-sm">{a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-xs">
        &copy; {new Date().getFullYear()} Reddit App Redirect Blocker. All rights reserved.
      </footer>
    </main>
  );
}
