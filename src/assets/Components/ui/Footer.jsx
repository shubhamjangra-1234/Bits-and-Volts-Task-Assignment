export default function Footer() {
  return (
    <footer className="mt-16 bg-slate-900 text-white rounded-t-2xl">
      <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center">✦</div>
            <div className="text-lg font-semibold">Positivus</div>
          </div>

          <div className="bg-green-400/10 inline-block text-green-400 px-3 py-1 rounded-md text-sm font-semibold mb-4">Contact us:</div>

          <div className="text-sm text-slate-300 space-y-2">
            <div>Email: info@positivus.com</div>
            <div>Phone: 555-567-8901</div>
            <div>Address: 1234 Main St, Moonstone City, Stardust State 12345</div>
          </div>

          <div className="mt-6 flex items-center gap-3">
            <a className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white text-sm">in</a>
            <a className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white text-sm">f</a>
            <a className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white text-sm">t</a>
          </div>
        </div>

        <div className="flex flex-col justify-center">
          <div className="bg-slate-800 p-2 rounded-lg">
            <form className="flex gap-1 items-center">
              <input aria-label="Email" type="email" placeholder="Email" className="flex-1 bg-transparent border border-slate-700 rounded-md px-2 py-2 text-sm placeholder:text-slate-400" />
              <button className="px-2 py-1 bg-green-400 text-slate-900 rounded-md font-semibold">Subscribe </button>
            </form>
          </div>

          <div className="mt-6 border-t border-slate-800 pt-4 text-sm text-slate-400 flex items-center justify-between">
            <div>© {new Date().getFullYear()} Positivus. All Rights Reserved.</div>
            <a className="underline">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
