import React, { useState } from "react";
import { motion } from "framer-motion";
import "./ForMerchants.css";

import Header from "./Header";
import Footer from "./Footer";
import Modal from "./Modal";

const funnelSteps = [
  {
    number: "01",
    title: "Visibility",
    desc: "Customers discover your business.",
  },
  {
    number: "02",
    title: "Interest",
    desc: "Customers explore what you offer.",
  },
  {
    number: "03",
    title: "Visit",
    desc: "Customers come to your store.",
  },
  {
    number: "04",
    title: "Purchase",
    desc: "Customers transact.",
  },
  {
    number: "05",
    title: "Return",
    desc: "Customers come back again.",
  },
];

const merchantFeatures = [
  {
    icon: "📍",
    title: "Business Discovery",
    desc: "Help nearby customers discover your business when they are ready to shop.",
  },
  {
    icon: "🎁",
    title: "Offers & Promotions",
    desc: "Create relevant offers that encourage customers to visit and purchase.",
  },
  {
    icon: "🤝",
    title: "Customer Engagement",
    desc: "Build meaningful relationships with customers in your local community.",
  },
  {
    icon: "↻",
    title: "Repeat Business",
    desc: "Give customers reasons to return and make your business their local choice.",
  },
];

const ForMerchants = () => {
  const [isMerchantRegistrationOpen, setIsMerchantRegistrationOpen] = useState(false);

  return (
    <div className="for-merchants">
      <Header />

      <main>

        {/* =====================================================
            HERO
        ===================================================== */}

        <section
          className="merchant-hero"
          style={{
            backgroundImage: `
              linear-gradient(
                90deg,
                rgba(0, 0, 0, 0.78) 0%,
                rgba(0, 0, 0, 0.58) 42%,
                rgba(0, 0, 0, 0.22) 72%,
                rgba(0, 0, 0, 0.12) 100%
              ),
              url("/images/merchant.jpg")
            `,
          }}
        >
          <div className="merchant-hero-inner">

            <motion.div
              className="merchant-hero-content"
              initial={{
                opacity: 0,
                x: -45,
              }}
              animate={{
                opacity: 1,
                x: 0,
              }}
              transition={{
                duration: 0.7,
                ease: "easeOut",
              }}
            >
              <span className="merchant-label">
                FOR MERCHANTS
              </span>

              <h1>
                Get discovered by the customers around you.
              </h1>

              <p>
                Your business deserves more visibility. INtown helps
                local businesses connect with nearby customers and
                build long-term relationships.
              </p>

              <motion.button
                type="button"
                className="merchant-primary-btn"
                onClick={() => setIsMerchantRegistrationOpen(true)}
                whileHover={{
                  scale: 1.04,
                }}
                whileTap={{
                  scale: 0.97,
                }}
              >
                Register Your Business
                <span>→</span>
              </motion.button>
            </motion.div>

          </div>
        </section>


        {/* =====================================================
            GROWTH FUNNEL
        ===================================================== */}

        <section className="merchant-funnel">

          <motion.div
            className="merchant-section-heading"
            initial={{
              opacity: 0,
              y: 30,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
              amount: 0.2,
            }}
            transition={{
              duration: 0.6,
            }}
          >

            <span className="merchant-section-label">
              MERCHANT GROWTH FUNNEL
            </span>

            <h2>
              Turn local discovery into
              <br />
              lasting growth.
            </h2>

            <div className="merchant-heading-line" />

            <p>
              INtown helps move customers through every
              stage of their journey with your business.
            </p>

          </motion.div>


          <div className="merchant-funnel-list">

            {funnelSteps.map((step, index) => (
              <motion.div
                key={step.number}
                className="merchant-funnel-item"
                initial={{
                  opacity: 0,
                  y: 30,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                  amount: 0.15,
                }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.08,
                }}
                whileHover={{
                  y: -6,
                }}
              >

                <div className="merchant-funnel-number">
                  {step.number}
                </div>

                <div className="merchant-funnel-text">

                  <h3>
                    {step.title}
                  </h3>

                  <p>
                    {step.desc}
                  </p>

                </div>

                {index !== funnelSteps.length - 1 && (
                  <div className="merchant-funnel-arrow">
                    →
                  </div>
                )}

              </motion.div>
            ))}

          </div>

        </section>


        {/* =====================================================
            FEATURES
        ===================================================== */}

        <section className="merchant-features">

          <motion.div
            className="merchant-section-heading"
            initial={{
              opacity: 0,
              y: 30,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
              amount: 0.2,
            }}
            transition={{
              duration: 0.6,
            }}
          >

            <span className="merchant-section-label">
              MERCHANT FEATURES
            </span>

            <h2>
              Everything you need
              <br />
              to grow locally.
            </h2>

            <div className="merchant-heading-line" />

          </motion.div>


          <div className="merchant-feature-grid">

            {merchantFeatures.map((feature, index) => (
              <motion.div
                key={feature.title}
                className="merchant-feature-card"
                initial={{
                  opacity: 0,
                  y: 35,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                  amount: 0.15,
                }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.08,
                }}
                whileHover={{
                  y: -7,
                }}
              >

                <div className="merchant-feature-icon">
                  {feature.icon}
                </div>

                <h3>
                  {feature.title}
                </h3>

                <p>
                  {feature.desc}
                </p>

              </motion.div>
            ))}

          </div>

        </section>

        {/* =====================================================
            MERCHANT OFFER AND CASHBACK MODEL
        ===================================================== */}

        <section className="merchant-offer-model">

          <motion.div
            className="merchant-section-heading"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
          >
            <span className="merchant-section-label">
              MERCHANT OFFER MODEL
            </span>

            <h2>
              A shared offer model.
              <br />
              More value for everyone.
            </h2>

            <div className="merchant-heading-line" />

            <p>
              INtown operates on a merchant-funded promotional
              offer-sharing model. Participating merchants provide
              promotional offers to customers through the INtown platform.
            </p>
          </motion.div>

          <div className="merchant-offer-content">

            <motion.div
              className="merchant-offer-allocation"
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
            >

              <div className="merchant-offer-card customer-allocation">
                <div className="merchant-allocation-icon">🎁</div>

                <span>Customer Allocation</span>

                <h3>80%</h3>

                <p>
                  Allocated towards customer cashback and rewards
                  within the INtown ecosystem.
                </p>
              </div>

              <div className="merchant-offer-card intown-allocation">
                <div className="merchant-allocation-icon">🏢</div>

                <span>INtown Platform Revenue</span>

                <h3>20%</h3>

                <p>
                  Retained by INtown as platform revenue from
                  the merchant-funded offer pool.
                </p>
              </div>

            </motion.div>

            <motion.div
              className="merchant-offer-example"
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >

              <div className="merchant-example-heading">
                <span>ILLUSTRATIVE EXAMPLE</span>
                <h3>How the offer is shared</h3>
                <p>
                  Example based on a customer purchase of ₹1,000
                  with a merchant-funded offer of 10%.
                </p>
              </div>

              <div className="merchant-example-purchase">
                <span>Customer Purchase Value</span>
                <strong>₹1,000</strong>
              </div>

              <div className="merchant-example-pool">
                <div>
                  <span>Merchant-funded Offer</span>
                  <strong>10%</strong>
                </div>

                <strong className="merchant-pool-amount">₹100</strong>
              </div>

              <div className="merchant-pool-bar">
                <div className="merchant-pool-customer" />
                <div className="merchant-pool-intown" />
              </div>

              <div className="merchant-example-breakdown">

                <div className="merchant-breakdown-item">
                  <span className="merchant-breakdown-dot customer-dot" />
                  <div>
                    <span>Customer Cashback / Rewards</span>
                    <strong>₹80</strong>
                    <small>80% of offer pool</small>
                  </div>
                </div>

                <div className="merchant-breakdown-item">
                  <span className="merchant-breakdown-dot intown-dot" />
                  <div>
                    <span>INtown Platform Revenue</span>
                    <strong>₹20</strong>
                    <small>20% of offer pool</small>
                  </div>
                </div>

              </div>

              <div className="merchant-example-total">
                <span>Total Merchant-funded Offer Pool</span>
                <strong>₹100</strong>
              </div>

            </motion.div>

          </div>

          <motion.div
            className="merchant-offer-notes"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
          >
            <div className="merchant-offer-note">
              <span className="merchant-note-icon">✓</span>
              <p>
                Customer rewards are redeemable within the INtown
                ecosystem and are not withdrawable as cash.
              </p>
            </div>

            <div className="merchant-offer-note">
              <span className="merchant-note-icon">✓</span>
              <p>
                INtown does not charge a standard 2% commission
                on the total transaction value.
              </p>
            </div>
          </motion.div>

        </section>



        {/* =====================================================
            FINAL CTA
        ===================================================== */}

        <section
          className="merchant-final"
          id="join-intown"
        >

          <motion.div
            className="merchant-final-card"
            initial={{
              opacity: 0,
              y: 35,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
              amount: 0.2,
            }}
            transition={{
              duration: 0.7,
            }}
          >

            <div className="merchant-final-content">

              <span className="merchant-section-label">
                GROW WITH INTOWN
              </span>

              <h2>
                Your business is local.
                <br />
                Your growth should be too.
              </h2>

              <div className="merchant-heading-line" />

              <p>
                Connect with nearby customers and build
                stronger relationships with your community.
              </p>

              <motion.button
                type="button"
                className="merchant-primary-btn"
                onClick={() => setIsMerchantRegistrationOpen(true)}
                whileHover={{
                  scale: 1.04,
                }}
                whileTap={{
                  scale: 0.97,
                }}
              >
                Register Your Business
                <span>→</span>
              </motion.button>

            </div>

          </motion.div>

        </section>

      </main>

      <Modal
        isOpen={isMerchantRegistrationOpen}
        onClose={() => setIsMerchantRegistrationOpen(false)}
        type="merchant"
      />

      <Footer />
    </div>
  );
};

export default ForMerchants;
