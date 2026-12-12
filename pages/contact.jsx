import Head from "next/head";
export default function Contact() {
  return (
    <div className="contact-page">
      <Head>
        <title>Contact – Hiten Prasad</title>
      </Head>
      <main className="contact-card">
        <div className="avatar" aria-hidden="true">
          HP
        </div>

        <h1>Hiten Prasad</h1>

        <p className="subtitle">
          Let's connect! Feel free to reach out for collaborations,
          opportunities, or just to say hello.
        </p>

        <div className="contact-links">
          <a href="tel:+919525360928" className="contact-btn call-btn">
            <span aria-hidden="true">📞</span>
            Call Me
          </a>

          <a
            href="mailto:connect.hiten@gmail.com"
            className="contact-btn email-btn"
          >
            <span aria-hidden="true">✉️</span>
            Send Me an Email
          </a>
        </div>

        <div className="footer">© 2026 Hiten Prasad</div>
      </main>
    </div>
  );
}
