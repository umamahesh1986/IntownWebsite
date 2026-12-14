import React from "react";
import { motion } from "framer-motion";
import "./PaytmWorkes.css";

import Header from "./Header";
import Footer from "./Footer";

const paymentSteps = [
  "Customer selects a product or service from a participating merchant.",
  "The applicable bill amount and merchant offer are displayed.",
  "Customer proceeds to checkout.",
  "Customer selects an available payment method.",
  "Payment is processed through the integrated Paytm Payment Gateway.",
  "Payment confirmation is generated for the customer.",
  "The merchant receives the relevant order or booking information.",
  "The merchant fulfils the order or service.",
  "Merchant settlement and applicable offer accounting are completed according to the approved arrangement.",
];

const PaytmWorkes = () => {
  return (
    <main className="payment-flow-page">
      <Header />

      {/* HERO SECTION */}
      <section className="payment-hero-section">
        <div className="payment-hero-glow"></div>

        <div className="payment-container payment-hero-container">
          <motion.span
            className="payment-eyebrow"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            Payment Flow
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 45 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            Simple, secure and
            <span>convenient payments.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            Understand how payments work on INtown, from selecting a
            product or service to payment confirmation and merchant fulfilment.
          </motion.p>
        </div>
      </section>

      {/* PAYMENT PROCESS */}
      <section className="payment-process-section">
        <div className="payment-container">
          <motion.div
            className="payment-section-header"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2>
              How payments work
              <span>on INtown.</span>
            </h2>

            <p>
              A guided payment journey connecting customers, participating
              merchants and the integrated payment gateway.
            </p>
          </motion.div>

          <div className="payment-flow-grid">
            {paymentSteps.map((step) => (
              <motion.div
                key={step}
                className="payment-flow-card"
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6 }}
                whileHover={{ y: -5 }}
              >
                <div className="payment-flow-card-content">
                  <p>{step}</p>
                </div>

                <span className="payment-flow-arrow">↗</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PAYMENT GATEWAY */}
      <section className="payment-gateway-section">
        <div className="payment-container">
          <motion.div
            className="payment-gateway-content"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="payment-gateway-text">
              <span className="payment-section-label">
                Payment Processing
              </span>

              <h2>
                Powered by
                <span>Paytm Payment Gateway.</span>
              </h2>

              <p>
                INtown integrates Paytm Payment Gateway to facilitate
                digital payment processing. Customers can select from
                the payment methods made available during checkout.
                Payment status is communicated through the applicable
                transaction confirmation process.
              </p>
            </div>

            <div className="payment-gateway-card">
              <div className="payment-gateway-icon">₹</div>

              <strong>Payment Processing</strong>

              <span>Paytm Payment Gateway</span>

              <div className="payment-gateway-status">
                <span></span>
                Transaction status confirmation
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* MERCHANT FULFILMENT */}
      <section className="payment-fulfilment-section">
        <div className="payment-container">
          <motion.div
            className="payment-section-header"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2>
              From payment confirmation
              <span>to fulfilment.</span>
            </h2>

            <p>
              Once the transaction is confirmed, the relevant order or
              booking information is made available to the merchant
              for fulfilment.
            </p>
          </motion.div>

          <div className="payment-fulfilment-card">
            <div className="payment-fulfilment-item">
              <strong>Customer Confirmation</strong>
              <p>
                The customer receives the applicable payment confirmation
                and transaction details.
              </p>
            </div>

            <div className="payment-fulfilment-connector">→</div>

            <div className="payment-fulfilment-item">
              <strong>Merchant Notification</strong>
              <p>
                The merchant receives relevant order or booking information.
              </p>
            </div>

            <div className="payment-fulfilment-connector">→</div>

            <div className="payment-fulfilment-item">
              <strong>Order Fulfilment</strong>
              <p>
                The merchant fulfils the product, service or booking
                according to the agreed terms.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* MERCHANT SETTLEMENT */}
      <section className="payment-settlement-section">
        <div className="payment-container">
          <motion.div
            className="payment-settlement-card"
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="payment-section-label">
              Merchant Settlement
            </span>

            <h2>
              Transparent settlement
              <span>and offer accounting.</span>
            </h2>

            <p>
              Merchant settlements and applicable offer accounting are
              handled in accordance with the approved payment processing
              arrangement, applicable Paytm terms and the relevant
              merchant agreements.
            </p>

            <p>
              Settlement timelines, fund flow, deductions and other
              applicable adjustments are subject to the confirmed
              arrangement.
            </p>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default PaytmWorkes;
