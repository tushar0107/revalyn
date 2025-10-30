import { Footer } from "@/components/Footer";
import "../style.css";

export default function ReturnPolicy(){
    
    return (
        <>
        <main>
            <h1>Return & Refund Policy</h1>
            <p className="muted">Last updated: <strong>[01 Nov 2025]</strong></p>

            <p>We want you to be fully satisfied with your purchase from <strong>Revalyn</strong>. Please read our return and refund guidelines below.</p>

            <h2>1. Eligibility for Returns</h2>
            <ul>
                <li>Returns are accepted within 7 days of delivery unless otherwise stated.</li>
                <li>Items must be unused, unworn, unwashed, and in original packaging with tags attached.</li>
                <li>Certain items (e.g., undergarments, sale items) may not be eligible for return.</li>
            </ul>

            <h2>2. Process for Returns</h2>
            <ul>
                <li>To initiate a return, contact us at <a href="mailto:[support email]">[support email]</a> with your order ID and reason for return.</li>
                <li>Once approved, you will receive instructions for shipping the item back.</li>
            </ul>

            <h2>3. Refunds</h2>
            <ul>
                <li>Refunds will be issued to the original payment method within 5–10 business days after we receive and inspect the returned item.</li>
                <li>Shipping charges are non-refundable unless the return is due to our error (wrong or defective item).</li>
            </ul>

            <h2>4. Exchanges</h2>
            <p>Exchanges are subject to product availability. If the requested item is unavailable, we will process a refund.</p>

            <h2>5. Damaged or Incorrect Items</h2>
            <p>If you receive a damaged or incorrect item, please contact us immediately with photos. We will arrange a replacement or refund.</p>

            <p>For return-related queries, contact <a href="mailto:[support email]">[support email]</a>.</p>
        </main>
        <Footer/>
        </>
    )
}