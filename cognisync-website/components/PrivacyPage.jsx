import Footer from './Footer';
import styles from './PrivacyPage.module.css';

const PrivacyPage = () => {
  return (
    <div className={styles.page}>
      <main className={styles.notice}>
        <header>
          <a href="/">Back to home</a>
          <h1>Privacy Notice</h1>
          <p className={styles.updated}>Updated: <time dateTime="2026-12-03">3 December 2026</time></p>
          <p>CogniSync is a software development and business automation consultancy based in Kansas City, Missouri. This notice explains what we do with information when you visit cognisync.us, contact us, or when we research and contact businesses about our services.</p>
        </header>

        <section>
          <h2>What you send us through the website.</h2>
          <p>When you use the contact form we receive your name, email address, subject and message. We also record the page you submitted from, the referring page, campaign parameters in the address (UTM), the time of submission, and the fact that you agreed to be contacted about your enquiry.</p>
        </section>

        <section>
          <h2>Business contact details from prospect research.</h2>
          <p>We research businesses we may be able to help. That research can include business name, website, contact name and role, business email address, business phone number, city, region and country, links to the public pages we used, and short internal notes. Sources are public: business websites, business directories, job boards and search results.</p>
        </section>

        <section>
          <h2>Email.</h2>
          <p>We keep records of the messages we send, delivery, bounce and complaint events reported by our email provider, any reply you send, and any request to stop contacting you.</p>
        </section>

        <section>
          <h2>Website analytics.</h2>
          <p>We use Vercel Web Analytics, which reports aggregate page views, referrers, approximate location and device type. The site does not set cookies for analytics.</p>
        </section>

        <section>
          <h2>Abuse prevention and technical logs.</h2>
          <p>IP addresses are processed to serve pages, apply rate limits and detect abuse. Our enquiry records do not contain IP addresses, but short-lived technical logs kept by us and by our infrastructure providers may contain them.</p>
        </section>

        <section>
          <h2>Historical form submissions.</h2>
          <p>Earlier versions of the contact form delivered messages to a Google Sheet. Those historical messages are still stored there and are handled in the same way as the enquiries described above.</p>
        </section>

        <section>
          <h2>Why we use this information.</h2>
          <p>To reply to enquiries and provide services; to research prospective business customers and contact them about services that may be relevant; to keep business records; to prevent abuse; and to meet legal obligations.</p>
        </section>

        <section>
          <h2>Who processes it.</h2>
          <p>Vercel (website hosting and analytics), Cloudflare (network delivery for app.cognisync.us), Resend (sending and receiving email), Google (our mailbox and the historical form spreadsheet), and SerpAPI (search results used during research). Our CRM and the language models used for drafting run on our own equipment.</p>
        </section>

        <section>
          <h2>Retention.</h2>
          <p>We do not currently apply automated deletion. Information is kept while it is needed for the purposes above, or until you ask us to delete it. Some technical logs are held by our infrastructure providers under their own retention settings.</p>
        </section>

        <section>
          <h2>Your choices.</h2>
          <p>You can ask to see, correct or delete the information we hold about you, or ask us to stop contacting you, by emailing <a href="mailto:chris.battle@cognisync.us">chris.battle@cognisync.us</a>. Outreach emails include an instruction for opting out of further messages.</p>
        </section>

        <section>
          <h2>What we do not do.</h2>
          <p>We do not sell personal information, build advertising profiles, or share contact details with third parties for their own marketing.</p>
        </section>

        <section>
          <h2>Security.</h2>
          <p>Access to our systems is limited to the operator, administrative credentials are held in local environment files rather than in the website, and the CRM is not directly reachable from the public internet.</p>
        </section>

        <section className={styles.contact}>
          <h2>Contact.</h2>
          <address>CogniSync, 11000 Wabash Ave, Kansas City, MO 64131 · <a href="mailto:chris.battle@cognisync.us">chris.battle@cognisync.us</a></address>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default PrivacyPage;
