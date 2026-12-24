import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Delete your account — DEXUS Lab',
  description:
    'How to delete your DEXUS Lab account, what is deleted and what is kept. DEXUS Lab: Learn Engineering is made by DexAtomes LLC.',
}

export default function DeleteAccountPage() {
  return (
    <div className="legal">
      <section className="hero-bg grid-tex pt-36 pb-16 lg:pt-44 lg:pb-20 px-6 sm:px-10">
        <div className="max-w-[1400px] mx-auto">
          <p className="mono text-[11px] tracking-[0.26em] uppercase text-[var(--blue)] mb-8">Your account</p>
          <h1 className="display text-[var(--ink)] text-[clamp(2.25rem,5.5vw,4rem)] mb-6">
            Delete your DEXUS Lab account
          </h1>
          <p className="text-[var(--muted)] text-[16px]">DEXUS Lab: Learn Engineering — DexAtomes LLC</p>
          <p className="mono text-[11px] text-[var(--faint)] mt-3">Last updated: December 24, 2026</p>
        </div>
      </section>

      <section className="py-20 lg:py-28 px-6 sm:px-10 hair-t">
        <div className="max-w-3xl mx-auto prose prose-slate max-w-none">

          <div className="text-slate-600 leading-relaxed space-y-8">

            <div>
              <p className="text-slate-500">
                This page is for people who use DEXUS Lab: Learn Engineering, the mobile app made by DexAtomes LLC.
                It explains how to delete your account, what is deleted and what is kept.
              </p>
            </div>

            <div id="in-the-app">
              <h2 className="text-slate-900 text-xl font-bold mb-3">1. Delete your account in the app</h2>
              <ol className="space-y-2 text-slate-500 list-decimal pl-5">
                <li>Open DEXUS Lab and sign in.</li>
                <li>Open the <strong className="text-slate-700">Profile</strong> tab.</li>
                <li>Tap <strong className="text-slate-700">Delete Account</strong>. The Settings screen opens.</li>
                <li>Tap <strong className="text-slate-700">Delete Account</strong> again, type DELETE and confirm.</li>
              </ol>
              <p className="text-slate-500 mt-3">
                Your account and its data are deleted right away. This cannot be undone.
              </p>
            </div>

            <div id="by-email">
              <h2 className="text-slate-900 text-xl font-bold mb-3">2. If you cannot open the app</h2>
              <p className="text-slate-500">
                Send an email to{' '}
                <a href="mailto:support@dexatomes.com?subject=Delete%20my%20DEXUS%20Lab%20account" className="text-[#1a3ab5] hover:underline">
                  support@dexatomes.com
                </a>{' '}
                from the email address of your account and ask us to delete the account. We delete it within 30 days.
              </p>
            </div>

            <div id="subscription">
              <h2 className="text-slate-900 text-xl font-bold mb-3">3. Cancel your subscription first</h2>
              <p className="text-slate-500 mb-3">
                Deleting your account does not cancel a subscription. Apple or Google Play keeps billing you until
                you cancel it:
              </p>
              <ul className="space-y-2 text-slate-500 list-disc pl-5">
                <li><strong className="text-slate-700">iPhone or iPad:</strong> Settings &gt; your name &gt; Subscriptions</li>
                <li><strong className="text-slate-700">Android:</strong> Google Play &gt; your profile picture &gt; Payments &amp; subscriptions &gt; Subscriptions</li>
              </ul>
            </div>

            <div id="deleted">
              <h2 className="text-slate-900 text-xl font-bold mb-3">4. What is deleted</h2>
              <ul className="space-y-2 text-slate-500 list-disc pl-5">
                <li>Your sign-in account: email address and password</li>
                <li>Your profile: name, language and settings</li>
                <li>Your learning progress: lessons completed, quiz results, XP, streaks and badges</li>
                <li>Your certificates. Their verification links stop working.</li>
                <li>Messages you sent from the Contact us form and build ideas you sent from the Lab</li>
                <li>Any files saved with your account</li>
              </ul>
            </div>

            <div id="kept">
              <h2 className="text-slate-900 text-xl font-bold mb-3">5. What is kept</h2>
              <ul className="space-y-3 text-slate-500 list-none pl-0">
                <li>
                  <strong className="text-slate-700">Purchase records.</strong>{' '}
                  Apple or Google Play keeps its own
                  record of what you bought. RevenueCat, the service that tells the App what you bought, keeps the
                  purchase record with your account&apos;s ID number. It holds no name and no email address. Tell us
                  in your email if you want that record deleted too.
                </li>
                <li>
                  <strong className="text-slate-700">Access codes.</strong>{' '}
                  If you unlocked Premium with a code, we
                  keep the code and the deleted account&apos;s ID number, so the same code cannot be used twice.
                </li>
                <li>
                  <strong className="text-slate-700">Emails.</strong>{' '}
                  Emails you sent to our support address stay in
                  our mailbox.
                </li>
                <li>
                  <strong className="text-slate-700">Backup copies.</strong>{' '}
                  Google Cloud hosts our database. It
                  removes deleted data from its backup systems within 180 days.
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-slate-900 text-xl font-bold mb-3">6. Questions</h2>
              <p className="text-slate-500">
                Write to{' '}
                <a href="mailto:support@dexatomes.com" className="text-[#1a3ab5] hover:underline">
                  support@dexatomes.com
                </a>
                . Our{' '}
                <Link href="/privacy" className="text-[#1a3ab5] hover:underline">
                  Privacy Policy
                </Link>{' '}
                explains what we collect and why.
              </p>
            </div>

          </div>
        </div>
      </section>
    </div>
  )
}
