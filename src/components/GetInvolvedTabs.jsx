"use client";
import { useState } from "react";
import DonateButton from "@/components/DonateButton";
import InquiryForm from "@/components/InquiryForm";
import { Icon } from "@/components/ui";

const TABS = [
  { id: "volunteer", label: "Volunteer" },
  { id: "donate", label: "Donate" },
  { id: "partner", label: "Partner With Us" },
];

const VOLUNTEER_FIELDS = [
  { name: "name", label: "Your Name", type: "text", required: true },
  { name: "email", label: "Your Email", type: "email", required: true },
  {
    name: "area",
    label: "Select Area of Interest",
    type: "select",
    required: true,
    options: [
      { value: "Youth Mentorship", label: "Youth Mentorship" },
      { value: "Event Support", label: "Event Support" },
      { value: "Skills Training", label: "Skills Training" },
    ],
  },
  { name: "message", label: "Tell us about yourself and why you'd like to volunteer", type: "textarea", required: true },
];

const PARTNER_FIELDS = [
  { name: "organization", label: "Organization Name", type: "text", required: true },
  { name: "name", label: "Contact Person", type: "text", required: true },
  { name: "email", label: "Email Address", type: "email", required: true },
  {
    name: "partnershipType",
    label: "Select Partnership Type",
    type: "select",
    required: true,
    options: [
      { value: "Corporate Partnership", label: "Corporate Partnership" },
      { value: "NGO Collaboration", label: "NGO Collaboration" },
      { value: "Institutional Support", label: "Institutional Support" },
    ],
  },
  { name: "message", label: "Brief description of proposed partnership", type: "textarea", required: true },
];

const card = "bg-white p-8 rounded-lg shadow-lg";
const cardTitle = "text-2xl font-bold font-montserrat mb-4 text-brand-gold";

function FeatureList({ items }) {
  return (
    <ul className="space-y-4">
      {items.map((item) => (
        <li key={item.title} className="flex items-start">
          <Icon name={item.icon} className="text-brand-gold text-xl mt-1 mr-3 w-6 text-center" />
          <div>
            <h4 className="font-montserrat font-bold mb-1">{item.title}</h4>
            <p className="text-gray-600 font-raleway">{item.desc}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

function Panel({ id, active, children }) {
  const shown = id === active;
  return (
    <div
      role="tabpanel"
      id={`panel-${id}`}
      aria-labelledby={`tab-${id}`}
      aria-hidden={!shown}
      inert={shown ? undefined : ""}
      className={`col-start-1 row-start-1 transition-opacity duration-300 ${
        shown ? "opacity-100" : "opacity-0 invisible"
      }`}
    >
      {children}
    </div>
  );
}

export default function GetInvolvedTabs() {
  const [active, setActive] = useState("volunteer");

  return (
    <>
      <div className="flex justify-center mb-8">
        <div className="inline-flex rounded-md shadow-sm" role="tablist">
          {TABS.map((tab, i) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              id={`tab-${tab.id}`}
              aria-selected={active === tab.id}
              aria-controls={`panel-${tab.id}`}
              onClick={() => setActive(tab.id)}
              className={`px-4 sm:px-6 py-2 text-sm font-medium ${i === 0 ? "rounded-l-lg" : ""} ${
                i === TABS.length - 1 ? "rounded-r-lg" : ""
              } ${
                active === tab.id
                  ? "bg-brand-gold text-white"
                  : "bg-white text-gray-700 hover:bg-gray-50"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* All panels share one grid cell, so the area is always as tall as the
          tallest panel and every card keeps the same height across tabs. */}
      <div className="grid">
        <Panel id="volunteer" active={active}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 h-full">
            <div className={card}>
              <h3 className={cardTitle}>Volunteer Opportunities</h3>
              <p className="text-gray-600 font-raleway mb-6">
                Join our dedicated team of volunteers and make a lasting impact in
                the Moyale community. We offer various opportunities for both
                short-term and long-term engagement.
              </p>
              <FeatureList
                items={[
                  { icon: "fa-circle-check", title: "Youth Mentorship", desc: "Guide and support young people in their personal and professional development" },
                  { icon: "fa-circle-check", title: "Event Support", desc: "Help organize and run our community events and workshops" },
                  { icon: "fa-circle-check", title: "Skills Training", desc: "Share your expertise through our vocational training programs" },
                ]}
              />
            </div>
            <div className={card}>
              <h3 className={cardTitle}>Apply to Volunteer</h3>
              <InquiryForm formType="volunteer" fields={VOLUNTEER_FIELDS} submitLabel="Submit Application" />
            </div>
          </div>
        </Panel>

        <Panel id="donate" active={active}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 h-full">
            <div className={card}>
              <h3 className={cardTitle}>Support Our Cause</h3>
              <p className="text-gray-600 font-raleway mb-6">
                Your donation helps us continue our vital work in the Moyale
                community. Every contribution, no matter the size, makes a
                difference.
              </p>
              <FeatureList
                items={[
                  { icon: "fa-hand-holding-heart", title: "Youth Programs", desc: "Fund educational and vocational training initiatives" },
                  { icon: "fa-hand-holding-medical", title: "Healthcare Support", desc: "Support our community health programs and medical camps" },
                  { icon: "fa-seedling", title: "Environmental Projects", desc: "Contribute to our conservation and sustainability initiatives" },
                ]}
              />
              <DonateButton className="w-full bg-brand-gold text-white py-3 rounded-lg font-raleway hover:bg-brand-gold-dark mt-6">
                Donate Now
              </DonateButton>
            </div>
            <div className={card}>
              <h3 className={cardTitle}>Our Impact</h3>
              <div className="space-y-6">
                {[
                  ["500+", "Youth Trained"],
                  ["20+", "Community Projects"],
                  ["5,000+", "Lives Impacted"],
                ].map(([value, label]) => (
                  <div key={label} className="text-center">
                    <div className="text-4xl font-bold text-brand-purple mb-2">{value}</div>
                    <p className="font-raleway">{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Panel>

        <Panel id="partner" active={active}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 h-full">
            <div className={card}>
              <h3 className={cardTitle}>Partnership Opportunities</h3>
              <p className="text-gray-600 font-raleway mb-6">
                Join forces with Northern Youth Initiative to create lasting
                positive change in Moyale. We welcome partnerships with
                organizations that share our vision.
              </p>
              <FeatureList
                items={[
                  { icon: "fa-handshake", title: "Corporate Partnerships", desc: "Engage in meaningful CSR initiatives" },
                  { icon: "fa-users", title: "NGO Collaboration", desc: "Partner on joint programs and initiatives" },
                  { icon: "fa-building", title: "Institutional Support", desc: "Provide resources and technical expertise" },
                ]}
              />
            </div>
            <div className={card}>
              <h3 className={cardTitle}>Partner With Us</h3>
              <InquiryForm formType="partner" fields={PARTNER_FIELDS} submitLabel="Submit Proposal" />
            </div>
          </div>
        </Panel>
      </div>
    </>
  );
}
