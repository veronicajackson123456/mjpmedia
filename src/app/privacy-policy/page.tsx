"use client";

import React from "react";
import { motion } from "framer-motion";

const PrivacyPolicy = () => {
  return (
    <section className="min-h-screen py-24 px-6 bg-gradient-to-b from-black to-gray-900 text-white">
      <div className="max-w-5xl mx-auto space-y-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white">
            Privacy Policy
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Your privacy matters. Here’s how we protect your personal information while providing elite sponsorship services.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="space-y-8 text-gray-300 text-sm md:text-base leading-relaxed"
        >
          <div>
            <h2 className="text-xl font-semibold text-white mb-2">1. Information We Collect</h2>
            <p>
              We collect personal information you provide when you fill out forms, subscribe to updates, or request services. This may include your name, email, company name, and contact details.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white mb-2">2. How We Use Your Data</h2>
            <p>
              We use your data to respond to inquiries, deliver sponsorship proposals, send promotional content, and improve user experience across our site.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white mb-2">3. Sharing & Disclosure</h2>
            <p>
              CNBC Finance Office Ltd does not sell your data. We may share information with trusted partners who help us operate our website or fulfill business services, under confidentiality agreements.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white mb-2">4. Data Security</h2>
            <p>
              Your data is stored securely. We implement modern security practices to prevent unauthorized access, disclosure, or misuse.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white mb-2">5. Cookies & Tracking</h2>
            <p>
              We may use cookies or analytics tools to understand user behavior and improve site functionality. You can disable cookies in your browser settings.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white mb-2">6. Your Rights</h2>
            <p>
              You can request access, update, or deletion of your data at any time by contacting us at <a href="mailto:cnbcfinanceofficeltd@gmail.com" className="text-amber-400 underline">cnbcfinanceofficeltd@gmail.com</a>.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white mb-2">7. Policy Updates</h2>
            <p>
              We may update this policy from time to time. Any changes will be posted on this page with a revised effective date.
            </p>
          </div>

          <div className="text-center text-gray-400 text-xs pt-4 border-t border-gray-700">
            Last updated: May 19, 2025
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PrivacyPolicy;
