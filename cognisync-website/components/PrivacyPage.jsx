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
          <h2>How AI tools are used.</h2>
          <p>Language models help us draft content and organize research. Drafting runs on our own equipment. Some research, orchestration and software development work uses external AI service providers — OpenCode Zen (opencode.ai) for assistant orchestration, and OpenAI for development tooling — which process the instructions and business context needed for those tasks under their own terms. Search results used in research come from SerpAPI.</p>
        </section>

        <section>
          <h2>Email.</h2>
          <p>Resend is our business email provider, used for sending and receiving. We keep records of messages sent, delivery, bounce and complaint events, any reply you send, and any request to stop contacting you.</p>
        </section>

        <section>
          <h2>Website analytics.</h2>
          <p>We use Vercel Web Analytics, which reports aggregate page views, referrers, approximate location and device type. The site does not set cookies for analytics and we do not run advertising trackers.</p>
        </section>

        <section>
          <h2>Abuse prevention and technical logs.</h2>
          <p>IP addresses are processed to serve requests, apply rate limits and detect abuse. Our enquiry records do not contain IP addresses. Technical logs may be kept by us and by our infrastructure providers, and retention of those logs is governed by the relevant provider&apos;s settings.</p>
        </section>

        <section>
          <h2>Historical form submissions.</h2>
          <p>Earlier versions of the contact form sent messages to a Google Sheet. That spreadsheet has not been deleted and has not been reviewed for this notice; where it holds submissions, they are handled in the same way as the enquiries described above.</p>
        </section>

        <section>
          <h2>Why we use this information.</h2>
          <p>To reply to enquiries and provide services; to research prospective business customers and contact them about services that may be relevant; to keep business records; to prevent abuse; and to meet applicable legal obligations.</p>
        </section>

        <section>
          <h2>Who processes it.</h2>
          <p>Vercel (website hosting and analytics), Cloudflare (network delivery for app.cognisync.us), Resend (business email), Google (the historical form spreadsheet), SerpAPI (search results used in research), and the AI service providers named above. Our CRM runs on our own equipment, its origin is not directly exposed to the internet, and administrative access requires sign-in.</p>
        </section>

        <section>
          <h2>Retention.</h2>
          <p>We retain information for as long as reasonably necessary to respond to inquiries, provide services, maintain business records, prevent abuse and meet applicable legal obligations. Retention periods may vary depending on the type of information and the purpose for which it was collected.</p>
          <p>We review requests to delete personal information, subject to applicable legal requirements and legitimate business needs. Limited information may be retained to honor requests not to receive further communications. Our infrastructure providers may maintain technical logs under their own retention policies.</p>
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
          <p>Administrative functionality requires sign-in, credentials are held in local environment files rather than in the website, and the CRM origin is not directly exposed to the internet. No system is perfectly secure, and we take reasonable measures appropriate to a business of our size.</p>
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
