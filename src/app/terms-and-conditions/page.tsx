import React from 'react';

const TermsAndConditions: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold mb-8 mt-8 text-center">Terms and Conditions</h1>
        
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Introduction</h2>
          <p>
            These Terms and Conditions ("Terms") govern your use of the CNBC Finance Office Ltd website ("Website"
            ) and your participation in any promotions ("Promotions"
            ) offered by CNBC Finance Office Ltd ("Company", "we", "us"
            , or "our"
            ). By accessing the Website or participating in any Promotion, you agree to be bound by these Terms. If you do not agree with these Terms, you should not use the Website or participate in the Promotions.
          </p>
        </section>
        
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Eligibility</h2>
          <p>To participate in the Promotions, you must:</p>
          <ul className="list-disc list-inside ml-4">
            <li>Be at least 18 years of age.</li>
            <li>Be a legal resident of the United States.</li>
            <li>Not be an employee of the Company or an immediate family member of an employee.</li>
          </ul>
        </section>
        
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Promotion Rules</h2>
          <ol className="list-decimal list-inside ml-4">
            <li>
              <strong>Entry</strong>: Participation in Promotions may require a qualifying purchase or specific action as detailed in the Promotion description.
            </li>
            <li>
              <strong>Limitations</strong>: Each participant is allowed only one entry per Promotion unless otherwise stated. Multiple entries may lead to disqualification.
            </li>
            <li>
              <strong>Prizes</strong>: Prizes are as described in the Promotion details and are non-transferable and non-exchangeable for cash.
            </li>
            <li>
              <strong>Selection</strong>: Winners are selected based on the criteria outlined in the Promotion details. The Company&apos;s decision is final and binding.
            </li>
          </ol>
        </section>
        
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Disclaimers</h2>
          <ol className="list-decimal list-inside ml-4">
            <li>
              <strong>Technical Issues</strong>: The Company is not responsible for any technical malfunctions or issues that may affect participation in the Promotions.
            </li>
            <li>
              <strong>Errors</strong>: The Company is not liable for any errors in Promotion details or for lost or misdirected entries.
            </li>
            <li>
              <strong>Modification</strong>: The Company reserves the right to modify, suspend, or cancel any Promotion at any time without prior notice.
            </li>
          </ol>
        </section>
        
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Privacy</h2>
          <p>
            Your participation in Promotions may involve the collection of personal information. Please refer to our Privacy Policy for details on how we handle your data.
          </p>
        </section>
        
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Governing Law</h2>
          <p>
            These Terms are governed by the laws of the State of Delaware. Any disputes will be resolved through binding arbitration in Delaware.
          </p>
        </section>
        
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Contact</h2>
          <p>
            For questions regarding these Terms, please contact us at <a href="mailto:cnbcfinanceofficeltd@gmail.com" className="text-blue-400 hover:underline">cnbcfinanceofficeltd@gmail.com</a>.
          </p>
        </section>
      </div>
    </div>
  );
};

export default TermsAndConditions;
