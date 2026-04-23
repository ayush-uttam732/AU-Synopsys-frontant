import React from "react";

export default function Documentation() {
  return (
    <div className="px-6 md:px-16 lg:px-24 py-12 max-w-6xl mx-auto text-gray-800 dark:text-gray-100 mt-15">
      <h1 className="text-4xl font-bold mb-6 text-gray-900 dark:text-white">📘 AU Synopsys AI Documentation</h1>

      {/* Introduction */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-3 text-purple-600 dark:text-purple-400">🚀 Introduction</h2>
        <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
          AU Synopsys AI is a smart platform that helps students generate complete
          project synopsis in seconds. It creates structured documents with
          proper formatting, diagrams, and viva questions.
        </p>
      </section>

      {/* Features */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-3 text-purple-600 dark:text-purple-400">✨ Features</h2>
        <ul className="list-disc ml-6 space-y-2 text-gray-600 dark:text-gray-300">
          <li>Generate 40–50 page synopsis instantly</li>
          <li>AI-powered structured content</li>
          <li>Supports multiple tech stacks</li>
          <li>Download as PDF</li>
          <li>Includes viva questions</li>
        </ul>
      </section>

      {/* How it works */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-3 text-purple-600 dark:text-purple-400">⚙️ How It Works</h2>
        <ol className="list-decimal ml-6 space-y-2 text-gray-600 dark:text-gray-300">
          <li>Login or Sign up</li>
          <li>Enter project title & description</li>
          <li>Select tech stack</li>
          <li>Click on Generate</li>
          <li>Download your synopsis</li>
        </ol>
      </section>

      {/* Tech Stack */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-3 text-purple-600 dark:text-purple-400">🛠 Tech Stack</h2>
        <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
          Built using React, Tailwind CSS, Node.js, and AI APIs for content
          generation.
        </p>
      </section>

      {/* FAQ */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-3 text-purple-600 dark:text-purple-400">❓ FAQs</h2>
        <div className="space-y-4">
          <div className="p-4 rounded-lg bg-gray-100 dark:bg-gray-800">
            <h3 className="font-medium text-gray-900 dark:text-white">Is it free?</h3>
            <p className="text-gray-600 dark:text-gray-300">Yes, limited free credits are available.</p>
          </div>
          <div className="p-4 rounded-lg bg-gray-100 dark:bg-gray-800">
            <h3 className="font-medium text-gray-900 dark:text-white">Can I edit the generated content?</h3>
            <p className="text-gray-600 dark:text-gray-300">Yes, you can customize it after generation.</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="text-center mt-12">
        <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">🔥 Start Now</h2>
        <a
          href="/generate"
          className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-md shadow-md"
        >
          Generate Your Synopsis
        </a>
      </section>
    </div>
  );
}
