import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Privacy Policy — DEXUS Lab',
  description: 'Privacy Policy for the DEXUS Lab mobile application by DexAtomes LLC.',
}

export default function PrivacyPage() {
  return (
    <div className="legal">
      <section className="hero-bg grid-tex pt-36 pb-16 lg:pt-44 lg:pb-20 px-6 sm:px-10">
        <div className="max-w-[1400px] mx-auto">
          <p className="mono text-[11px] tracking-[0.26em] uppercase text-[var(--blue)] mb-8">Legal</p>
          <h1 className="display text-[var(--ink)] text-[clamp(2.25rem,5.5vw,4rem)] mb-6">
            Privacy Policy
          </h1>
          <p className="text-[var(--muted)] text-[16px]">DEXUS Lab — DexAtomes LLC</p>
          <p className="mono text-[11px] text-[var(--faint)] mt-3">Last updated: December 24, 2026</p>
        </div>
      </section>

      <section className="py-20 lg:py-28 px-6 sm:px-10 hair-t">
        <div className="max-w-3xl mx-auto prose prose-slate max-w-none">

          <div className="text-slate-600 leading-relaxed space-y-8">

            <div>
              <p className="text-slate-500">
                DexAtomes LLC ("we", "our", or "us") operates the DEXUS Lab mobile application (the "App").
                This Privacy Policy explains how we collect, use, and protect your information when you use DEXUS Lab.
                By using the App you agree to the practices described here.
              </p>
            </div>

            <div>
              <h2 className="text-slate-900 text-xl font-bold mb-3">1. Information We Collect</h2>
              <ul className="space-y-3 text-slate-500 list-none pl-0">
                <li><strong className="text-slate-700">Account information:</strong> your email address and display name when you register.</li>
                <li><strong className="text-slate-700">Learning activity:</strong> lessons completed, quiz results, XP, streaks and badges, so your progress is saved and synced.</li>
                <li><strong className="text-slate-700">Device information:</strong> device type, operating system version and language preference, for compatibility and to show the App in your language.</li>
                <li><strong className="text-slate-700">Messages you send us:</strong> what you write in the App&apos;s Contact us form, so we can answer you.</li>
                <li><strong className="text-slate-700">Build ideas:</strong> what you type and send to our team from the Lab&apos;s &quot;Something else&quot; screen.</li>
              </ul>
            </div>

            <div>
              <h2 className="text-slate-900 text-xl font-bold mb-3">2. How We Use Your Information</h2>
              <ul className="space-y-2 text-slate-500 list-disc pl-5">
                <li>To create and manage your account and save your progress across devices</li>
                <li>To reply to your support messages and read the build ideas you send us</li>
                <li>To issue course certificates and let others verify them</li>
                <li>To send optional daily lesson reminders (you can turn them off at any time)</li>
                <li>To send account emails: welcome, password reset and purchase confirmations</li>
                <li>To keep the App working and fix problems</li>
              </ul>
              <p className="text-slate-500 mt-3">We do not sell your data, and we do not use it for advertising.</p>
            </div>

            <div>
              <h2 className="text-slate-900 text-xl font-bold mb-3">3. Data Storage &amp; Security</h2>
              <p className="text-slate-500">
                Your account, progress and messages are stored in Google Firebase (Authentication, Firestore and Cloud
                Functions) on Google Cloud, encrypted in transit (HTTPS/TLS) and at rest. Access rules on our servers
                let each learner read only their own data, and administrative tools are limited to DexAtomes staff.
              </p>
            </div>

            <div>
              <h2 className="text-slate-900 text-xl font-bold mb-3">4. Build Ideas and Dexus&apos;s Voice</h2>
              <p className="text-slate-500">
                When you send an idea from the Lab&apos;s &quot;Something else&quot; screen, the text you typed is saved
                with your account so our team can read it and turn popular ideas into new guides. Dexus&apos;s voice and
                explanations in the App are recorded and written in advance: nothing you type is sent to an AI service.
              </p>
            </div>

            <div>
              <h2 className="text-slate-900 text-xl font-bold mb-3">5. Certificates and What Others Can See</h2>
              <p className="text-slate-500">
                When you complete a course, you choose the name printed on your certificate. Anyone with the
                certificate&apos;s link, ID or QR code can verify it on dexatomes.com and see that name, the course and
                the completion date. Nothing else about your account is public.
              </p>
            </div>

            <div>
              <h2 className="text-slate-900 text-xl font-bold mb-3">6. Third-Party Services</h2>
              <p className="text-slate-500 mb-3">Each of these services has its own privacy policy:</p>
              <ul className="space-y-2 text-slate-500 list-disc pl-5">
                <li><strong className="text-slate-700">Google Firebase</strong> — sign-in, database, server functions and email delivery</li>
                <li><strong className="text-slate-700">Apple App Store and Google Play</strong> — in-app purchases</li>
                <li><strong className="text-slate-700">RevenueCat</strong>{' '}— subscription and purchase status (your purchase record and your account&apos;s ID number; no name and no email address)</li>
                <li><strong className="text-slate-700">Amazon</strong> — the parts lists in the Lab link to Amazon. These are affiliate links: if you buy there, DexAtomes LLC may earn a commission at no extra cost to you. We send Amazon no information about you</li>
              </ul>
            </div>

            <div>
              <h2 className="text-slate-900 text-xl font-bold mb-3">7. Subscriptions</h2>
              <p className="text-slate-500">
                Premium (yearly, monthly or one-time Lifetime access) is billed by Apple (App Store) or Google
                (Google Play). We never see or store your card details. Yearly and monthly subscriptions renew
                automatically unless cancelled at least 24 hours before the end of the current period, in your App
                Store or Google Play account settings. Lifetime access is paid once and does not renew.
              </p>
            </div>

            <div>
              <h2 className="text-slate-900 text-xl font-bold mb-3">8. Children&apos;s Privacy</h2>
              <p className="text-slate-500">
                DEXUS Lab is not directed at children under 13. We do not knowingly collect personal information from
                children under 13. If you believe a child has provided us with personal information, contact us and we
                will delete it promptly.
              </p>
            </div>

            <div>
              <h2 className="text-slate-900 text-xl font-bold mb-3">9. Your Rights and Account Deletion</h2>
              <p className="text-slate-500 mb-3">You can, at any time:</p>
              <ul className="space-y-2 text-slate-500 list-disc pl-5">
                <li>Access or correct the information we hold about you</li>
                <li>Delete your account in the App: Profile → Delete Account. This removes your profile, progress,
                  messages and certificates. The steps, what is deleted and what is kept are on the{' '}
                  <Link href="/delete-account" className="text-[#1a3ab5] hover:underline">Delete your account</Link>{' '}
                  page. Deleting your account does not cancel a subscription: cancel it first in your App Store or
                  Google Play account settings.</li>
                <li>Turn off lesson reminders</li>
              </ul>
              <p className="text-slate-500 mt-3">You can also ask us by email (below) and we will act on it within 30 days.</p>
            </div>

            <div>
              <h2 className="text-slate-900 text-xl font-bold mb-3">10. Changes to This Policy</h2>
              <p className="text-slate-500">
                We may update this Privacy Policy from time to time. We will show the new &quot;Last updated&quot; date
                above and, for significant changes, tell you in the App.
              </p>
            </div>

            <div>
              <h2 className="text-slate-900 text-xl font-bold mb-3">11. Contact Us</h2>
              <p className="text-slate-500">
                If you have any questions about this Privacy Policy, please contact us:
              </p>
              <div className="mt-4 p-5 bg-slate-50 rounded-xl border border-slate-200">
                <p className="font-semibold text-slate-800">DexAtomes LLC</p>
                <p className="text-slate-500 mt-1">Orlando, Florida, USA</p>
                <p className="text-slate-500">
                  Email:{' '}
                  <a href="mailto:support@dexatomes.com" className="text-[#1a3ab5] hover:underline">
                    support@dexatomes.com
                  </a>
                </p>
                <p className="text-slate-500">
                  Website:{' '}
                  <a href="https://www.dexatomes.com" className="text-[#1a3ab5] hover:underline">
                    www.dexatomes.com
                  </a>
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  )
}
