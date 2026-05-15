import React from "react";

export default function EqualEdgePage() {
  return (
    <div style={{ margin: 0, fontFamily: "Arial, Helvetica, sans-serif", color: "#333" }}>
      {/* Hero */}
      <section
        style={{
          background: "linear-gradient(90deg, #e6f4f1, #ffffff, #fff1e8)",
          textAlign: "center",
          padding: "80px 20px",
        }}
      >
        <h1 style={{ color: "#1f6f6b", fontSize: "48px", marginBottom: "20px" }}>
          Equal Edge Global Association
        </h1>
        <p style={{ fontSize: "18px", lineHeight: 1.6, maxWidth: 900, margin: "0 auto" }}>
          Safeguarding and advancing the rights of persons with disabilities through
          awareness, inclusion, accessible infrastructure, capacity building, and skilling.
        </p>
        <div style={{ marginTop: 20 }}>
          <a
            href="#"
            style={{
              display: "inline-block",
              padding: "14px 28px",
              margin: "10px",
              textDecoration: "none",
              borderRadius: 6,
              fontWeight: "bold",
              background: "#1f6f6b",
              color: "white",
            }}
          >
            Get Involved
          </a>
          <a
            href="#"
            style={{
              display: "inline-block",
              padding: "14px 28px",
              margin: "10px",
              textDecoration: "none",
              borderRadius: 6,
              fontWeight: "bold",
              border: "2px solid #e07a3f",
              color: "#e07a3f",
            }}
          >
            Partner With Us
          </a>
        </div>
      </section>

      {/* Overview */}
      <section style={{ padding: "70px 20px", maxWidth: 1100, margin: "auto", textAlign: "center" }}>
        <h2 style={{ color: "#1f6f6b", fontSize: "32px", marginBottom: "20px" }}>Who We Are</h2>
        <p style={{ fontSize: "18px", lineHeight: 1.6 }}>
          Equal Edge Global Association is a non-profit organization dedicated to ensuring
          dignity, accessibility, and equitable participation for persons with physical
          and psychosocial disabilities. Grounded in the Rights of Persons with Disabilities
          (RPwD) Act, we advocate for inclusive policies and systemic change across
          institutions, communities, and workplaces.
        </p>
      </section>

      {/* Focus Areas */}
      <section style={{ background: "#e6f4f1", padding: "70px 20px" }}>
        <h2 style={{ color: "#1f6f6b", fontSize: "32px", textAlign: "center", marginBottom: "40px" }}>
          Our Focus Areas
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: 25,
            maxWidth: 1100,
            margin: "auto",
          }}
        >
          {[
            {
              title: "Accessibility",
              text: "Promoting accessible infrastructure and environments where inclusion is the norm.",
              color: "#1f6f6b",
            },
            {
              title: "Awareness & Advocacy",
              text: "Driving awareness and advocating for effective implementation of disability-inclusive policies.",
              color: "#e07a3f",
            },
            {
              title: "Capacity Building & Skilling",
              text: "Empowering individuals with skills and opportunities for equitable participation.",
              color: "#1f6f6b",
            },
            {
              title: "Inclusive Infrastructure",
              text: "Working with institutions and workplaces to create disability-friendly environments.",
              color: "#e07a3f",
            },
            {
              title: "Community Partnerships",
              text: "Collaborating with communities, NGOs, and corporations for systemic inclusion.",
              color: "#1f6f6b",
            },
          ].map((item, idx) => (
            <div
              key={idx}
              style={{
                background: "white",
                padding: 25,
                borderRadius: 10,
                boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
                borderTop: `6px solid ${item.color}`,
              }}
            >
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section style={{ background: "#fff1e8", textAlign: "center", padding: "80px 20px" }}>
        <h2 style={{ color: "#e07a3f", fontSize: "32px", marginBottom: "20px" }}>
          Join the Movement for Inclusion
        </h2>
        <p style={{ fontSize: "18px", lineHeight: 1.6, maxWidth: 900, margin: "0 auto" }}>
          Together, we can build a society where accessibility, dignity, and independence
          for persons with disabilities are non-negotiable.
        </p>
        <a
          href="#"
          style={{
            display: "inline-block",
            padding: "14px 28px",
            marginTop: 20,
            textDecoration: "none",
            borderRadius: 6,
            fontWeight: "bold",
            background: "#e07a3f",
            color: "white",
          }}
        >
          Contact Us
        </a>
      </section>

      {/* Footer */}
      <footer style={{ background: "#1f6f6b", color: "white", textAlign: "center", padding: "30px 20px" }}>
        <p>© {new Date().getFullYear()} Equal Edge Global Association. All rights reserved.</p>
        <p>
        Follow us on Instagram: @equaledge_global | 
        <a href="https://www.linkedin.com/company/equaledge-global-association" target="_blank" style={{ color: "white", textDecoration: "underline" }}>
          Linkedin
        </a>
      </p>
      </footer>
    </div>
  );
}