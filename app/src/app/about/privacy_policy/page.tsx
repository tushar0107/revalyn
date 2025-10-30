import { Footer } from "@/components/Footer";
import "../style.css";


export default function PrivacyPolicy(){

    return(
        <>
        <main>
        <h1>Privacy Policy</h1>
        <p className="muted">Last updated: <strong>[01 Nov 2025]</strong></p>

        <p>Your privacy is important to us at <strong>Revalyn</strong>. This Privacy Policy explains how we collect, use, and protect your personal information.</p>

        <h2>1. Information We Collect</h2>
        <ul>
            <li><strong>Personal details:</strong> name, email, phone, shipping address.</li>
            <li><strong>Payment details:</strong> processed securely via third-party gateways; we do not store full card numbers on our servers.</li>
            <li><strong>Website usage data:</strong> cookies, analytics, browsing history.</li>
        </ul>

        <h2>2. How We Use Your Information</h2>
        <ul>
            <li>To process and deliver your orders.</li>
            <li>To provide customer support and respond to inquiries.</li>
            <li>To send promotional emails and updates (only if you opt in).</li>
            <li>To improve our website and services.</li>
        </ul>

        <h2>3. Sharing of Information</h2>
        <ul>
            <li>We do not sell or rent your personal data.</li>
            <li>Information may be shared with trusted third parties (payment gateways, courier services) strictly to fulfill your orders.</li>
        </ul>

        <h2>4. Data Security</h2>
        <p>We use industry-standard security measures (SSL/TLS) to protect data in transit. While we strive to keep data secure, no method of transmission over the Internet is 100% secure.</p>

        <h2>5. Your Rights</h2>
        <p>You may request access, correction, or deletion of your personal data by contacting us at <a href="mailto:[support email]">[support email]</a>.</p>

        <h2>6. Cookies</h2>
        <p>Our website uses cookies for analytics and to enhance user experience. You can manage cookie preferences in your browser.</p>

        <h2>7. Changes to This Policy</h2>
        <p>We may update this Privacy Policy from time to time. Changes will be posted on this page with an updated date.</p>
        <p>For privacy concerns, contact <a href="mailto:[support email]">[support email]</a>.</p>

    </main>
        <Footer/>
    </>
    )
}