import React from 'react';
import { motion } from 'framer-motion';
import './Payments.css';
import Header from "./Header";
import Footer from "./Footer";

const Payments = () => {
  const validityFeatures = [
    {
      title: '12 Month Validity',
      description: 'Your INtown membership is valid for 12 months from the date of activation.',
      icon: '📅',
      color: '#ff6b35',
      image: '/images/instant-save.jpg'
    },
    {
      title: 'Unlimited Usage',
      description: 'Membership can be used unlimited times during this period across all partner stores.',
      icon: '♾️',
      color: '#ff8c42',
      image: '/images/unlimited_use.jpg'
    },
    {
      title: 'Smart Notifications',
      description: 'Notifications and reminders for renewal will be sent via the app, email, or SMS.',
      icon: '🔔',
      color: '#ff8c42',
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=300&fit=crop'
    }
  ];

  const refundFeatures = [
    {
      title: 'Non-Refundable',
      description: 'Membership fees are non-refundable once activated.',
      icon: '❌',
      color: '#e74c3c'
    },
    {
      title: 'Technical Errors',
      description: 'Refunds will only be considered if the membership was not activated due to a technical error.',
      icon: '🔧',
      color: '#f39c12'
    },
    {
      title: 'Duplicate Charges',
      description: 'Refunds will be considered if there was a duplicate charge during payment.',
      icon: '▭',
      color: '#e74c3c'
    },
    {
      title: '7-10 Day Processing',
      description: 'In such cases, refunds will be processed within 7–10 business days after verification.',
      icon: '⏰',
      color: '#f39c12'
    },
    {
      title: 'Non-Transferable',
      description: 'Memberships cannot be transferred or exchanged.',
      icon: '🚫',
      color: '#e74c3c'
    },
    {
      title: 'Misuse Policy',
      description: 'INtown reserves the right to suspend or revoke memberships if misuse or fraudulent activity is detected.',
      icon: '🛡️',
      color: '#f39c12'
    }
  ];

  const paymentPolicies = [
    {
      title: 'Customer Payment Processing',
      description: 'Customers can pay for eligible products and services using the payment methods made available at checkout. Online payments are processed through the integrated Paytm Payment Gateway.',
      icon: '💳'
    },
    {
      title: 'Payment Confirmation',
      description: 'Payment confirmation is based on the transaction status received from the payment processing system. Customers should retain their transaction reference or payment confirmation for future communication.',
      icon: '✓'
    },
    {
      title: 'Merchant Order Fulfilment',
      description: 'After the applicable order and payment details are confirmed, the merchant receives the relevant order or booking information. The merchant is responsible for fulfilling the order or service according to the agreed terms.',
      icon: '🛍️'
    },
    {
      title: 'Merchant Settlement Arrangements',
      description: 'Merchant settlements are governed by the payment processing arrangement approved by Paytm and the applicable merchant agreements. Settlement timelines, deductions, adjustments and payment responsibilities will follow those approved terms.',
      icon: '🏦'
    },
    {
      title: "INtown's Merchant Offer-Sharing Model",
      description: 'Participating merchants may offer discounts or promotional benefits to eligible INtown customers. The applicable offer, discount contribution, sharing arrangement and related accounting are governed by the agreed merchant terms and applicable business arrangements.',
      icon: '🤝'
    },
    {
      title: 'Failed Transactions',
      description: 'If a payment fails, remains pending or its status is unclear, customers should check the transaction status before attempting another payment. If an amount has been debited for an unsuccessful transaction, the case will be reviewed through the applicable payment provider process.',
      icon: '⚠️'
    },
    {
      title: 'Refund Processing',
      description: 'Refund requests are reviewed based on transaction status, the reason for the request, applicable merchant terms and the relevant refund policy. Approved refunds are processed through the applicable payment channel. The time taken for the amount to reflect may depend on the payment provider or bank.',
      icon: '↩️'
    },
    {
      title: 'Payment Disputes',
      description: 'Customers can raise payment-related disputes or concerns with INtown customer support. Transaction references and supporting information may be requested to investigate and resolve the issue in accordance with applicable payment provider procedures and merchant agreements.',
      icon: '📋'
    },
    {
      title: 'Customer Support',
      description: 'Customers can contact INtown through the support channels published on the website or application for assistance with payments, transaction status, failed transactions, refunds, order fulfilment and other payment-related concerns.',
      icon: '🎧'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6
      }
    }
  };

  return (
    <section id="payments" className="payments">
       <Header />
      <div className="payments-container">

        {/* Validity Section */}
        <motion.div
          className="policy-section validity-section"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="policy-header">
            <h2 className="policy-title">Validity</h2>
            <p className="policy-subtitle">
              Your INtown membership terms and conditions for a seamless experience.
            </p>
          </div>

          <motion.div
            className="policy-grid"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {validityFeatures.map((feature, index) => (
              <motion.div
                key={index}
                className="policy-card"
                variants={itemVariants}
                whileHover={{
                  scale: 1.05,
                  transition: { duration: 0.3 }
                }}
              >
                <div className="policy-image-container">
                  <img
                    src={feature.image}
                    alt={feature.title}
                    className="policy-image"
                  />
                  <div
                    className="policy-icon"
                    style={{ backgroundColor: feature.color }}
                  >
                    {feature.icon}
                  </div>
                </div>

                <div className="policy-content">
                  <h3 className="policy-card-title">{feature.title}</h3>
                  <p className="policy-card-description">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Refund Policy Section */}
        <motion.div
          className="policy-section refund-section"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <div className="policy-header">
            <h2 className="policy-title">Refund Policy</h2>
            <p className="policy-subtitle">
              Clear and transparent refund terms to ensure your peace of mind.
            </p>
          </div>

          <motion.div
            className="refund-grid"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {refundFeatures.map((feature, index) => (
              <motion.div
                key={index}
                className="refund-box"
                variants={itemVariants}
                whileHover={{
                  scale: 1.05,
                  transition: { duration: 0.3 }
                }}
              >
                <div
                  className="refund-icon"
                  style={{ backgroundColor: feature.color }}
                >
                  {feature.icon}
                </div>
                <h3 className="refund-title">{feature.title}</h3>
                <p className="refund-description">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Payment and Settlement Policy */}
        <motion.div
          className="payment-policy-section"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="payment-policy-header">
            <span className="payment-policy-label">
              PAYMENT INFORMATION
            </span>

            <h2 className="payment-policy-title">
              Payment and Settlement Policy
            </h2>

            <p className="payment-policy-subtitle">
              Transparent information about customer payments, merchant
              fulfilment, settlements, offers, refunds and payment support
              on INtown.
            </p>
          </div>

          <motion.div
            className="payment-policy-grid"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {paymentPolicies.map((policy, index) => (
              <motion.div
                key={index}
                className="payment-policy-card"
                variants={itemVariants}
                whileHover={{
                  y: -7,
                  transition: { duration: 0.3 }
                }}
              >
                <div className="payment-policy-icon">
                  {policy.icon}
                </div>

                <h3>{policy.title}</h3>
                <p>{policy.description}</p>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            className="settlement-notice"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <div className="settlement-notice-icon">ℹ️</div>

            <div className="settlement-notice-content">
              <h3>Important Settlement Information</h3>
              <p>
                The actual collection and movement of customer funds,
                merchant settlement timelines, applicable deductions,
                adjustments and offer accounting are subject to the
                payment arrangement approved by Paytm and the relevant
                merchant agreements. The applicable fund flow and
                settlement terms must be followed as approved and
                implemented. No specific settlement timeline or fund-flow
                method is represented here as active unless confirmed
                under those arrangements.
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* Trust Section */}
        <motion.div
          className="payments-cta"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <div className="cta-content">
            <h3 className="cta-title">Trusted by 10,000+ Members</h3>
            <p className="cta-subtitle">
              Transparent policies, reliable service
            </p>

            <div className="ratings">
              <div className="rating">
                <span className="rating-score">4.8/5</span>
                <span className="rating-platform">APP STORE</span>
              </div>

              <div className="rating">
                <span className="rating-score">4.8/5</span>
                <span className="rating-platform">PLAY STORE</span>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
      <Footer />
    </section>
       
  );
};

export default Payments;
