// import React from "react";
// import { motion } from "framer-motion";
// import "./HowItWorks.css";

// import Header from "./Header";
// import Footer from "./Footer";

// const HowItWorks = () => {
//   return (
//     <main className="how-it-works-page">

//       {/* HEADER */}
//       <Header />


//       {/* HERO SECTION */}
//       <section className="hiw-hero-section">
//         <div className="hiw-hero-glow"></div>

//         <div className="hiw-container hiw-hero-container">

//           <motion.span
//             className="hiw-eyebrow"
//             initial={{ opacity: 0, y: 30 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true, amount: 0.4 }}
//             transition={{ duration: 0.7 }}
//           >
//             How It Works
//           </motion.span>


//           <motion.h1
//             initial={{ opacity: 0, y: 50 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true, amount: 0.4 }}
//             transition={{
//               duration: 0.8,
//               delay: 0.1,
//               ease: "easeOut",
//             }}
//           >
//             A smarter way to
//             <span>discover local commerce.</span>
//           </motion.h1>


//           <motion.p
//             initial={{ opacity: 0, y: 30 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true, amount: 0.4 }}
//             transition={{
//               duration: 0.7,
//               delay: 0.2,
//             }}
//           >
//             INtown connects discovery, savings, businesses, brands,
//             and experiences in one ecosystem.
//           </motion.p>


//           <motion.a
//              href="/Download"
//               target="_blank"
//               rel="noopener,noreferrer"
//             className="hiw-primary-btn"
//             initial={{ opacity: 0, y: 25 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true, amount: 0.4 }}
//             transition={{
//               duration: 0.7,
//               delay: 0.3,
//             }}
//             whileHover={{
//               y: -4,
//               scale: 1.02,
//             }}
//             whileTap={{
//               scale: 0.97,
//             }}
//           >
//             Download the INtown App
//             <span>↗</span>
//           </motion.a>

//         </div>
//       </section>


//       {/* FOR CUSTOMERS */}
//       <section className="hiw-audience-section hiw-customer-section">

//         <div className="hiw-container">

//           <motion.div
//             className="hiw-section-intro"
//             initial={{ opacity: 0, y: 50 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true, amount: 0.3 }}
//             transition={{ duration: 0.8 }}
//           >

//             <span className="hiw-section-label">
//               For Customers
//             </span>

//             <h2>
//               Discover what is
//               <span>already around you.</span>
//             </h2>

//           </motion.div>


//           <motion.div
//             className="hiw-flow-card"
//             initial={{ opacity: 0, y: 60 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true, amount: 0.2 }}
//             transition={{
//               duration: 0.8,
//               delay: 0.15,
//             }}
//           >

//             <FlowItem number="01" title="Discover" />
//             <FlowArrow />
//             <FlowItem number="02" title="Choose" />
//             <FlowArrow />
//             <FlowItem number="03" title="Visit" />
//             <FlowArrow />
//             <FlowItem number="04" title="Save" />

//           </motion.div>

//         </div>

//       </section>


//       {/* FOR MERCHANTS */}
//       <section className="hiw-audience-section hiw-merchant-section">

//         <div className="hiw-container">

//           <motion.div
//             className="hiw-section-intro"
//             initial={{ opacity: 0, y: 50 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true, amount: 0.3 }}
//             transition={{ duration: 0.8 }}
//           >

//             <span className="hiw-section-label">
//               For Merchants
//             </span>

//             <h2>
//               Turn nearby visibility
//               <span>into real footfall.</span>
//             </h2>

//           </motion.div>


//           <motion.div
//             className="hiw-flow-card"
//             initial={{ opacity: 0, y: 60 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true, amount: 0.2 }}
//             transition={{
//               duration: 0.8,
//               delay: 0.15,
//             }}
//           >

//             <FlowItem number="01" title="List" />
//             <FlowArrow />
//             <FlowItem number="02" title="Get Discovered" />
//             <FlowArrow />
//             <FlowItem number="03" title="Attract Customers" />
//             <FlowArrow />
//             <FlowItem number="04" title="Grow" />

//           </motion.div>

//         </div>

//       </section>


//       {/* FOR BRANDS */}
//       <section className="hiw-audience-section hiw-brand-section">

//         <div className="hiw-container">

//           <motion.div
//             className="hiw-section-intro"
//             initial={{ opacity: 0, y: 50 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true, amount: 0.3 }}
//             transition={{ duration: 0.8 }}
//           >

//             <span className="hiw-section-label">
//               For Brands
//             </span>

//             <h2>
//               Move from online discovery
//               <span>to local shelves.</span>
//             </h2>

//           </motion.div>


//           <motion.div
//             className="hiw-flow-card"
//             initial={{ opacity: 0, y: 60 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true, amount: 0.2 }}
//             transition={{
//               duration: 0.8,
//               delay: 0.15,
//             }}
//           >

//             <FlowItem number="01" title="Partner" />
//             <FlowArrow />
//             <FlowItem number="02" title="Reach Local Customers" />
//             <FlowArrow />
//             <FlowItem number="03" title="Test" />
//             <FlowArrow />
//             <FlowItem number="04" title="Grow Offline" />

//           </motion.div>

//         </div>

//       </section>


//       {/* ECOSYSTEM VISUAL */}
//       <section className="hiw-ecosystem-section">

//         <div className="hiw-ecosystem-glow"></div>

//         <div className="hiw-container">

//           <motion.div
//             className="hiw-ecosystem-header"
//             initial={{ opacity: 0, y: 50 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true, amount: 0.3 }}
//             transition={{ duration: 0.8 }}
//           >

//             <span className="hiw-section-label">
//               Ecosystem Visual
//             </span>

//             <h2>
//               Customers
//               <span>↔ INtown ↔</span>
//               D2C Brands
//             </h2>

//           </motion.div>


//           {/* MAIN NETWORK */}
//           <motion.div
//             className="hiw-ecosystem-network"
//             initial={{ opacity: 0, scale: 0.9 }}
//             whileInView={{ opacity: 1, scale: 1 }}
//             viewport={{ once: true, amount: 0.3 }}
//             transition={{
//               duration: 0.9,
//               ease: "easeOut",
//             }}
//           >

//             <motion.div
//               className="hiw-network-card"
//               whileHover={{
//                 y: -6,
//                 scale: 1.03,
//               }}
//             >
//               <strong>Customers</strong>
//             </motion.div>


//             <motion.div
//               className="hiw-network-arrow"
//               animate={{
//                 x: [0, 8, 0],
//               }}
//               transition={{
//                 duration: 1.8,
//                 repeat: Infinity,
//                 ease: "easeInOut",
//               }}
//             >
//               ↔
//             </motion.div>


//             <motion.div
//               className="hiw-network-core"
//               whileHover={{
//                 scale: 1.05,
//               }}
//             >

//               <strong>INtown</strong>

//               <small>
//                 The connective layer
//                 of local commerce
//               </small>

//             </motion.div>


//             <motion.div
//               className="hiw-network-arrow"
//               animate={{
//                 x: [0, -8, 0],
//               }}
//               transition={{
//                 duration: 1.8,
//                 repeat: Infinity,
//                 ease: "easeInOut",
//               }}
//             >
//               ↔
//             </motion.div>


//             <motion.div
//               className="hiw-network-card"
//               whileHover={{
//                 y: -6,
//                 scale: 1.03,
//               }}
//             >
//               <strong>D2C Brands</strong>
//             </motion.div>

//           </motion.div>


//           {/* ECOSYSTEM ITEMS */}
//           <div className="hiw-ecosystem-items">

//             {[
//               "Local Stores",
//               "Services",
//               "Experiences",
//               "Communities",
//             ].map((item, index) => (
//               <motion.div
//                 key={item}
//                 className="hiw-ecosystem-item"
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
//                   amount: 0.2,
//                 }}
//                 transition={{
//                   duration: 0.5,
//                   delay: index * 0.1,
//                 }}
//                 whileHover={{
//                   y: -5,
//                 }}
//               >
//                 {item}
//               </motion.div>
//             ))}

//           </div>


//           <motion.p
//             className="hiw-ecosystem-description"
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
//               amount: 0.3,
//             }}
//             transition={{
//               duration: 0.7,
//               delay: 0.2,
//             }}
//           >
//             INtown connects{" "}
//             <strong>local stores, services, experiences,</strong>{" "}
//             and <strong>communities</strong> into one
//             discoverable network.
//           </motion.p>

//         </div>

//       </section>


//       {/* FOOTER */}
//       <Footer />

//     </main>
//   );
// };


// /* =========================================================
//    FLOW ITEM
// ========================================================= */

// const FlowItem = ({ number, title }) => {
//   return (
//     <motion.div
//       className="hiw-flow-item"
//       whileHover={{
//         y: -6,
//       }}
//       transition={{
//         duration: 0.25,
//       }}
//     >
//       <small>{number}</small>
//       <h3>{title}</h3>
//     </motion.div>
//   );
// };


// /* =========================================================
//    FLOW ARROW
// ========================================================= */

// const FlowArrow = () => {
//   return (
//     <motion.div
//       className="hiw-flow-arrow"
//       animate={{
//         x: [0, 6, 0],
//       }}
//       transition={{
//         duration: 1.5,
//         repeat: Infinity,
//         ease: "easeInOut",
//       }}
//     >
//       →
//     </motion.div>
//   );
// };


// export default HowItWorks;

import React from "react";
import { motion } from "framer-motion";
import "./HowItWorks.css";

import Header from "./Header";
import Footer from "./Footer";

const customerSteps = [
  "Customer registers or logs in to INtown.",
  "Customer discovers nearby participating merchants.",
  "Customer explores products, services and available merchant offers.",
  "Customer selects a product, service or booking.",
  "Customer reviews the applicable offer and payable amount.",
  "Customer proceeds to an available payment option, where applicable.",
  "Customer receives transaction confirmation.",
  "The merchant fulfils the order or service through the agreed fulfilment method."
];

const paymentSteps = [
  "Customer selects a product or service from a participating merchant.",
  "Applicable bill amount and merchant offer are displayed.",
  "Customer proceeds to checkout.",
  "Customer selects an available payment method.",
  "Where enabled and approved, payment is processed through the integrated Paytm Payment Gateway.",
  "Payment confirmation is generated for the customer.",
  "Merchant receives relevant order or booking information.",
  "Merchant fulfils the order or service.",
  "Merchant settlement and applicable offer accounting are completed according to the approved arrangement."
];

const customerIcons = ["◈", "⌖", "✧", "◇", "◎", "↗", "✓", "✦"];
const paymentIcons = ["◇", "₹", "▣", "↗", "⌁", "✓", "◈", "✦", "◎"];

const MotionCard = ({ children, index = 0, className = "" }) => {
  return (
    <motion.article
      className={`hiw-card ${className}`}
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.15 }}
      transition={{
        duration: 0.65,
        delay: (index % 4) * 0.08,
        ease: "easeOut"
      }}
      whileHover={{ y: -7 }}
    >
      {children}
      <span className="hiw-card-line" />
    </motion.article>
  );
};

const HowItWorks = () => {
  return (
    <main className="how-it-works-page">
      <Header />

      {/* HERO */}
      <section className="hiw-hero">
        <div className="hiw-hero-glow" />

        <motion.div
          className="hiw-hero-content"
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
        >
          <span className="hiw-eyebrow">THE INTOWN EXPERIENCE</span>

          <h1>
            Discover More.
            <br />
            <span>Experience Local.</span>
          </h1>

          <p>
            INtown connects customers with nearby businesses, products,
            services and promotional offers through one convenient platform.
          </p>

          <motion.a
            href="/Download"
            className="hiw-primary-btn"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
          >
            Download App <span>↗</span>
          </motion.a>
        </motion.div>
      </section>

      {/* HOW IT WORKS */}
      <section className="hiw-section">
        <div className="hiw-container">
          <motion.div
            className="hiw-section-heading"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.7 }}
          >
            <span className="hiw-eyebrow">
              SIMPLE. CONNECTED. CONVENIENT.
            </span>

            <h2>
              How It <span>Works</span>
            </h2>

            <p>
              A simple journey from discovering local businesses to
              experiencing their products and services.
            </p>
          </motion.div>

          <div className="hiw-customer-grid">
            {customerSteps.map((step, index) => (
              <MotionCard index={index} key={step}>
                <div className="hiw-card-icon">
                  {customerIcons[index]}
                </div>

                <p>{step}</p>
              </MotionCard>
            ))}
          </div>
        </div>
      </section>

      {/* HOW PAYMENTS WORK */}
      <section className="hiw-payment-section">
        <div className="hiw-container">
          <motion.div
            className="hiw-section-heading"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.7 }}
          >
            <span className="hiw-eyebrow">
              SECURE CHECKOUT EXPERIENCE
            </span>

            <h2>
              How <span>Payments Work</span>
            </h2>

            <p>
              An easy-to-understand payment journey connecting customers,
              participating merchants and the payment gateway.
            </p>
          </motion.div>

          <div className="hiw-payment-grid">
            {paymentSteps.map((step, index) => (
              <MotionCard index={index} key={step}>
                <div className="hiw-card-icon">
                  {paymentIcons[index]}
                </div>

                <p>{step}</p>
              </MotionCard>
            ))}
          </div>

          <motion.div
            className="hiw-compliance-note"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.7 }}
          >
            <span className="hiw-note-icon">i</span>

            <div>
              <h3>Payment & Settlement Information</h3>

              <p>
                The actual payment collection and merchant settlement process
                will follow the configuration and arrangement approved by
                Paytm. The website describes the applicable payment flow and
                does not imply that any unapproved split-settlement arrangement
                is already active.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* MERCHANT OFFER AND CASHBACK */}
      <section className="hiw-offer-section">
        <div className="hiw-container">
          <motion.div
            className="hiw-section-heading"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.7 }}
          >
            <span className="hiw-eyebrow">
              MERCHANT-FUNDED PROMOTIONS
            </span>

            <h2>
              Merchant Offer <span>& Cashback Model</span>
            </h2>

            <p>
              Participating merchants provide promotional offers to customers
              through the INtown platform.
            </p>
          </motion.div>

          <div className="hiw-model-card">
            <div className="hiw-model-intro">
              <span className="hiw-model-tag">
                OFFER SHARING MODEL
              </span>

              <h3>
                More value for customers.
                <br />
                More visibility for merchants.
              </h3>

              <p>
                The merchant-funded promotional offer pool is allocated
                between customer rewards and INtown platform revenue.
              </p>
            </div>

            <div className="hiw-split">
              <MotionCard index={0} className="hiw-split-card">
                <span className="hiw-split-label">
                  CUSTOMER ALLOCATION
                </span>

                <strong>80%</strong>

                <p>
                  Allocated towards customer cashback or rewards within the
                  INtown ecosystem.
                </p>
              </MotionCard>

              <MotionCard
                index={1}
                className="hiw-split-card hiw-split-orange"
              >
                <span className="hiw-split-label">
                  INTOWN PLATFORM
                </span>

                <strong>20%</strong>

                <p>
                  Retained by INtown as platform revenue from the
                  merchant-funded offer pool.
                </p>
              </MotionCard>
            </div>

            <div className="hiw-total">
              <span>Total merchant-funded offer pool</span>
              <strong>100%</strong>
            </div>
          </div>

          {/* EXAMPLE */}
          <motion.div
            className="hiw-example-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.7 }}
          >
            <div className="hiw-example-heading">
              <span className="hiw-eyebrow">A SIMPLE EXAMPLE</span>

              <h3>Understand the offer distribution</h3>

              <p>
                Example: A customer makes a purchase of ₹1,000 with a
                merchant-funded promotional offer of 10%.
              </p>
            </div>

            <div className="hiw-example-amount">
              <span>Purchase amount</span>
              <strong>₹1,000</strong>
            </div>

            <div className="hiw-example-amount">
              <span>Merchant-funded offer (10%)</span>
              <strong>₹100</strong>
            </div>

            <div className="hiw-example-results">
              <div>
                <span>Customer rewards allocation</span>
                <strong>₹80</strong>
                <small>80% of the offer pool</small>
              </div>

              <div>
                <span>INtown platform revenue</span>
                <strong>₹20</strong>
                <small>20% of the offer pool</small>
              </div>
            </div>
          </motion.div>

          {/* MODEL DETAILS */}
          <div className="hiw-info-grid">
            <MotionCard index={0}>
              <div className="hiw-card-icon">✧</div>

              <h3>Customer Rewards</h3>

              <p>
                Customer rewards can be redeemed within the INtown ecosystem
                and are not withdrawable as cash.
              </p>
            </MotionCard>

            <MotionCard index={1}>
              <div className="hiw-card-icon">◈</div>

              <h3>Merchant Promotions</h3>

              <p>
                Participating merchants provide promotional offers to help
                attract customers and encourage local discovery.
              </p>
            </MotionCard>

            <MotionCard index={2}>
              <div className="hiw-card-icon">◎</div>

              <h3>Platform Revenue</h3>

              <p>
                INtown's platform revenue is based on the applicable share
                of the merchant-funded offer pool. INtown does not charge a
                standard 2% commission on the total transaction value.
              </p>
            </MotionCard>
          </div>
        </div>
      </section>

      {/* INTOWN ECOSYSTEM */}
      <section className="hiw-ecosystem">
        <div className="hiw-container">
          <motion.div
            className="hiw-ecosystem-content"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.8 }}
          >
            <span className="hiw-eyebrow">
              ONE CONNECTED ECOSYSTEM
            </span>

            <h2>
              Bringing Local <span>Communities Together</span>
            </h2>

            <p>
              INtown brings customers and participating merchants together
              through local products, services, experiences and promotional
              opportunities.
            </p>

            <div className="hiw-ecosystem-flow">
              <div>Customers</div>
              <span>↔</span>
              <div className="hiw-ecosystem-brand">INtown</div>
              <span>↔</span>
              <div>Local Businesses</div>
            </div>

            <div className="hiw-ecosystem-tags">
              <span>Local Stores</span>
              <span>Products</span>
              <span>Services</span>
              <span>Experiences</span>
              <span>Communities</span>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default HowItWorks;
