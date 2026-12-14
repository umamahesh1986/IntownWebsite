// import React, { useState } from "react";
// import { motion } from "framer-motion";
// import "./ForMerchants.css";

// import Header from "./Header";
// import Footer from "./Footer";
// import Modal from "./Modal";

// const funnelSteps = [
//   {
//     number: "01",
//     title: "Visibility",
//     desc: "Customers discover your business.",
//   },
//   {
//     number: "02",
//     title: "Interest",
//     desc: "Customers explore what you offer.",
//   },
//   {
//     number: "03",
//     title: "Visit",
//     desc: "Customers come to your store.",
//   },
//   {
//     number: "04",
//     title: "Purchase",
//     desc: "Customers transact.",
//   },
//   {
//     number: "05",
//     title: "Return",
//     desc: "Customers come back again.",
//   },
// ];

// const merchantFeatures = [
//   {
//     icon: "📍",
//     title: "Business Discovery",
//     desc: "Help nearby customers discover your business when they are ready to shop.",
//   },
//   {
//     icon: "🎁",
//     title: "Offers & Promotions",
//     desc: "Create relevant offers that encourage customers to visit and purchase.",
//   },
//   {
//     icon: "🤝",
//     title: "Customer Engagement",
//     desc: "Build meaningful relationships with customers in your local community.",
//   },
//   {
//     icon: "↻",
//     title: "Repeat Business",
//     desc: "Give customers reasons to return and make your business their local choice.",
//   },
// ];

// const ForMerchants = () => {
//   const [isMerchantRegistrationOpen, setIsMerchantRegistrationOpen] = useState(false);

//   return (
//     <div className="for-merchants">
//       <Header />

//       <main>

//         {/* =====================================================
//             HERO
//         ===================================================== */}

//         <section
//           className="merchant-hero"
//           style={{
//             backgroundImage: `
//               linear-gradient(
//                 90deg,
//                 rgba(0, 0, 0, 0.78) 0%,
//                 rgba(0, 0, 0, 0.58) 42%,
//                 rgba(0, 0, 0, 0.22) 72%,
//                 rgba(0, 0, 0, 0.12) 100%
//               ),
//               url("/images/merchant.jpg")
//             `,
//           }}
//         >
//           <div className="merchant-hero-inner">

//             <motion.div
//               className="merchant-hero-content"
//               initial={{
//                 opacity: 0,
//                 x: -45,
//               }}
//               animate={{
//                 opacity: 1,
//                 x: 0,
//               }}
//               transition={{
//                 duration: 0.7,
//                 ease: "easeOut",
//               }}
//             >
//               <span className="merchant-label">
//                 FOR MERCHANTS
//               </span>

//               <h1>
//                 Get discovered by the customers around you.
//               </h1>

//               <p>
//                 Your business deserves more visibility. INtown helps
//                 local businesses connect with nearby customers and
//                 build long-term relationships.
//               </p>

//               <motion.button
//                 type="button"
//                 className="merchant-primary-btn"
//                 onClick={() => setIsMerchantRegistrationOpen(true)}
//                 whileHover={{
//                   scale: 1.04,
//                 }}
//                 whileTap={{
//                   scale: 0.97,
//                 }}
//               >
//                 Register Your Business
//                 <span>→</span>
//               </motion.button>
//             </motion.div>

//           </div>
//         </section>


//         {/* =====================================================
//             GROWTH FUNNEL
//         ===================================================== */}

//         <section className="merchant-funnel">

//           <motion.div
//             className="merchant-section-heading"
//             initial={{
//               opacity: 0,
//               y: 30,
//             }}
//             whileInView={{
//               opacity: 1,
//               y: 0,
//             }}
//             viewport={{
//               once: true,
//               amount: 0.2,
//             }}
//             transition={{
//               duration: 0.6,
//             }}
//           >

//             <span className="merchant-section-label">
//               MERCHANT GROWTH FUNNEL
//             </span>

//             <h2>
//               Turn local discovery into
//               <br />
//               lasting growth.
//             </h2>

//             <div className="merchant-heading-line" />

//             <p>
//               INtown helps move customers through every
//               stage of their journey with your business.
//             </p>

//           </motion.div>


//           <div className="merchant-funnel-list">

//             {funnelSteps.map((step, index) => (
//               <motion.div
//                 key={step.number}
//                 className="merchant-funnel-item"
//                 initial={{
//                   opacity: 0,
//                   y: 30,
//                 }}
//                 whileInView={{
//                   opacity: 1,
//                   y: 0,
//                 }}
//                 viewport={{
//                   once: true,
//                   amount: 0.15,
//                 }}
//                 transition={{
//                   duration: 0.45,
//                   delay: index * 0.08,
//                 }}
//                 whileHover={{
//                   y: -6,
//                 }}
//               >

//                 <div className="merchant-funnel-number">
//                   {step.number}
//                 </div>

//                 <div className="merchant-funnel-text">

//                   <h3>
//                     {step.title}
//                   </h3>

//                   <p>
//                     {step.desc}
//                   </p>

//                 </div>

//                 {index !== funnelSteps.length - 1 && (
//                   <div className="merchant-funnel-arrow">
//                     →
//                   </div>
//                 )}

//               </motion.div>
//             ))}

//           </div>

//         </section>


//         {/* =====================================================
//             FEATURES
//         ===================================================== */}

//         <section className="merchant-features">

//           <motion.div
//             className="merchant-section-heading"
//             initial={{
//               opacity: 0,
//               y: 30,
//             }}
//             whileInView={{
//               opacity: 1,
//               y: 0,
//             }}
//             viewport={{
//               once: true,
//               amount: 0.2,
//             }}
//             transition={{
//               duration: 0.6,
//             }}
//           >

//             <span className="merchant-section-label">
//               MERCHANT FEATURES
//             </span>

//             <h2>
//               Everything you need
//               <br />
//               to grow locally.
//             </h2>

//             <div className="merchant-heading-line" />

//           </motion.div>


//           <div className="merchant-feature-grid">

//             {merchantFeatures.map((feature, index) => (
//               <motion.div
//                 key={feature.title}
//                 className="merchant-feature-card"
//                 initial={{
//                   opacity: 0,
//                   y: 35,
//                 }}
//                 whileInView={{
//                   opacity: 1,
//                   y: 0,
//                 }}
//                 viewport={{
//                   once: true,
//                   amount: 0.15,
//                 }}
//                 transition={{
//                   duration: 0.45,
//                   delay: index * 0.08,
//                 }}
//                 whileHover={{
//                   y: -7,
//                 }}
//               >

//                 <div className="merchant-feature-icon">
//                   {feature.icon}
//                 </div>

//                 <h3>
//                   {feature.title}
//                 </h3>

//                 <p>
//                   {feature.desc}
//                 </p>

//               </motion.div>
//             ))}

//           </div>

//         </section>


//         {/* =====================================================
//             FINAL CTA
//         ===================================================== */}

//         <section
//           className="merchant-final"
//           id="join-intown"
//         >

//           <motion.div
//             className="merchant-final-card"
//             initial={{
//               opacity: 0,
//               y: 35,
//             }}
//             whileInView={{
//               opacity: 1,
//               y: 0,
//             }}
//             viewport={{
//               once: true,
//               amount: 0.2,
//             }}
//             transition={{
//               duration: 0.7,
//             }}
//           >

//             <div className="merchant-final-content">

//               <span className="merchant-section-label">
//                 GROW WITH INTOWN
//               </span>

//               <h2>
//                 Your business is local.
//                 <br />
//                 Your growth should be too.
//               </h2>

//               <div className="merchant-heading-line" />

//               <p>
//                 Connect with nearby customers and build
//                 stronger relationships with your community.
//               </p>

//               <motion.button
//                 type="button"
//                 className="merchant-primary-btn"
//                 onClick={() => setIsMerchantRegistrationOpen(true)}
//                 whileHover={{
//                   scale: 1.04,
//                 }}
//                 whileTap={{
//                   scale: 0.97,
//                 }}
//               >
//                 Register Your Business
//                 <span>→</span>
//               </motion.button>

//             </div>

//           </motion.div>

//         </section>

//       </main>

//       <Modal
//         isOpen={isMerchantRegistrationOpen}
//         onClose={() => setIsMerchantRegistrationOpen(false)}
//         type="merchant"
//       />

//       <Footer />
//     </div>
//   );
// };

// export default ForMerchants;
import React, { useState } from "react";
import { motion } from "framer-motion";
import "./ForMerchants.css";

import Header from "./Header";
import Footer from "./Footer";
import Modal from "./Modal";

const funnelSteps = [
  {
    title: "Visibility",
    desc: "Customers discover your business.",
    icon: "◉",
  },
  {
    title: "Interest",
    desc: "Customers explore what you offer.",
    icon: "✧",
  },
  {
    title: "Visit",
    desc: "Customers come to your store.",
    icon: "⌖",
  },
  {
    title: "Purchase",
    desc: "Customers transact.",
    icon: "◇",
  },
  {
    title: "Return",
    desc: "Customers come back again.",
    icon: "↻",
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

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: { opacity: 1, y: 0 },
};

const ForMerchants = () => {
  const [isMerchantRegistrationOpen, setIsMerchantRegistrationOpen] =
    useState(false);

  const openRegistration = () => {
    setIsMerchantRegistrationOpen(true);
  };

  return (
    <div className="for-merchants">
      <Header />

      <main>
        {/* HERO */}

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
              initial={{ opacity: 0, x: -45 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
            >
              <span className="merchant-label">FOR MERCHANTS</span>

              <h1>Get discovered by the customers around you.</h1>

              <p>
                Your business deserves more visibility. INtown helps local
                businesses connect with nearby customers and build long-term
                relationships.
              </p>

              <motion.button
                type="button"
                className="merchant-primary-btn"
                onClick={openRegistration}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
              >
                Register Your Business
                <span>→</span>
              </motion.button>
            </motion.div>
          </div>
        </section>

        {/* GROWTH FUNNEL */}

        <section className="merchant-funnel">
          <motion.div
            className="merchant-section-heading"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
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
              INtown helps move customers through every stage of their journey
              with your business.
            </p>
          </motion.div>

          <div className="merchant-funnel-list">
            {funnelSteps.map((step, index) => (
              <motion.div
                key={step.title}
                className="merchant-funnel-item"
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.1,
                }}
                whileHover={{
                  y: -9,
                  transition: { duration: 0.25 },
                }}
              >
                <div className="merchant-funnel-icon">{step.icon}</div>

                <div className="merchant-funnel-text">
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* FEATURES */}

        <section className="merchant-features">
          <motion.div
            className="merchant-section-heading"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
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
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.1,
                }}
                whileHover={{
                  y: -9,
                  transition: { duration: 0.25 },
                }}
              >
                <div className="merchant-feature-icon">{feature.icon}</div>

                <h3>{feature.title}</h3>

                <p>{feature.desc}</p>

                <span className="merchant-card-accent" />
              </motion.div>
            ))}
          </div>
        </section>

        {/* MERCHANT OFFER AND CASHBACK MODEL */}

        <section className="merchant-offer-model">
          <div className="merchant-offer-container">
            <motion.div
              className="merchant-offer-heading"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65 }}
            >
              <span className="merchant-offer-label">
                MERCHANT OFFER MODEL
              </span>

              <h2>Merchant Offer and Cashback Model</h2>

              <div className="merchant-offer-heading-line" />

              <p>
                INtown operates on a merchant-funded promotional offer-sharing
                model. Participating merchants provide promotional offers to
                customers through the INtown platform.
              </p>
            </motion.div>

            <div className="merchant-allocation-grid">
              <motion.article
                className="merchant-allocation-card customer-allocation"
                initial={{ opacity: 0, y: 45 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6 }}
                whileHover={{ y: -10 }}
              >
                <div className="allocation-card-top">
                  <span className="allocation-icon">✧</span>
                  <span className="allocation-kicker">
                    CUSTOMER REWARDS
                  </span>
                </div>

                <strong className="allocation-percentage">80%</strong>

                <h3>Customer cashback / rewards allocation</h3>

                <p>
                  The larger share of the applicable merchant-funded offer
                  pool is allocated towards customer cashback and rewards.
                </p>

                <div className="allocation-progress">
                  <motion.span
                    className="customer-progress"
                    initial={{ width: 0 }}
                    whileInView={{ width: "80%" }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.1, delay: 0.25 }}
                  />
                </div>

                <span className="allocation-footnote">
                  Customer rewards allocation
                </span>
              </motion.article>

              <motion.article
                className="merchant-allocation-card intown-allocation"
                initial={{ opacity: 0, y: 45 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: 0.15 }}
                whileHover={{ y: -10 }}
              >
                <div className="allocation-card-top">
                  <span className="allocation-icon">◆</span>
                  <span className="allocation-kicker">
                    INTOWN PLATFORM
                  </span>
                </div>

                <strong className="allocation-percentage">20%</strong>

                <h3>INtown platform revenue</h3>

                <p>
                  The remaining share of the applicable merchant-funded offer
                  pool is retained by INtown as platform revenue.
                </p>

                <div className="allocation-progress">
                  <motion.span
                    className="intown-progress"
                    initial={{ width: 0 }}
                    whileInView={{ width: "20%" }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.1, delay: 0.4 }}
                  />
                </div>

                <span className="allocation-footnote">
                  INtown platform allocation
                </span>
              </motion.article>
            </div>

            <motion.div
              className="merchant-offer-example"
              initial={{ opacity: 0, y: 45 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65 }}
            >
              <div className="merchant-example-heading">
                <span className="example-label">ILLUSTRATIVE EXAMPLE</span>

                <h3>How a merchant-funded offer is shared</h3>

                <p>
                  If a customer makes a purchase worth ₹1,000 and the
                  merchant-funded offer is 10% (₹100):
                </p>
              </div>

              <div className="offer-example-grid">
                <div className="offer-example-item">
                  <span>Purchase value</span>
                  <strong>₹1,000</strong>
                </div>

                <div className="offer-example-item">
                  <span>Merchant-funded offer</span>
                  <strong>₹100</strong>
                </div>

                <div className="offer-example-item customer-example">
                  <span>Customer rewards</span>
                  <strong>₹80</strong>
                </div>

                <div className="offer-example-item intown-example">
                  <span>INtown platform revenue</span>
                  <strong>₹20</strong>
                </div>
              </div>

              <div className="merchant-offer-breakdown">
                <div className="breakdown-title">
                  Offer pool allocation
                </div>

                <div className="breakdown-bar">
                  <motion.span
                    className="breakdown-customer"
                    initial={{ width: 0 }}
                    whileInView={{ width: "80%" }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2 }}
                  />

                  <motion.span
                    className="breakdown-intown"
                    initial={{ width: 0 }}
                    whileInView={{ width: "20%" }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: 0.2 }}
                  />
                </div>

                <div className="breakdown-legend">
                  <span className="legend-customer">
                    <i />
                    Customer rewards — ₹80
                  </span>

                  <span className="legend-intown">
                    <i />
                    INtown — ₹20
                  </span>
                </div>
              </div>

              <div className="merchant-offer-notes">
                <p>
                  Customer rewards are redeemable within the INtown ecosystem
                  and are not withdrawable as cash.
                </p>

                <p>
                  INtown does not charge a standard 2% commission on the total
                  transaction value.
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* FINAL CTA */}

        <section className="merchant-final" id="join-intown">
          <motion.div
            className="merchant-final-card"
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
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
                Connect with nearby customers and build stronger relationships
                with your community.
              </p>

              <motion.button
                type="button"
                className="merchant-primary-btn"
                onClick={openRegistration}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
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