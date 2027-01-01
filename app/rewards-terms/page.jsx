import "../styles/legal.css";

import Header from "../components/Header";
import Footer from "../components/Footer";

export const metadata = {
  title: "Rewards Terms & Conditions - Fulcrum",
  description:
    "Terms and conditions of the Fulcrum Rewards Programme: eligibility, earning points and cash credits, redemption, and expiry.",
};

export default function RewardsTermsPage() {
  return (
    <div className="legal-page">
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <Header />

      <main id="main">
        <section className="legal-hero">
          <div className="container">
            <div className="legal-eyebrow">
              <span className="dot" aria-hidden="true"></span> Legal
            </div>
            <h1>
              Fulcrum Rewards Programme <em>Terms &amp; Conditions</em>
            </h1>
            <div className="legal-meta">
              <span>
                <span className="legal-meta-key">Applies to:</span> Fulcrum Neighbourhood App
              </span>
            </div>
            <p className="lead">
              A summary of the terms and conditions of the Fulcrum Rewards Programme.
            </p>
            <div className="legal-switch" role="group" aria-label="Legal documents">
              <a href="/terms">Terms &amp; Conditions</a>
              <a href="/rewards-terms" aria-current="page">
                Rewards Terms
              </a>
              <a href="/privacy">Privacy Policy</a>
            </div>
          </div>
        </section>

        <section className="legal-body">
          <div className="container">
            <div className="legal-section">
              <h2>
                <span className="legal-num" aria-hidden="true">1.</span> Program overview &amp; general rules
              </h2>
              <ul className="legal-list">
                <li>
                  <b>Governing body:</b> The Fulcrum Rewards programme is issued by Fulcrum Retail
                  Solutions for users registered on the Fulcrum Neighbourhood App.
                </li>
                <li>
                  <b>Eligibility:</b> Applicants must reside in India, be aged 18&nbsp;years or older,
                  and possess a valid mobile number acting as a unique identifier.
                </li>
                <li>
                  <b>Validity &amp; account security:</b>
                  <ul className="legal-list">
                    <li>
                      Memberships and rewards are non-transferable and strictly for personal use.
                    </li>
                    <li>
                      Accounts inactive for one year risk having their points balance reset to zero
                      and/or immediate account closure.
                    </li>
                    <li>
                      Fulcrum reserves the right to cancel, suspend, or modify accounts or offers in
                      cases of suspected abuse, breach of terms, fraud, theft, or misleading
                      information.
                    </li>
                  </ul>
                </li>
                <li>
                  <b>Modifications:</b> Fulcrum reserves the absolute right to amend terms, add or remove
                  participating network stores, or close the scheme at any time.
                </li>
              </ul>
            </div>

            <div className="legal-section">
              <h2>
                <span className="legal-num" aria-hidden="true">2.</span> Registration &amp; customer
                information
              </h2>
              <ul className="legal-list">
                <li>
                  <b>Setup:</b> Download the Fulcrum Neighbourhood App from the App Store or Play Store
                  and complete all mandatory registration details.
                </li>
                <li>
                  <b>Communication:</b> Preferred modes of communication (registered email, mobile
                  number, or in-app push notifications) can be selected during registration.
                </li>
                <li>
                  <b>Updates:</b> Members must keep information up-to-date via the app&rsquo;s Account
                  section. Changing mobile numbers requires an in-app update; registering a brand-new
                  account with a new number will not transfer previously collected points.
                </li>
              </ul>
            </div>

            <div className="legal-section">
              <h2>
                <span className="legal-num" aria-hidden="true">3.</span> Earning points &amp; cash credits
              </h2>
              <ul className="legal-list">
                <li>
                  <b>Transaction requirements:</b>
                  <ul className="legal-list">
                    <li>
                      Valid only for personal purchases at participating network partner stores listed on
                      the app.
                    </li>
                    <li>
                      A transaction counts as a rewards eligible transaction only upon successfully
                      scanning the customer&rsquo;s dynamic QR code on the Neighbourhood app by the
                      Network Partner of Fulcrum Retail at the time of purchase.
                    </li>
                    <li>
                      Transactions duly tagged as loyalty transactions shall be eligible for earning cash
                      credits from participating partner stores, and loyalty points from Fulcrum Retail.
                    </li>
                  </ul>
                </li>
                <li>
                  <b>Points tiers</b> (awarded by Fulcrum Retail):
                  <ul className="legal-list">
                    <li>Transactions above Rs.&nbsp;100 earn 100&nbsp;points = Rs.&nbsp;1.</li>
                    <li>
                      Capped at 5 sequential transactions per day of above Rs.&nbsp;100 for a total of
                      500&nbsp;points credit = Rs.&nbsp;5.
                    </li>
                    <li>Purchases below Rs.&nbsp;100 earn no points.</li>
                  </ul>
                </li>
                <li>
                  <b>Cash credits tiers</b> (awarded by participating Fulcrum Partner Network Stores):
                  <ul className="legal-list">
                    <li>Rs.&nbsp;100 &ndash; Rs.&nbsp;500: Rs.&nbsp;5.</li>
                    <li>Transactions greater than Rs.&nbsp;501: Rs.&nbsp;10.</li>
                    <li>Transactions greater than Rs.&nbsp;1001: Rs.&nbsp;20.</li>
                    <li>
                      Purchases below Rs.&nbsp;100 earn no cash credits. Awarding cash credits is at the
                      discretion of participating partner stores. There is no guarantee of cash credits
                      being awarded on transactions at a Fulcrum Partner Network Store.
                    </li>
                  </ul>
                </li>
                <li>
                  <b>Crediting timeline:</b> Rewards are credited in real-time or updated within
                  24&nbsp;hours in case of system delays.
                </li>
              </ul>
            </div>

            <div className="legal-section">
              <h2>
                <span className="legal-num" aria-hidden="true">4.</span> Redeeming rewards
              </h2>
              <ul className="legal-list">
                <li>
                  <b>Redemption medium:</b> Accumulated points and cash credits can be redeemed as Amazon
                  Vouchers, or as per options available. They cannot be redeemed for cash under any
                  circumstances.
                </li>
                <li>
                  <b>Expiration:</b> Points carry a validity up to the end of the calendar year, after
                  which they expire, if not redeemed. Cash credits &amp; points are forfeited upon account
                  closure.
                </li>
                <li>
                  <b>Irreversibility:</b> Points and cash credits cannot be transferred or combined across
                  accounts, and once redeemed, transactions cannot be reversed.
                </li>
              </ul>
            </div>

            <div className="legal-section">
              <h2>
                <span className="legal-num" aria-hidden="true">5.</span> Legal &amp; dispute resolution
              </h2>
              <ul className="legal-list">
                <li>
                  <b>Liability &amp; warranties:</b> Fulcrum disclaims all express or implied warranties
                  and holds no liability to members or third parties regarding app operations or program
                  participation.
                </li>
                <li>
                  <b>Intellectual property:</b> All IP on the program and app belongs to Fulcrum Retail or
                  its licensors, granting no licenses to users.
                </li>
                <li>
                  <b>Governing law &amp; arbitration:</b> Governed by the laws of India. Any disputes or
                  claims will be settled exclusively via arbitration by a sole arbitrator under the
                  Arbitration and Conciliation Act, 1996.
                </li>
              </ul>
            </div>

            <a className="legal-back" href="/">
              <span aria-hidden="true">&larr;</span> Back to home
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
