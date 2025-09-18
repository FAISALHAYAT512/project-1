export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen px-6 py-12">
      <header className="w-full max-w-4xl flex items-center justify-between mb-12">
        <div className="text-xl font-bold">Faisal Hayat</div>
        <nav className="space-x-4">
          <a className="text-sm hover:underline" href="#features">Features</a>
          <a className="text-sm hover:underline" href="#about">About</a>
          <a className="text-sm hover:underline" href="#contact">Contact</a>
        </nav>
      </header>

      <section className="w-full max-w-4xl bg-white rounded-2xl shadow-md p-8">
        <div className="flex flex-col md:flex-row items-center gap-8">
          <div className="flex-1">
            <h1 className="text-3xl font-extrabold mb-4">
              Simple Landing Page — Next.js + Tailwind
            </h1>
            <p className="mb-6 text-slate-600">
              This is Project 1 for Faisal Hayat — a static landing page built
              with Next.js app directory and TailwindCSS.
            </p>
            <div className="flex gap-3">
              <a
                href="#features"
                className="px-4 py-2 rounded-lg border font-medium hover:bg-slate-100"
              >
                Learn More
              </a>
              <a
                href="#contact"
                className="px-4 py-2 rounded-lg bg-slate-800 text-white font-medium"
              >
                Contact
              </a>
            </div>
          </div>

          <div className="w-48 h-48 bg-gradient-to-br from-slate-200 to-slate-300 rounded-xl flex items-center justify-center">
            <div className="text-center">
              <div className="text-sm">Logo</div>
              <div className="text-xs text-slate-500">Project 1</div>
            </div>
          </div>
        </div>

        <hr className="my-8" />

        <div id="features" className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 border rounded-lg">
            <h3 className="font-semibold mb-2">Static Routing</h3>
            <p className="text-sm text-slate-600">
              Static content inside `app/page.tsx`
            </p>
          </div>

          <div className="p-4 border rounded-lg">
            <h3 className="font-semibold mb-2">Tailwind</h3>
            <p className="text-sm text-slate-600">
              Utility-first styling with responsive classes
            </p>
          </div>

          <div className="p-4 border rounded-lg">
            <h3 className="font-semibold mb-2">App Layout</h3>
            <p className="text-sm text-slate-600">
              Global layout defined in `app/layout.tsx`
            </p>
          </div>
        </div>

        <hr className="my-8" />

        <div id="about" className="mb-6">
          <h2 className="text-xl font-semibold mb-2">About</h2>
          <p className="text-slate-600">
            This project can be extended with a responsive navbar, multiple
            pages, dynamic routes, API routes, and data fetching.
          </p>
        </div>

        <footer id="contact" className="pt-4 border-t mt-6">
          <p className="text-sm text-slate-500">
            Built for Faisal Hayat — Next.js Practice Series (Project 1)
          </p>
        </footer>
      </section>
    </main>
  )
}
