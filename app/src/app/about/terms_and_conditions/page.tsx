import { Footer } from "@/components/Footer";
import "../style.css";
import Link from "next/link";


export default function TermsAndConditions(){
    return(
        <>
        <main>
            <h1>Terms & Conditions</h1>
            <p className="muted">Last updated: <strong>[01 Nov 2025]</strong></p>

            <p>Welcome to <strong>Revalyn</strong>. By accessing or using our website and services, you agree to be bound by the following terms and conditions.</p>

            <h2>1. General</h2>
            <ul>
                <li>This website is owned and operated by <strong>Revalyn</strong>.</li>
                <li>By placing an order, you agree to be bound by these terms.</li>
            </ul>

            <h2>2. Products</h2>
            <ul>
                <li>We make every effort to display product colors and details accurately; slight variations may occur.</li>
                <li>Product availability may change without prior notice.</li>
            </ul>

            <h2>3. Orders & Payment</h2>
            <ul>
                <li>All orders are subject to acceptance and availability.</li>
                <li>Prices are listed in INR and include applicable taxes unless stated otherwise.</li>
                <li>Payment must be completed using the methods provided at checkout.</li>
            </ul>

            <h2>4. Shipping</h2>
            <ul>
                <li>Shipping timelines and charges are displayed at checkout.</li>
                <li>Delays may occur due to third-party courier services; we are not liable for their delays.</li>
            </ul>

            <h2>5. Returns & Refunds</h2>
            <p>Please refer to our <Link href="/about/return_policy">Return & Refund Policy</Link> for details on returns and refunds.</p>

            <h2>6. Intellectual Property</h2>
            <p>All content, images, logos, and designs are the property of <strong>Revalyn</strong> and may not be used without prior written permission.</p>

            <h2>7. Limitation of Liability</h2>
            <p>We shall not be liable for any indirect, incidental, or consequential damages arising from the use of our services.</p>

            <h2>8. Governing Law</h2>
            <p>These terms shall be governed by and construed in accordance with the laws of India.</p>
            <p>If you have any questions, contact us at <a href="mailto:[support email]">[support email]</a>.</p>
        </main>
        <Footer/>
        </>
    )
}