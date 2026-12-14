
import React from 'react';
import './Payments.css';

const steps = [
  {
    title: 'Select Product or Service',
    description:
      'Customer selects a product or service from a participating merchant.',
  },
  {
    title: 'View Bill Amount & Merchant Offer',
    description:
      'The applicable bill amount and merchant offer are displayed.',
  },
  {
    title: 'Proceed to Checkout',
    description:
      'Customer proceeds to checkout.',
  },
  {
    title: 'Select Payment Method',
    description:
      'Customer selects an available payment method.',
  },
  {
    title: 'Pay through Paytm Payment Gateway',
    description:
      'Payment is processed through the integrated Paytm Payment Gateway.',
  },
  {
    title: 'Payment Confirmation',
    description:
      'Payment confirmation is generated for the customer.',
  },
  {
    title: 'Merchant Receives Order / Booking Information',
    description:
      'The merchant receives the relevant order or booking information.',
  },
  {
    title: 'Merchant Fulfilment',
    description:
      'The merchant fulfils the order or service.',
  },
  {
    title: 'Settlement & Offer Accounting',
    description:
      'Merchant settlement and applicable offer accounting are completed according to the approved arrangement.',
  },
];

const PaymentFlow = () => {
  return (
    <main className="payment-flow">

      <section className="payment-flow-header">
        <h1>
          How <span>Payments</span> Work
        </h1>
        <p>
          Here's how a customer payment is processed on INtown platform.
        </p>
        <div className="payment-heading-line"></div>
      </section>

      <section className="payment-timeline">

        {steps.map((step, index) => (
          <div className="payment-timeline-item" key={index}>

            <div className="payment-number">
              {index + 1}
            </div>

            <div className="payment-step-card">
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>

          </div>
        ))}

      </section>

      <section className="payment-developer-note">

        <div className="payment-note-heading">
          Developer Note
        </div>

        <p>
          Confirm whether the customer payment is collected by INtown,
          routed through an approved marketplace/split-settlement
          arrangement, or handled through another Paytm-approved flow.
        </p>

        <p>
          The website must accurately describe the implemented and
          approved process. Do not imply that a specific settlement
          method is live until it has been confirmed.
        </p>

      </section>

    </main>
  );
};

export default PaymentFlow;
