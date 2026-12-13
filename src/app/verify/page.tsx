import type { Metadata } from 'next'
import { redirect } from 'next/navigation'

export const metadata: Metadata = {
  title: 'Verify a Certificate | DexusLab',
  description: 'Check that a DexusLab course certificate is authentic by entering its certificate ID.',
}

// /verify?id=DX-HVR-20261212-7KQ4M9TA opens that certificate; without an ID, show the lookup form.
export default async function VerifyLookupPage({
  searchParams,
}: {
  searchParams: Promise<{ id?: string }>
}) {
  const { id } = await searchParams
  const clean = (id ?? '').trim().toUpperCase().replace(/[^A-Z0-9-]/g, '').slice(0, 40)
  if (clean) redirect(`/verify/${clean}`)

  return (
    <div className="pt-16 min-h-screen" style={{ background: '#f1f5f9' }}>
      <section style={{ background: '#04091A' }} className="py-14 px-6 text-center">
        <p className="text-blue-300 text-xs font-bold tracking-[0.2em] uppercase mb-4">Certificate Verification</p>
        <h1 className="text-white text-4xl md:text-5xl font-extrabold tracking-tight">
          DEXUS<span style={{ color: '#2563EB' }}>Lab</span>
        </h1>
        <p className="text-slate-400 text-sm mt-2">Issued by DexAtomes LLC · Orlando, FL</p>
      </section>
      <section className="py-16 px-6">
        <div className="max-w-xl mx-auto">
          <form
            method="get"
            action="/verify"
            className="bg-white rounded-2xl p-8 md:p-10"
            style={{ boxShadow: '0 8px 40px rgba(0,0,0,0.08)', border: '1px solid #e2e8f0' }}
          >
            <h2 className="text-2xl font-bold mb-2" style={{ color: '#0f172a' }}>Check a certificate</h2>
            <p className="text-base mb-6" style={{ color: '#64748b', lineHeight: 1.7 }}>
              Enter the certificate ID printed at the bottom of the certificate, for example{' '}
              <span className="font-mono font-semibold" style={{ color: '#334155' }}>DX-HVR-20261212-7KQ4M9TA</span>.
              You can also scan its QR code.
            </p>
            <label htmlFor="cert-id" className="block text-sm font-semibold mb-2" style={{ color: '#334155' }}>
              Certificate ID
            </label>
            <input
              id="cert-id"
              name="id"
              required
              maxLength={40}
              autoComplete="off"
              spellCheck={false}
              placeholder="DX-XXX-YYYYMMDD-XXXXXXXX"
              className="w-full rounded-xl px-4 py-3 font-mono uppercase text-base outline-none"
              style={{ border: '1.5px solid #cbd5e1', color: '#0f172a' }}
            />
            <button
              type="submit"
              className="mt-5 w-full rounded-xl py-3 font-bold text-white"
              style={{ background: '#2563EB' }}
            >
              Verify
            </button>
          </form>
        </div>
      </section>
    </div>
  )
}
