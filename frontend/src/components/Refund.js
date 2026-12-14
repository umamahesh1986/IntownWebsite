// import React from "react";
// import "./Privacy.css";
// import Header from "./Header";
// import Footer from "./Footer";

// const Refund = () => {
//   return (
//     <>
//     <Header />
//     <section className="legal-container">
//       <h1>Refund Policy – INtown</h1>
      
//       <p>
//         At INtown, our goal is to help you save more at local stores through INtown Privilege. 
//         We believe in transparency and want you to clearly understand our refund process before making a purchase.
//       </p>

//       <h2>1. Digital Privilege Access</h2>
//       <p>
//         INtown Privilege is a digital product that enables special saving benefits inside the INtown app. 
//         Once activated, the product is considered delivered.
//       </p>

//       <h2>2. No Refund After Activation</h2>
//       <p>
//         Once your INtown Privilege is activated, the purchase becomes non-refundable, as saving benefits 
//         are immediately unlocked and available for use.
//       </p>

//       <h2>3. Refund in Case of Technical Issues</h2>
//       <p>A refund will be considered only if:</p>
//       <ul>
//         <li>Payment is successful but INtown Privilege Access is not activated, or</li>
//         <li>You are unable to use INtown Privilege due to a technical issue from our side, and</li>
//         <li>The issue is reported within 48 hours of purchase.</li>
//       </ul>
//       <p>
//         If the total savings achieved by a user within one year are less than the subscription amount, 
//         INtown will refund the difference.
//       </p>

//       <h2>4. How to Request a Refund</h2>
//       <p>To request a refund, please email us with:</p>
//       <ul>
//         <li>Registered mobile number</li>
//         <li>Transaction ID</li>
//         <li>Reason for refund</li>
//       </ul>
//       <p>📧 <strong>support@intownlocal.com</strong></p>
//       <p>Our support team will review your request and respond within 5–7 working days.</p>

//       <h2>5. Refund Processing Time</h2>
//       <p>
//         If approved, the refund will be credited to the original payment method within 7–10 business days, 
//         depending on your bank or payment provider.
//       </p>

//       <h2>6. Policy Updates</h2>
//       <p>
//         INtown reserves the right to modify or update this refund policy at any time. 
//         Any changes will be reflected on this page.
//       </p>
//     </section>
//     <Footer />
//     </>
//   );
// };

// export default Refund;

import React from "react";
import { motion } from "framer-motion";
import "./Refund.css";

import Header from "./Header";
import Footer from "./Footer";

const cancellationSections = [
  {
    title: "Order Cancellation",
    description:
      "Customers may request cancellation of an order before the merchant accepts or begins processing it. Once an order has been accepted, prepared, dispatched, or fulfilled, cancellation may be restricted depending on the product, service, and merchant's applicable cancellation terms.",
  },
  {
    title: "Service and Booking Cancellation",
    description:
      "Customers may request cancellation of a service appointment or booking before the scheduled service begins. Cancellation eligibility, applicable charges, rescheduling options, and refund conditions may depend on the merchant's service policy and the time of the cancellation request.",
  },
  {
    title: "Refund Eligibility",
    description:
      "A refund may be considered when an eligible order or booking is successfully cancelled, a merchant cannot fulfil the confirmed order or service, a payment is collected but the transaction is not successfully completed, or another valid refund condition applies under the relevant merchant or payment policy.",
  },
  {
    title: "Refund Processing",
    description:
      "Approved refunds will generally be initiated through the original payment method or the applicable payment provider's refund process. The time taken for the refunded amount to appear in the customer's account depends on the payment gateway, bank, card issuer, UPI provider, or other payment service provider.",
  },
  {
    title: "Failed Transactions",
    description:
      "If money is debited but the order or booking is not confirmed, customers should first check the transaction status in the INtown app. The payment status will be verified with the payment provider. Eligible amounts will be handled through the applicable reversal or refund process.",
  },
  {
    title: "Duplicate Transactions",
    description:
      "If a customer is charged more than once for the same order or booking, INtown will review the transaction references and payment records. Any verified duplicate payment will be handled through the applicable refund or reversal process.",
  },
  {
    title: "Promotional Rewards and INtown Offers",
    description:
      "Promotional rewards, cashback, offer benefits, and other promotional value are separate from the purchase payment. They are not cash refunds and cannot be treated as a refund of the amount paid. Reward redemption, reversal, adjustment, and expiry are governed by the applicable INtown reward and offer terms.",
  },
  {
    title: "Customer Grievance Procedure",
    description:
      "Customers may contact INtown support to report cancellation issues, refund delays, failed payments, duplicate charges, or disputes. The support team will review the information, coordinate with the relevant merchant or payment provider where necessary, and communicate the resolution.",
  },
];

const Refund = () => {
  return (
    <>
      <Header />

      <main className="refund-page">
        <section className="refund-hero">
          <div className="refund-hero-glow" />

          <motion.div
            className="refund-hero-content"
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="refund-eyebrow">
              INTOWN CUSTOMER POLICY
            </span>

            <h1>
              Cancellation <span>& Refund</span> Policy
            </h1>

            <p>
              Clear information about order cancellations, service bookings,
              refunds, payment issues, and promotional rewards on INtown.
            </p>

            <a href="#refund-policy-details" className="refund-hero-link">
              Explore the policy
              <span>↗</span>
            </a>
          </motion.div>
        </section>

        <section className="refund-intro">
          <motion.div
            className="refund-intro-content"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
          >
            <span className="refund-section-label">OUR COMMITMENT</span>

            <h2>
              Transparent transactions.
              <br />
              <span>Clear customer support.</span>
            </h2>

            <p>
              INtown aims to provide a transparent experience for customers
              purchasing products or services from participating merchants.
              This policy explains how cancellation requests, refund
              eligibility, payment reversals, and promotional rewards are
              handled.
            </p>
          </motion.div>
        </section>

        <section
          className="refund-policy-section"
          id="refund-policy-details"
        >
          <div className="refund-section-heading">
            <span className="refund-section-label">POLICY DETAILS</span>
            <h2>Cancellation & Refund Guidelines</h2>
            <p>
              Please review the applicable conditions before placing an order
              or making a service booking.
            </p>
          </div>

          <div className="refund-policy-grid">
            {cancellationSections.map((item, index) => (
              <motion.article
                className="refund-policy-card"
                key={item.title}
                initial={{ opacity: 0, y: 45 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.65,
                  delay: (index % 2) * 0.12,
                  ease: "easeOut",
                }}
              >
                <div className="refund-card-top-line" />

                <div className="refund-card-content">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="refund-rewards-section">
          <motion.div
            className="refund-rewards-content"
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
          >
            <span className="refund-section-label">
              IMPORTANT DISTINCTION
            </span>

            <h2>
              Purchase Refunds
              <span> vs Promotional Rewards</span>
            </h2>

            <div className="refund-comparison-grid">
              <div className="refund-comparison-card">
                <h3>Purchase Payment Refund</h3>
                <p>
                  A purchase refund relates to money actually paid by the
                  customer for an eligible order or service. If approved, the
                  refund is processed through the applicable payment provider
                  and payment method.
                </p>
              </div>

              <div className="refund-comparison-card">
                <h3>Promotional Rewards</h3>
                <p>
                  Promotional rewards, cashback, and offer benefits are
                  separate promotional values. Their redemption, reversal,
                  adjustment, or expiry does not constitute a cash refund of
                  the customer's purchase payment.
                </p>
              </div>
            </div>

            <p className="refund-rewards-note">
              Promotional rewards are subject to the applicable INtown offer
              and reward terms. A reward reversal or expiry does not
              automatically create a right to a purchase payment refund.
            </p>
          </motion.div>
        </section>

        <section className="refund-support-section">
          <motion.div
            className="refund-support-card"
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
          >
            <span className="refund-section-label">NEED ASSISTANCE?</span>

            <h2>We're here to help.</h2>

            <p>
              For cancellation requests, refund-related questions, failed
              transactions, duplicate payments, or payment disputes, contact
              our customer support team.
            </p>

            <a href="mailto:support@intownlocal.com">
              support@intownlocal.com
            </a>

            <p className="refund-support-note">
              Please include your registered mobile number, order or booking
              reference, transaction ID, and a brief description of the issue
              to help us review your request.
            </p>
          </motion.div>
        </section>

        <section className="refund-footer-note">
          <p>
            INtown may update this policy when business operations, merchant
            agreements, payment provider requirements, or applicable laws
            change. The latest version will be published on this page.
          </p>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default Refund;
