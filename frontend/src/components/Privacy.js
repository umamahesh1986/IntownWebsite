// import React from "react";
// import "./Privacy.css";
// import Header from "./Header";
// import Footer from "./Footer";

// const Privacy = () => {
//   return (
//     <>
//     <Header />
//     <section className="legal-container">

//       <h1>Privacy Policy – Intown</h1>

//       <p><strong>Effective Date:</strong> 04 March 2026</p>

//       <p>
//         Intown (“we”, “our”, or “us”) operates the Intown mobile application (the “App”). 
//         This Privacy Policy explains how we collect, use, disclose, and protect your information.
//       </p>

//       <h2>1. Information We Collect</h2>

//       <p>
//         <strong>Personal Information:</strong> Phone number (for OTP verification), 
//         basic account info, and preferences.
//       </p>

//       <p>
//         <strong>Location Information:</strong> Approximate location data to help 
//         show nearby participating merchants.
//       </p>

//       <p>
//         <strong>Usage Information:</strong> App activity, device info, and 
//         performance data to improve the experience.
//       </p>

//       <h2>2. How We Use Your Information</h2>

//       <ul>
//         <li>To manage user accounts and OTP authentication</li>
//         <li>To display nearby participating merchants</li>
//         <li>To provide customer support and prevent misuse</li>
//       </ul>

//       <p>We do not sell your personal information to third parties.</p>

//       <h2>3. Merchant Listings</h2>

//       <p>
//         Merchant information (business name, address, contact details) may be 
//         visible to users to help discover services.
//       </p>

//       <h2>4. Data Sharing</h2>

//       <p>
//         We may share limited info with trusted service providers 
//         (Cloud hosting, Auth, Analytics) who are required to protect user data.
//       </p>

//       <h2>5. Data Security</h2>

//       <p>
//         We take reasonable measures to protect user data, though no digital 
//         platform is 100% secure.
//       </p>

//       <h2>6. Data Retention</h2>

//       <p>
//         We retain info as long as necessary for services or legal obligations. 
//         Users may request account deletion.
//       </p>

//       <h2>7. Children's Privacy</h2>

//       <p>
//         Intown is not intended for children under 13. We do not knowingly 
//         collect their info.
//       </p>

//       <h2>8. User Rights</h2>

//       <p>
//         Users may request access, correction, or deletion of their personal 
//         information via the contact info below.
//       </p>

//       <h2>9. Third-Party Services</h2>

//       <p>
//         The app uses services like Firebase Authentication and Cloud 
//         infrastructure which have their own privacy policies.
//       </p>

//       <h2>10. Changes to This Policy</h2>

//       <p>
//         Updates will be posted on this page and become effective immediately 
//         upon publication.
//       </p>

//       <h2>11. Contact Us</h2>

//       <div className="contact-box">
//         <p><strong>Email:</strong> support@intownlocal.com</p>
//         <p><strong>Company:</strong> Yagnavihar Lifestyle Private Limited</p>
//         <p><strong>Location:</strong> Hyderabad, India</p>
//       </div>

//     </section>
//     <Footer />
//     </>
//   );
// };

// export default Privacy;

import React from "react";
import { motion } from "framer-motion";
import "./Privacy.css";

import Header from "./Header";
import Footer from "./Footer";

const privacySections = [
  {
    title: "Information We Collect",
    content: (
      <>
        <p>Depending on how you use INtown, we may collect the following information:</p>
        <ul>
          <li>Account information such as your name, registered mobile number, and other details provided during registration.</li>
          <li>Location information, where permission is provided, to identify nearby participating merchants and relevant services.</li>
          <li>Merchant information such as business name, address, contact details, and business-related information.</li>
          <li>Order, booking, transaction, payment status, and refund-related information.</li>
          <li>Device information, application usage, and technical data required for platform functionality, security, and performance.</li>
          <li>Customer support communications and information submitted when reporting an issue.</li>
        </ul>
      </>
    ),
  },
  {
    title: "How We Use Your Information",
    content: (
      <>
        <p>INtown may use collected information to:</p>
        <ul>
          <li>Create and manage customer and merchant accounts.</li>
          <li>Authenticate users and maintain account security.</li>
          <li>Display nearby merchants, products, services, and available offers.</li>
          <li>Facilitate eligible orders, bookings, and payment-related activities.</li>
          <li>Maintain transaction records and support refund or dispute reviews.</li>
          <li>Manage eligible promotional benefits, cashback, and INCoins.</li>
          <li>Respond to customer enquiries and grievances.</li>
          <li>Improve platform functionality, reliability, and security.</li>
          <li>Meet applicable legal and regulatory requirements.</li>
        </ul>
      </>
    ),
  },
  {
    title: "Payments and Transaction Information",
    content: (
      <>
        <p>
          When customers make payments through INtown, relevant transaction
          information may be processed to facilitate payment verification,
          order confirmation, settlement-related activities, and refunds.
        </p>
        <p>
          Payments may be facilitated through integrated payment gateways
          and authorised payment service providers, including Paytm where
          the integration is enabled and approved.
        </p>
        <p>
          Payment providers may independently collect and process payment
          information under their own privacy policies and applicable
          requirements. INtown may receive transaction references, payment
          status, and other information needed to manage the transaction.
        </p>
      </>
    ),
  },
  {
    title: "Merchant and Order Information",
    content: (
      <>
        <p>
          INtown displays participating merchant information to help
          customers discover local businesses and available products or
          services.
        </p>
        <p>
          Relevant order or booking information may be shared with the
          respective merchant to enable order acceptance, service
          fulfilment, customer communication, and related support.
        </p>
        <p>
          Merchants are responsible for handling customer information
          received through the platform in accordance with applicable
          privacy and data protection requirements.
        </p>
      </>
    ),
  },
  {
    title: "Information Sharing",
    content: (
      <>
        <p>We may share relevant information with:</p>
        <ul>
          <li>Participating merchants, where required to fulfil orders or bookings.</li>
          <li>Payment gateways and payment service providers for payment processing and transaction verification.</li>
          <li>Technology, hosting, authentication, analytics, and security service providers supporting INtown.</li>
          <li>Professional advisers, regulators, or government authorities where disclosure is legally required.</li>
        </ul>
        <p>
          We do not sell customers' personal information as a business
          practice. Information is shared only where necessary for the
          purposes described in this policy or as otherwise permitted
          by law.
        </p>
      </>
    ),
  },
  {
    title: "Location and Device Permissions",
    content: (
      <>
        <p>
          INtown may request access to device location to show nearby
          merchants and location-based services. Location access depends
          on the permissions granted through your device settings.
        </p>
        <p>
          Device and technical information may be used to maintain
          application performance, diagnose errors, prevent misuse,
          and improve security.
        </p>
        <p>
          You can manage location and other application permissions
          through your device settings. Some features may not work
          fully if required permissions are disabled.
        </p>
      </>
    ),
  },
  {
    title: "Data Security",
    content: (
      <p>
        Yagnavihar Lifestyle Private Limited takes reasonable technical
        and organisational measures to protect information against
        unauthorised access, misuse, loss, alteration, or disclosure.
        However, no internet-based service or electronic storage
        method can be guaranteed to be completely secure.
      </p>
    ),
  },
  {
    title: "Data Retention",
    content: (
      <p>
        We retain personal and transaction information for as long as
        necessary to provide platform services, maintain business and
        transaction records, resolve disputes, prevent fraud, and comply
        with applicable legal requirements. Information may be deleted
        or anonymised when it is no longer required, subject to legal
        retention obligations.
      </p>
    ),
  },
  {
    title: "Your Privacy Rights",
    content: (
      <>
        <p>
          Subject to applicable laws, users may contact INtown to request:
        </p>
        <ul>
          <li>Access to relevant personal information.</li>
          <li>Correction of inaccurate or incomplete information.</li>
          <li>Deletion of personal information where legally permissible.</li>
          <li>Information about how their data is used or shared.</li>
          <li>Assistance with privacy-related concerns or complaints.</li>
        </ul>
        <p>
          Requests may require identity verification before action is taken.
          Certain information may need to be retained to meet legal,
          security, or transaction-related obligations.
        </p>
      </>
    ),
  },
  {
    title: "Children's Privacy",
    content: (
      <p>
        INtown is not intended to be used independently by children
        under the age permitted by applicable law. We do not knowingly
        collect personal information from children in violation of
        applicable legal requirements. If you believe that a child has
        provided personal information improperly, please contact us.
      </p>
    ),
  },
  {
    title: "Third-Party Services",
    content: (
      <p>
        INtown may use third-party services for payment processing,
        authentication, hosting, analytics, communication, and other
        platform functions. These providers may process information
        according to their own privacy policies and contractual
        obligations. Users should review the relevant third-party
        policies where applicable.
      </p>
    ),
  },
  {
    title: "Updates to This Privacy Policy",
    content: (
      <p>
        We may update this Privacy Policy to reflect changes in platform
        features, technology, business operations, payment integrations,
        or applicable laws. The latest version and effective date will
        be published on this page.
      </p>
    ),
  },
];

const Privacy = () => {
  return (
    <>
      <Header />

      <main className="privacy-page">
        <section className="privacy-hero">
          <div className="privacy-hero-glow" />

          <motion.div
            className="privacy-hero-content"
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="privacy-eyebrow">
              INTOWN PRIVACY & CUSTOMER INFORMATION
            </span>

            <h1>
              Privacy <span>Policy</span>
            </h1>

            <p>
              Your information matters. Learn how INtown collects,
              uses, protects, and manages information across its
              local commerce platform.
            </p>

            <a href="#privacy-details" className="privacy-hero-link">
              Read our policy <span>↗</span>
            </a>
          </motion.div>
        </section>

        <section className="privacy-intro">
          <motion.div
            className="privacy-intro-content"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
          >
            <span className="privacy-section-label">
              YOUR PRIVACY
            </span>

            <h2>
              Trust begins with
              <br />
              <span>transparency.</span>
            </h2>

            <p>
              This Privacy Policy explains how Yagnavihar Lifestyle
              Private Limited, operating under the brand INtown,
              collects, uses, shares, and protects information when
              you access our website, mobile application, and related
              platform services.
            </p>

            <span className="privacy-effective-date">
              Effective Date: 11 December 2026
            </span>
          </motion.div>
        </section>

        <section
          className="privacy-details-section"
          id="privacy-details"
        >
          <div className="privacy-section-heading">
            <span className="privacy-section-label">
              PRIVACY DETAILS
            </span>

            <h2>How We Handle Your Information</h2>

            <p>
              Our privacy practices are designed to support secure
              accounts, local commerce, transactions, and customer
              assistance.
            </p>
          </div>

          <div className="privacy-grid">
            {privacySections.map((section, index) => (
              <motion.article
                className="privacy-card"
                key={section.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.6,
                  delay: (index % 2) * 0.1,
                }}
              >
                <div className="privacy-card-line" />

                <div className="privacy-card-content">
                  <h3>{section.title}</h3>
                  <div className="privacy-card-text">
                    {section.content}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="privacy-contact-section" id="contact-us">
          <motion.div
            className="privacy-contact-content"
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
          >
            <span className="privacy-section-label">
              CONTACT INFORMATION
            </span>

            <h2>
              Contact <span>INtown</span>
            </h2>

            <p>
              For questions about our Privacy Policy, personal
              information, platform services, or customer support,
              please contact our company using the official details below.
            </p>

            <div className="privacy-contact-grid">
              <div className="privacy-contact-item">
                <span>COMPANY</span>
                <h3>Yagnavihar Lifestyle Private Limited</h3>
              </div>

              <div className="privacy-contact-item">
                <span>BRAND</span>
                <h3>INtown</h3>
              </div>

              <div className="privacy-contact-item">
                <span>WEBSITE</span>
                <a
                  href="https://www.intownlocal.com"
                  target="_blank"
                  rel="noreferrer"
                >
                  www.intownlocal.com
                </a>
              </div>

              <div className="privacy-contact-item">
                <span>OFFICIAL EMAIL</span>
                <a href="mailto:vinod_reddy@intownlocal.com">
                  vinod_reddy@intownlocal.com
                </a>
              </div>
            </div>
          </motion.div>
        </section>

        <section
          className="privacy-grievance-section"
          id="grievance-redressal"
        >
          <motion.div
            className="privacy-grievance-card"
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
          >
            <span className="privacy-section-label">
              CUSTOMER SUPPORT
            </span>

            <h2>Grievance Redressal</h2>

            <p>
              Customers and merchants may contact INtown to report
              complaints relating to privacy, accounts, merchant offers,
              payments, failed transactions, refunds, order fulfilment,
              or other platform-related concerns.
            </p>

            <div className="privacy-grievance-steps">
              <div>
                <h3>Submit Your Complaint</h3>
                <p>
                  Send an email describing your concern. Include your
                  registered mobile number and relevant order, booking,
                  or transaction reference, where applicable.
                </p>
              </div>

              <div>
                <h3>Review and Verification</h3>
                <p>
                  INtown will review the complaint and may request
                  additional information or coordinate with the
                  relevant merchant or payment provider.
                </p>
              </div>

              <div>
                <h3>Response and Resolution</h3>
                <p>
                  The complaint will be handled through the applicable
                  support and grievance process, subject to relevant
                  legal and regulatory requirements.
                </p>
              </div>
            </div>

            <div className="privacy-grievance-contact">
              <span>GRIEVANCE CONTACT EMAIL</span>

              <a href="mailto:vinod_reddy@intownlocal.com">
                vinod_reddy@intownlocal.com
              </a>

              <p>
                Please use the subject line "Customer Grievance – INtown"
                when submitting a grievance.
              </p>
            </div>
          </motion.div>
        </section>

        <section className="privacy-final-note">
          <p>
            Yagnavihar Lifestyle Private Limited operates INtown and
            is committed to handling personal information responsibly
            in accordance with applicable laws and this Privacy Policy.
          </p>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default Privacy;
