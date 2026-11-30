import React from "react";
import Layout from "@theme/Layout";
import Link from "@docusaurus/Link";
import styles from "./index.module.css";

const categories = [
  {
    title: "User Guide",
    to: "/user-guide",
    description: "Create your account, pay with QR codes, send money, pay bills, and fix common problems.",
    topics: [
      ["Get started", "/user-guide/get-started"],
      ["Home screen", "/user-guide/home-screen"],
      ["Payment methods", "/user-guide/payment-methods"],
      ["Add money", "/user-guide/add-money"],
      ["Pay with QR code", "/user-guide/pay-with-qr-code"],
      ["Send money", "/user-guide/send-money"],
      ["Pay bills", "/user-guide/pay-bills"],
      ["Request money", "/user-guide/request-money"],
      ["Manage payment methods", "/user-guide/manage-payment-methods"],
      ["Withdraw money", "/user-guide/withdraw-money"],
      ["Activity", "/user-guide/activity"],
      ["Payees", "/user-guide/payees"],
      ["Settings", "/user-guide/settings"],
      ["Troubleshooting", "/user-guide/troubleshooting"],
      ["Get help", "/user-guide/get-help"],
    ],
  },
  {
    title: "API Guide",
    to: "/api-guide",
    description: "Authenticate, create payments, manage QR codes and bills, handle webhooks, and test in the sandbox.",
    topics: [
      ["Overview", "/api-guide/overview"],
      ["Get started", "/api-guide/get-started"],
      ["Core concepts", "/api-guide/core-concepts"],
      ["Authentication", "/api-guide/authentication"],
      ["API reference", "/api-guide/api-reference"],
      ["Webhooks", "/api-guide/webhooks"],
      ["Build and test", "/api-guide/build-and-test"],
      ["Security", "/api-guide/security"],
      ["Changes and versions", "/api-guide/changes-and-versions"],
      ["Support", "/api-guide/support"],
    ],
  },
];

export default function Home() {
  return (
    <Layout
      title="Quillfern Pay documentation"
      description="User guide and API guide for Quillfern Pay: pay, send money, pay bills, and integrate payments."
    >
      <main className={styles.hero}>
        <h1>Quillfern Pay documentation</h1>
        <p>Choose a guide to get started.</p>
        <div className={styles.cards}>
          {categories.map((c) => (
            <section key={c.to} className={styles.card}>
              <h2><Link to={c.to}>{c.title}</Link></h2>
              <p>{c.description}</p>
              <ul>
                {c.topics.map(([label, path]) => (
                  <li key={path}><Link to={path}>{label}</Link></li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </main>
    </Layout>
  );
}
