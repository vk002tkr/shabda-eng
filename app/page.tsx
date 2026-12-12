
"use client";

import { useEffect, useState, type FormEvent } from "react";

const products = [
  { name: "Bolts", slug: "bolts", image: "/images/bolts.jpg" },
  { name: "Sockets and Set Screws", slug: "sockets-set-screws", image: "/images/sockets-set-screws.jpg" },
  { name: "Nuts", slug: "nuts", image: "/images/nuts.jpg" },
  { name: "Screws", slug: "screws", image: "/images/screws.jpg" },
  { name: "Threaded Rods & Studbolts", slug: "studs", image: "/images/threaded-rods-studbolts.jpg" },
  { name: "Cast-in Fixings", slug: "cast-in-fixings", image: "/images/cast-in-fixings.jpg" },
  { name: "Washers & Rings", slug: "washers", image: "/images/washers-rings.jpg" },
  { name: "Anchoring Products", slug: "anchoring-products", image: "/images/anchoring-products.jpg" },
  { name: "Pins and Keys", slug: "pins-keys", image: "/images/pins-keys.jpg" },
  { name: "Riveting", slug: "riveting", image: "/images/riveting.jpg" },
  { name: "Thread Repair and Inserts", slug: "thread-repair-inserts", image: "/images/thread-repair-inserts.jpg" },
  { name: "Hook and Eye Products", slug: "hook-eye-products", image: "/images/hook-eye-products.jpg" },
  { name: "Engineering Parts and Machine", slug: "engineering-parts-machine", image: "/images/engineering-parts-machine.jpg" },
  { name: "Custom Fasteners", slug: "custom", image: "/images/product-custom-fasteners.jpg" },
];

const industries = [
  "Automotive & Transportation",
  "Construction & Infrastructure",
  "Heavy Engineering",
  "Industrial Manufacturing",
  "Machinery & Equipment",
  "Fabrication",
];

const solutions = [
  {
    title: "Industrial Fasteners",
    desc: "Fastening products for industrial, commercial, construction and engineering applications.",
    points: ["Wide product range", "Business requirements", "Standard and custom enquiries"],
  },
  {
    title: "Mechanical Components",
    desc: "Components for machinery, equipment, fabrication and mechanical assemblies.",
    points: ["Engineering applications", "Component requirements", "Specification-led enquiries"],
  },
  {
    title: "High Tensile Fasteners",
    desc: "Discuss high-strength fastening requirements with our team.",
    points: ["Industrial applications", "Product specifications", "Requirement assessment"],
  },
  {
    title: "Stainless Steel Fasteners",
    desc: "Fastening products for applications where material selection matters.",
    points: ["Material requirements", "Different applications", "Product enquiries"],
  },
  {
    title: "Bulk Fastener Supply",
    desc: "Discuss your bulk product requirements, quantities and delivery expectations.",
    points: ["Bulk requirements", "Product availability", "Commercial discussions"],
  },
  {
    title: "Custom Fasteners",
    desc: "Share drawings, dimensions or specifications for a requirement-specific discussion.",
    points: ["Drawing-based enquiries", "Custom dimensions", "Technical discussions"],
  },
];

const faqs = [
  {
    q: "What types of industrial fasteners do you offer?",
    a: "Our product range includes bolts, nuts, screws, washers, studs, threaded rods and custom fasteners.",
  },
  {
    q: "Can I enquire about a specific fastener requirement?",
    a: "Yes. Share your product details, specifications and quantity through our enquiry form or WhatsApp.",
  },
  {
    q: "Do you accept bulk requirements?",
    a: "You can contact our team with your bulk requirement. We can discuss product availability, specifications and commercial details.",
  },
  {
    q: "Can I request custom fasteners?",
    a: "You can share your drawing, dimensions or product specifications with our team for requirement assessment.",
  },
  {
    q: "How can I request a quotation?",
    a: "Use the enquiry form on this website or contact us directly by phone, email or WhatsApp.",
  },
];

const phone = "919654165174";

type EnquiryForm = {
  name: string;
  company: string;
  phone: string;
  email: string;
  requirement: string;
};

const emptyForm: EnquiryForm = {
  name: "",
  company: "",
  phone: "",
  email: "",
  requirement: "",
};

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [faqOpen, setFaqOpen] = useState<number | null>(0);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState<EnquiryForm>(emptyForm);
  const [slide, setSlide] = useState(0);

  const heroSlides = [
    {
      image: "/images/shabda-hero-01.jpg",
      eyebrow: "INDUSTRIAL FASTENERS & COMPONENTS",
      title: "Strength in every connection.",
      desc: "Explore industrial fastening products and machined components for engineering, manufacturing and business requirements.",
    },
    {
      image: "/images/shabda-hero-02.jpg",
      eyebrow: "PRECISION. PERFORMANCE. RELIABILITY.",
      title: "Solutions built around your requirements.",
      desc: "From standard fasteners to specification-led enquiries, connect with Shabda Engineering.",
    },
    {
      image: "/images/shabda-hero-03.jpg",
      eyebrow: "YOUR INDUSTRIAL SUPPLY PARTNER",
      title: "The right components for your business.",
      desc: "Discuss your product requirements, quantities and specifications with our team.",
    },
  ];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSlide((current) => (current + 1) % heroSlides.length);
    }, 6000);

    return () => window.clearInterval(timer);
  }, [heroSlides.length]);

  const updateForm = (key: keyof EnquiryForm, value: string) => {
    setForm((previous) => ({ ...previous, [key]: value }));
  };

  const submitEnquiry = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const message = `New Enquiry - Shabda Engineering

Name: ${form.name}
Company: ${form.company}
Phone: ${form.phone}
Email: ${form.email}

Requirement:
${form.requirement}`;

    window.open(
      `https://wa.me/${phone}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const submitSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const query = search.trim().toLowerCase();

    if (!query) {
      window.location.href = "/products";
      return;
    }

    const match = products.find(
      (product) =>
        product.name.toLowerCase().includes(query) ||
        product.slug.toLowerCase().includes(query)
    );

    window.location.href = match
      ? `/products?category=${match.slug}`
      : "/products";
  };

  return (
    <main className="shabda-site">
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Manrope:wght@400;500;600;700;800&display=swap');

        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body { margin: 0; }

        .shabda-site {
          color: #182c3e;
          background: #fff;
          font-family: 'DM Sans', sans-serif;
          overflow: hidden;
        }

        .shabda-site a { text-decoration: none; }
        .shabda-wrap { width: min(1320px, calc(100% - 64px)); margin: auto; }

        .shabda-top { background: #fff; border-bottom: 1px solid #e9edf1; }

        .shabda-top-inner {
          min-height: 92px;
          display: grid;
          grid-template-columns: 230px minmax(220px, 1fr) auto auto;
          align-items: center;
          gap: 35px;
        }

        .shabda-logo img {
          display: block;
          width: 205px;
          max-height: 65px;
          object-fit: contain;
          filter: brightness(0) saturate(100%) invert(25%) sepia(46%) saturate(1191%) hue-rotate(173deg) brightness(91%);
        }

        .shabda-search { display: flex; max-width: 520px; width: 100%; height: 52px; }

        .shabda-search input {
          min-width: 0;
          flex: 1;
          padding: 0 17px;
          border: 1px solid #d8dee4;
          background: #f8f9fa;
          outline: none;
          font: 14px 'DM Sans', sans-serif;
        }

        .shabda-search input:focus { border-color: #0797ef; }

        .shabda-search button {
          width: 58px;
          border: 0;
          background: #078ff0;
          color: #fff;
          font-size: 22px;
          cursor: pointer;
        }

        .shabda-top-contact {
          display: flex;
          align-items: center;
          gap: 12px;
          min-width: max-content;
        }

        .shabda-top-contact .symbol { font-size: 27px; color: #263b4c; }
        .shabda-top-contact strong { display: block; font-size: 13px; color: #172c3e; }
        .shabda-top-contact span { display: block; margin-top: 4px; font-size: 12px; color: #71808c; }
        .shabda-top-contact a { color: inherit; }

        .shabda-nav { position: relative; z-index: 20; background: #078ff0; color: #fff; }

        .shabda-nav-inner {
          display: flex;
          align-items: stretch;
          justify-content: space-between;
          min-height: 60px;
        }

        .shabda-nav-links { display: flex; align-items: center; }

        .shabda-nav-links a {
          display: inline-flex;
          align-items: center;
          min-height: 60px;
          padding: 0 22px;
          color: #fff;
          font-size: 12px;
          font-weight: 700;
          transition: background .2s;
        }

        .shabda-nav-links a:hover { background: #087acb; }

        .shabda-nav-actions { display: flex; align-items: center; gap: 28px; }

        .shabda-nav-actions a { color: #fff; font-size: 13px; font-weight: 600; }
        .shabda-nav-actions a span { margin-right: 7px; font-size: 18px; }

        .shabda-menu-button {
          display: none;
          background: none;
          color: white;
          border: 0;
          font-size: 27px;
          cursor: pointer;
        }

        .shabda-mobile-menu { display: none; }

        /* HERO */
        .shabda-hero { padding: 26px 0 35px; background: #f5f6f7; }

        .shabda-hero-grid {
          display: grid;
          grid-template-columns: 1.65fr 1fr;
          gap: 15px;
          min-height: 510px;
        }

        .shabda-hero-main {
          position: relative;
          min-height: 510px;
          background: #fff;
          overflow: hidden;
          display: flex;
          align-items: center;
        }

        .shabda-hero-main::after {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(90deg, rgba(255,255,255,.98) 0%, rgba(255,255,255,.94) 38%, rgba(255,255,255,.05) 100%);
          pointer-events: none;
        }

        .shabda-hero-main > img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
        }

        .shabda-hero-copy {
          position: relative;
          z-index: 2;
          width: 62%;
          padding: 45px 25px 45px 55px;
        }

        .shabda-eyebrow {
          color: #078ff0;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 2px;
          margin-bottom: 19px;
        }

        .shabda-hero-copy h1 {
          color: #111f2d;
          font: 800 clamp(36px, 4.2vw, 62px)/1.12 Manrope, sans-serif;
          letter-spacing: -2px;
          margin: 0 0 18px;
          max-width: 570px;
        }

        .shabda-hero-copy p {
          color: #3f4d58;
          max-width: 420px;
          font-size: 15px;
          line-height: 1.8;
          margin: 0 0 27px;
        }

        .shabda-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 18px;
          padding: 15px 22px;
          border: 1px solid #078ff0;
          background: #078ff0;
          color: #fff;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: .6px;
          transition: .2s;
        }

        .shabda-button:hover {
          background: #0875c4;
          border-color: #0875c4;
          transform: translateY(-2px);
        }

        .shabda-button-outline { background: transparent; color: #078ff0; }
        .shabda-button-outline:hover { color: #fff; }
        .shabda-hero-buttons { display: flex; flex-wrap: wrap; gap: 10px; }

        .shabda-hero-side {
          display: grid;
          grid-template-rows: 1fr 1fr;
          gap: 15px;
          min-width: 0;
          min-height: 510px;
        }

        /* FIXED RIGHT-SIDE HERO CARDS */
        .shabda-feature {
          position: relative;
          min-height: 245px;
          height: 100%;
          width: 100%;
          background: #fff;
          overflow: hidden;
          display: grid;
          grid-template-columns: 42% 58%;
          align-items: stretch;
        }

        .shabda-feature img {
          position: relative;
          display: block;
          grid-column: 2;
          grid-row: 1;
          width: 100%;
          height: 100%;
          min-width: 0;
          min-height: 245px;
          object-fit: cover;
          object-position: center;
          opacity: 1;
        }

        .shabda-feature-copy {
          position: relative;
          z-index: 2;
          grid-column: 1;
          grid-row: 1;
          width: 100%;
          min-width: 0;
          height: 100%;
          padding: 24px 14px 24px 25px;
          background: #fff;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: flex-start;
        }

        .shabda-feature h2 {
          font: 800 clamp(17px, 1.5vw, 22px)/1.25 Manrope, sans-serif;
          color: #14283a;
          margin: 0 0 12px;
          overflow-wrap: anywhere;
        }

        .shabda-feature p {
          color: #53616c;
          font-size: 12px;
          line-height: 1.65;
          margin: 0 0 15px;
        }

        .shabda-feature a {
          color: #078ff0;
          font-size: 10px;
          font-weight: 800;
          line-height: 1.5;
        }

        .shabda-slider-controls {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-top: 24px;
          color: #243c50;
          font-size: 11px;
          font-weight: 700;
        }

        .shabda-slider-controls button {
          width: 30px;
          height: 30px;
          border: 1px solid #cbd5dc;
          background: #fff;
          color: #078ff0;
          cursor: pointer;
        }

        /* INTRO */
        .shabda-intro { padding: 65px 0 58px; text-align: center; }

        .shabda-intro h2 {
          max-width: 1100px;
          margin: 0 auto 20px;
          color: #078ff0;
          font: 800 clamp(27px, 3vw, 40px)/1.2 Manrope, sans-serif;
        }

        .shabda-intro p {
          max-width: 1080px;
          margin: 0 auto 15px;
          color: #586773;
          font-size: 14px;
          line-height: 1.9;
        }

        .shabda-intro h3 {
          margin: 28px 0 10px;
          color: #192f42;
          font: 700 22px Manrope, sans-serif;
        }

        /* COMMON SECTIONS */
        .shabda-section { padding: 80px 0; }
        .shabda-section-heading { text-align: center; margin-bottom: 42px; }

        .shabda-section-heading .eyebrow {
          color: #078ff0;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 2px;
          margin-bottom: 12px;
        }

        .shabda-section-heading h2 {
          color: #078ff0;
          font: 800 clamp(28px, 3vw, 38px) Manrope, sans-serif;
          margin: 0 0 12px;
        }

        .shabda-section-heading p { color: #7a8791; font-size: 13px; margin: 0; }

        /* PRODUCT CATEGORIES */
        .shabda-category-grid {
          display: grid;
          grid-template-columns: repeat(6, minmax(0, 1fr));
          gap: 34px 22px;
          max-width: 1080px;
          margin: auto;
        }

        .shabda-category {
          text-align: center;
          color: #172c3e;
          font-size: 13px;
          font-weight: 700;
        }

        .shabda-category-image {
          width: 125px;
          height: 125px;
          border: 2px solid #263746;
          border-radius: 50%;
          padding: 13px;
          margin: 0 auto 13px;
          display: grid;
          place-items: center;
          background: #fff;
          box-shadow: 0 5px 14px #102b4010;
          transition: .25s;
        }

        .shabda-category:hover .shabda-category-image {
          border-color: #078ff0;
          transform: translateY(-5px);
          box-shadow: 0 10px 25px #078ff022;
        }

        .shabda-category-image img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          border-radius: 50%;
        }

        /* SOLUTIONS */
        .shabda-solutions { background: #f5f6f7; }

        .shabda-solution-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 17px;
        }

        .shabda-solution-card {
          background: #fff;
          padding: 27px 25px;
          border: 1px solid #edf0f2;
          transition: .2s;
        }

        .shabda-solution-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 30px #17364e10;
        }

        .shabda-solution-card .number { color: #078ff0; font-size: 12px; font-weight: 800; }

        .shabda-solution-card h3 {
          margin: 15px 0 10px;
          color: #172c3e;
          font: 700 19px Manrope, sans-serif;
        }

        .shabda-solution-card p,
        .shabda-solution-card li {
          color: #64727d;
          font-size: 12px;
          line-height: 1.7;
        }

        .shabda-solution-card ul { padding-left: 17px; margin-bottom: 0; }

        /* ABOUT */
        .shabda-about-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: stretch;
          max-width: 1120px;
          margin: auto;
          background: #f7f8f9;
        }

        .shabda-about-copy { padding: 45px; }

        .shabda-about-copy .eyebrow {
          color: #078ff0;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 1.5px;
          margin-bottom: 15px;
        }

        .shabda-about-copy h2 {
          color: #172c3e;
          font: 800 clamp(27px, 3vw, 37px)/1.2 Manrope, sans-serif;
          margin: 0 0 20px;
        }

        .shabda-about-copy p {
          color: #65737e;
          font-size: 13px;
          line-height: 1.9;
          margin: 0 0 14px;
        }

        .shabda-about-image { min-height: 420px; }

        .shabda-about-image img {
          display: block;
          width: 100%;
          height: 100%;
          min-height: 420px;
          object-fit: cover;
        }

        /* OFFERINGS */
        .shabda-offerings { background: #f5f6f7; }

        .shabda-offering-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }

        .shabda-offering-card {
          background: #fff;
          text-align: center;
          transition: .25s;
        }

        .shabda-offering-card:hover { transform: translateY(-5px); }

        .shabda-offering-card img {
          display: block;
          width: 100%;
          height: 240px;
          object-fit: cover;
          background: #edf1f3;
        }

        .shabda-offering-card h3 {
          color: #078ff0;
          font: 700 17px Manrope, sans-serif;
          padding: 16px;
          margin: 0;
        }

        /* INDUSTRIES */
        .shabda-industry-grid {
          display: grid;
          grid-template-columns: .9fr 1.1fr;
          align-items: center;
          gap: 65px;
        }

        .shabda-industry-copy h2 {
          color: #172c3e;
          font: 800 clamp(28px, 3vw, 38px)/1.2 Manrope, sans-serif;
          margin: 0 0 17px;
        }

        .shabda-industry-copy p {
          color: #687782;
          font-size: 13px;
          line-height: 1.9;
          margin: 0 0 24px;
        }

        .shabda-industry-list {
          display: grid;
          grid-template-columns: 1fr 1fr;
          border-top: 1px solid #e0e6ea;
        }

        .shabda-industry-list a {
          padding: 20px 10px;
          border-bottom: 1px solid #e0e6ea;
          color: #20374a;
          font-size: 12px;
          font-weight: 700;
        }

        .shabda-industry-list a span { color: #078ff0; margin-right: 9px; }
        .shabda-industry-list a:hover { color: #078ff0; }

        /* WHY SHABDA */
        .shabda-why { background: #f5f6f7; }

        .shabda-why-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
        }

        .shabda-why-card { padding: 25px 22px; background: #fff; border: 1px solid #e9edf0; }
        .shabda-why-card span { color: #078ff0; font-size: 26px; font-weight: 800; }
        .shabda-why-card h3 { color: #172c3e; font: 700 16px Manrope, sans-serif; margin: 17px 0 9px; }
        .shabda-why-card p { color: #73808a; font-size: 12px; line-height: 1.8; margin: 0; }

        /* FAQ */
        .shabda-faq-grid {
          display: grid;
          grid-template-columns: .8fr 1.2fr;
          gap: 65px;
        }

        .shabda-faq-intro h2 {
          color: #172c3e;
          font: 800 36px Manrope, sans-serif;
          margin: 0 0 15px;
        }

        .shabda-faq-intro p { color: #71808b; font-size: 13px; line-height: 1.9; }
        .shabda-faq-item { border-bottom: 1px solid #e2e7eb; }

        .shabda-faq-question {
          width: 100%;
          border: 0;
          background: transparent;
          color: #1b3043;
          padding: 20px 0;
          text-align: left;
          display: flex;
          justify-content: space-between;
          gap: 20px;
          font: 700 14px Manrope, sans-serif;
          cursor: pointer;
        }

        .shabda-faq-question span { color: #078ff0; font-size: 21px; }
        .shabda-faq-answer { padding: 0 25px 20px 0; color: #71808b; font-size: 13px; line-height: 1.8; }

        /* CTA */
        .shabda-cta { background: #078ff0; color: white; padding: 42px 0; }

        .shabda-cta-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 25px;
        }

        .shabda-cta h2 { font: 800 clamp(24px, 3vw, 34px) Manrope, sans-serif; margin: 0 0 8px; }
        .shabda-cta p { margin: 0; font-size: 13px; color: #e8f5ff; }

        .shabda-cta .shabda-button {
          background: #fff;
          color: #078ff0;
          border-color: #fff;
          white-space: nowrap;
        }

        /* CONTACT */
        .shabda-contact-grid {
          display: grid;
          grid-template-columns: .85fr 1.15fr;
          gap: 65px;
        }

        .shabda-contact-copy h2 {
          color: #172c3e;
          font: 800 36px/1.2 Manrope, sans-serif;
          margin: 0 0 17px;
        }

        .shabda-contact-copy > p { color: #71808b; font-size: 13px; line-height: 1.9; }

        .shabda-contact-detail { padding: 16px 0; border-bottom: 1px solid #e5eaee; }

        .shabda-contact-detail span {
          display: block;
          color: #078ff0;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 1px;
          margin-bottom: 7px;
        }

        .shabda-contact-detail a,
        .shabda-contact-detail strong { color: #243b4e; font-size: 13px; }

        .shabda-form { background: #f5f6f7; padding: 32px; }
        .shabda-form h3 { color: #172c3e; font: 800 23px Manrope, sans-serif; margin: 0 0 24px; }

        .shabda-form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }

        .shabda-form label {
          display: block;
          color: #405260;
          font-size: 11px;
          font-weight: 700;
          margin-bottom: 15px;
        }

        .shabda-form input,
        .shabda-form textarea {
          display: block;
          width: 100%;
          margin-top: 8px;
          padding: 13px;
          border: 1px solid #dce3e8;
          background: #fff;
          outline: none;
          font: 13px 'DM Sans', sans-serif;
        }

        .shabda-form input:focus,
        .shabda-form textarea:focus { border-color: #078ff0; }

        .shabda-form textarea { resize: vertical; }
        .shabda-form button { cursor: pointer; }

        /* FOOTER */
        .shabda-footer { background: #102b40; color: #b7c5cf; padding: 55px 0 0; }

        .shabda-footer-grid {
          display: grid;
          grid-template-columns: 1.5fr 1fr 1fr 1.2fr;
          gap: 38px;
          padding-bottom: 40px;
        }

        .shabda-footer-logo img { max-width: 190px; max-height: 65px; object-fit: contain; }
        .shabda-footer p { color: #b0bdc7; font-size: 11px; line-height: 1.9; }
        .shabda-footer h4 { color: white; font-size: 12px; margin: 0 0 19px; }
        .shabda-footer-links { display: flex; flex-direction: column; gap: 12px; }
        .shabda-footer-links a,
        .shabda-footer-links span { color: #b7c5cf; font-size: 11px; }
        .shabda-footer-links a:hover { color: #48b4ff; }

        .shabda-footer-bottom {
          border-top: 1px solid #ffffff25;
          padding: 18px 0;
          display: flex;
          justify-content: space-between;
          gap: 15px;
          font-size: 10px;
          color: #aab8c2;
        }

        .shabda-footer-bottom strong { color: white; }

        .shabda-whatsapp {
          position: fixed;
          right: 23px;
          bottom: 23px;
          z-index: 40;
          width: 55px;
          height: 55px;
          border-radius: 50%;
          background: #20c96b;
          display: grid;
          place-items: center;
          color: white;
          font-size: 25px;
          box-shadow: 0 5px 18px #0002;
        }

        /* RESPONSIVE */
        @media (max-width: 1050px) {
          .shabda-top-inner { grid-template-columns: 190px 1fr auto; gap: 20px; }
          .shabda-top-contact:last-child { display: none; }
          .shabda-category-grid { grid-template-columns: repeat(3, 1fr); }
          .shabda-why-grid { grid-template-columns: repeat(2, 1fr); }
          .shabda-footer-grid { grid-template-columns: repeat(2, 1fr); }
          .shabda-nav-links a { padding: 0 13px; }
          .shabda-feature-copy { padding-left: 18px; padding-right: 10px; }
        }

        @media (max-width: 700px) {
          .shabda-wrap { width: calc(100% - 34px); }

          .shabda-top-inner {
            grid-template-columns: 1fr auto;
            gap: 7px 10px;
            padding: 8px 0 10px;
            min-height: 0;
          }

          .shabda-logo {
            display: flex;
            align-items: center;
            min-height: 36px;
          }

          .shabda-logo img {
            width: 138px;
            max-height: 38px;
          }

          .shabda-search {
            grid-column: 1 / -1;
            grid-row: 2;
            max-width: none;
            height: 36px;
            min-height: 36px;
            margin: 0;
          }

          .shabda-search input {
            height: 36px;
            padding: 0 12px;
            font-size: 13px;
          }

          .shabda-search button {
            width: 42px;
            height: 36px;
            font-size: 19px;
          }
          .shabda-top-contact { display: none; }

          .shabda-nav-inner { min-height: 52px; align-items: center; }
          .shabda-menu-button { display: block; }
          .shabda-nav-links { display: none; }
          .shabda-nav-actions { gap: 15px; }
          .shabda-nav-actions a { font-size: 11px; }
          .shabda-nav-actions a span { font-size: 15px; }

          .shabda-mobile-menu {
            position: absolute;
            display: none;
            left: 0;
            right: 0;
            top: 52px;
            padding: 20px;
            background: #fff;
            box-shadow: 0 10px 20px #0002;
          }

          .shabda-mobile-menu.open { display: grid; gap: 17px; }
          .shabda-mobile-menu a { color: #20384b; font-size: 13px; font-weight: 700; }

          .shabda-hero { padding: 12px 0 20px; }
          .shabda-hero-grid { grid-template-columns: 1fr; min-height: 0; }
          .shabda-hero-main { min-height: 480px; }
          .shabda-hero-copy { width: 90%; padding: 30px 22px; }
          .shabda-hero-copy h1 { font-size: 42px; letter-spacing: -1.5px; }
          .shabda-hero-copy p { font-size: 13px; max-width: 300px; }

          .shabda-hero-main::after {
            background: linear-gradient(90deg,rgba(255,255,255,.97),rgba(255,255,255,.75) 65%,rgba(255,255,255,.15));
          }

          .shabda-hero-side {
            grid-template-rows: auto auto;
            min-height: 0;
          }

          .shabda-feature {
            grid-template-columns: 43% 57%;
            min-height: 190px;
            height: 190px;
          }

          .shabda-feature img { min-height: 190px; }
          .shabda-feature-copy { padding: 15px 10px 15px 15px; }
          .shabda-feature h2 { font-size: 17px; margin-bottom: 8px; }
          .shabda-feature p { font-size: 11px; line-height: 1.5; margin-bottom: 10px; }
          .shabda-feature a { font-size: 9px; }

          .shabda-intro { padding: 48px 0; }
          .shabda-intro p { font-size: 12px; }

          .shabda-section { padding: 58px 0; }
          .shabda-category-grid { grid-template-columns: repeat(2, 1fr); gap: 28px 12px; }
          .shabda-category-image { width: 112px; height: 112px; }
          .shabda-category { font-size: 12px; }

          .shabda-solution-grid { grid-template-columns: 1fr; gap: 12px; }
          .shabda-solution-card { padding: 23px; }

          .shabda-about-grid { grid-template-columns: 1fr; }
          .shabda-about-copy { padding: 28px 23px; }
          .shabda-about-image,
          .shabda-about-image img { min-height: 270px; height: 270px; }

          .shabda-offering-grid { grid-template-columns: 1fr; gap: 15px; }
          .shabda-offering-card img { height: 220px; }

          .shabda-industry-grid,
          .shabda-faq-grid,
          .shabda-contact-grid { grid-template-columns: 1fr; gap: 32px; }

          .shabda-industry-list { gap: 0 8px; }
          .shabda-industry-list a { font-size: 10px; padding: 15px 2px; }

          .shabda-why-grid { grid-template-columns: 1fr 1fr; gap: 10px; }
          .shabda-why-card { padding: 17px 13px; }
          .shabda-why-card h3 { font-size: 13px; }
          .shabda-why-card p { font-size: 10px; }

          .shabda-cta-inner { flex-direction: column; align-items: flex-start; }
          .shabda-form { padding: 23px 16px; }
          .shabda-form-row { grid-template-columns: 1fr; gap: 0; }

          .shabda-footer-grid { grid-template-columns: 1fr 1fr; gap: 28px 17px; }
          .shabda-footer-grid > div:first-child { grid-column: 1 / -1; }
          .shabda-footer-bottom { flex-direction: column; text-align: center; }

          .shabda-whatsapp { right: 15px; bottom: 15px; width: 49px; height: 49px; }
        }
      `}</style>

      {/* TOP HEADER */}
      <div className="shabda-top">
        <div className="shabda-wrap shabda-top-inner">
          <a href="#home" className="shabda-logo">
            <img src="/images/shabda-logo-white.png" alt="Shabda Engineering" />
          </a>

          <form className="shabda-search" onSubmit={submitSearch}>
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search products..."
              aria-label="Search products"
            />
            <button type="submit" aria-label="Search">⌕</button>
          </form>

          <div className="shabda-top-contact">
            <span className="symbol">✉</span>
            <div>
              <strong>Email Us:</strong>
              <span><a href="mailto:shabdaengg1001@gmail.com">shabdaengg1001@gmail.com</a></span>
            </div>
          </div>

          <div className="shabda-top-contact">
            <span className="symbol">☎</span>
            <div>
              <strong>Call Us:</strong>
              <span><a href="tel:+919654165174">+91 96541 65174</a></span>
            </div>
          </div>
        </div>
      </div>

      {/* NAVIGATION */}
      <header className="shabda-nav">
        <div className="shabda-wrap shabda-nav-inner">
          <button
            className="shabda-menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            ☰
          </button>

          <nav className="shabda-nav-links">
            <a href="#home">HOME</a>
            <a href="#about">ABOUT US</a>
            <a href="/products">ALL PRODUCTS</a>
            <a href="#contact">CONTACT</a>
          </nav>

          <div className="shabda-nav-actions">
            <a href="#contact"><span>✉</span> Contact Us</a>
            <a href="#contact"><span>♙</span> Enquiry</a>
          </div>

          <nav className={`shabda-mobile-menu ${menuOpen ? "open" : ""}`}>
            <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
            <a href="#about" onClick={() => setMenuOpen(false)}>About Us</a>
            <a href="/products" onClick={() => setMenuOpen(false)}>All Products</a>
            <a href="#faq" onClick={() => setMenuOpen(false)}>FAQs</a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section className="shabda-hero" id="home">
        <div className="shabda-wrap shabda-hero-grid">
          <div className="shabda-hero-main">
            <img src={heroSlides[slide].image} alt="Industrial fasteners by Shabda Engineering" />

            <div className="shabda-hero-copy">
              <div className="shabda-eyebrow">{heroSlides[slide].eyebrow}</div>
              <h1>{heroSlides[slide].title}</h1>
              <p>{heroSlides[slide].desc}</p>

              <div className="shabda-hero-buttons">
                <a href="/products" className="shabda-button">EXPLORE PRODUCTS <Arrow /></a>
                <a href="#contact" className="shabda-button shabda-button-outline">CONTACT US <Arrow /></a>
              </div>

              <div className="shabda-slider-controls">
                <button onClick={() => setSlide((slide + 2) % 3)} aria-label="Previous slide">←</button>
                <span>0{slide + 1} / 03</span>
                <button onClick={() => setSlide((slide + 1) % 3)} aria-label="Next slide">→</button>
              </div>
            </div>
          </div>

          <div className="shabda-hero-side">
            <div className="shabda-feature">
              <div className="shabda-feature-copy">
                <h2>Threaded Rods & Studs</h2>
                <p>Threaded fastening solutions for industrial applications.</p>
                <a href="/products?category=studs">EXPLORE MORE ↗</a>
              </div>
              <img src="/images/product-threaded-rods.jpg" alt="Threaded rods and studs" />
            </div>

            <div className="shabda-feature">
              <div className="shabda-feature-copy">
                <h2>Custom Components</h2>
                <p>Discuss your specific dimensions and product requirements.</p>
                <a href="/products?category=custom">EXPLORE MORE ↗</a>
              </div>
              <img src="/images/product-custom-fasteners.jpg" alt="Custom industrial fasteners" />
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="shabda-intro">
        <div className="shabda-wrap">
          <h2>Expertise in CNC VMC and Tool Room Machined Parts</h2>
          <p>
            Welcome to Shabda Engineering. We are a Faridabad-based manufacturer
            and supplier of fasteners and machined components, working with
            businesses across engineering, manufacturing and industrial sectors.
          </p>
          <p>
            Our focus is on understanding product requirements and discussing
            suitable solutions for standard, bulk and specification-led enquiries.
          </p>
          <h3>Dependable Products. Practical Business Support.</h3>
          <p>
            From everyday fastening products to custom component enquiries,
            connect with our team to discuss your requirements.
          </p>
        </div>
      </section>

      {/* PRODUCT CATEGORIES */}
      <section className="shabda-section" id="products">
        <div className="shabda-wrap">
          <div className="shabda-section-heading">
            <div className="eyebrow">EXPLORE OUR PRODUCTS</div>
            <h2>Our Product Categories</h2>
            <p>Browse our range of industrial fasteners and components.</p>
          </div>

          <div className="shabda-category-grid">
            {products.map((product) => (
              <a
                href={`/products?category=${product.slug}`}
                className="shabda-category"
                key={product.slug}
              >
                <div className="shabda-category-image">
                  <img src={product.image} alt={product.name} />
                </div>
                {product.name}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* SOLUTIONS */}
      <section className="shabda-section shabda-solutions" id="solutions">
        <div className="shabda-wrap">
          <div className="shabda-section-heading">
            <div className="eyebrow">WHAT WE OFFER</div>
            <h2>Our Engineering Solutions</h2>
            <p>Product and supply discussions built around your business requirements.</p>
          </div>

          <div className="shabda-solution-grid">
            {solutions.map((solution, index) => (
              <article className="shabda-solution-card" key={solution.title}>
                <span className="number">0{index + 1}</span>
                <h3>{solution.title}</h3>
                <p>{solution.desc}</p>
                <ul>
                  {solution.points.map((point) => <li key={point}>{point}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="shabda-section" id="about">
        <div className="shabda-wrap">
          <div className="shabda-about-grid">
            <div className="shabda-about-copy">
              <div className="eyebrow">ABOUT SHABDA ENGINEERING</div>
              <h2>Your Partner for Industrial Fasteners & Components</h2>
              <p>
                Shabda Engineering is based in Faridabad, Haryana, and operates
                in the field of fasteners and machined components.
              </p>
              <p>
                We work with businesses that require dependable products,
                consistent communication and practical support for engineering,
                manufacturing and industrial requirements.
              </p>
              <p>
                Our approach is straightforward: understand the requirement,
                discuss the product specifications and work towards a suitable
                business solution.
              </p>
              <a href="#contact" className="shabda-button">KNOW MORE <Arrow /></a>
            </div>

            <div className="shabda-about-image">
              <img src="/images/shabda-about.jpg" alt="Shabda Engineering" />
            </div>
          </div>
        </div>
      </section>

      {/* OFFERINGS */}
      <section className="shabda-section shabda-offerings">
        <div className="shabda-wrap">
          <div className="shabda-section-heading">
            <div className="eyebrow">PRODUCT RANGE</div>
            <h2>Our Offerings</h2>
            <p>Explore our fastening products and component categories.</p>
          </div>

          <div className="shabda-offering-grid">
            <a href="/products?category=custom" className="shabda-offering-card">
              <img src="/images/product-custom-fasteners.jpg" alt="Custom components" />
              <h3>Custom Components</h3>
            </a>
            <a href="/products" className="shabda-offering-card">
              <img src="/images/product-bolts.jpg" alt="Industrial fasteners" />
              <h3>Industrial Fasteners</h3>
            </a>
            <a href="/products?category=studs" className="shabda-offering-card">
              <img src="/images/product-threaded-rods.jpg" alt="Threaded rods" />
              <h3>Threaded Products</h3>
            </a>
          </div>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="shabda-section" id="industries">
        <div className="shabda-wrap shabda-industry-grid">
          <div className="shabda-industry-copy">
            <div className="shabda-section-heading" style={{ textAlign: "left", marginBottom: 20 }}>
              <div className="eyebrow">INDUSTRIES WE SERVE</div>
            </div>
            <h2>Supporting the Industries That Build</h2>
            <p>
              Our product range is relevant to businesses across multiple
              industrial sectors where fastening components and dependable
              supply are important.
            </p>
            <a href="#contact" className="shabda-button">DISCUSS YOUR REQUIREMENT <Arrow /></a>
          </div>

          <div className="shabda-industry-list">
            {industries.map((industry, index) => (
              <a href="#contact" key={industry}>
                <span>0{index + 1}</span>{industry} ↗
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* WHY SHABDA */}
      <section className="shabda-section shabda-why">
        <div className="shabda-wrap">
          <div className="shabda-section-heading">
            <div className="eyebrow">WHY SHABDA ENGINEERING</div>
            <h2>A Business Relationship Built on Reliability</h2>
            <p>Our approach is centred on clear communication and understanding requirements.</p>
          </div>

          <div className="shabda-why-grid">
            <div className="shabda-why-card">
              <span>01</span>
              <h3>Product Variety</h3>
              <p>A range of industrial fasteners and components for different applications.</p>
            </div>
            <div className="shabda-why-card">
              <span>02</span>
              <h3>Requirement Focus</h3>
              <p>We listen to product specifications and business requirements.</p>
            </div>
            <div className="shabda-why-card">
              <span>03</span>
              <h3>Business Approach</h3>
              <p>Practical discussions around products, quantities and pricing.</p>
            </div>
            <div className="shabda-why-card">
              <span>04</span>
              <h3>Customer Support</h3>
              <p>Clear communication and a focus on long-term business relationships.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="shabda-section" id="faq">
        <div className="shabda-wrap shabda-faq-grid">
          <div className="shabda-faq-intro">
            <div className="shabda-section-heading" style={{ textAlign: "left", marginBottom: 15 }}>
              <div className="eyebrow">FREQUENTLY ASKED QUESTIONS</div>
            </div>
            <h2>How Can We Help?</h2>
            <p>
              Find answers to common questions about our products and enquiry
              process. For any other requirement, contact our team directly.
            </p>
            <a href="#contact" className="shabda-button">ASK YOUR QUESTION <Arrow /></a>
          </div>

          <div>
            {faqs.map((item, index) => (
              <div className="shabda-faq-item" key={item.q}>
                <button
                  className="shabda-faq-question"
                  onClick={() => setFaqOpen(faqOpen === index ? null : index)}
                >
                  {item.q}
                  <span>{faqOpen === index ? "−" : "+"}</span>
                </button>
                {faqOpen === index && (
                  <div className="shabda-faq-answer">{item.a}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="shabda-cta">
        <div className="shabda-wrap shabda-cta-inner">
          <div>
            <h2>Have a Fastener or Component Requirement?</h2>
            <p>Tell us what your business needs. Let's discuss the details.</p>
          </div>
          <a href="#contact" className="shabda-button">REQUEST A QUOTE <Arrow /></a>
        </div>
      </section>

      {/* CONTACT */}
      <section className="shabda-section" id="contact">
        <div className="shabda-wrap shabda-contact-grid">
          <div className="shabda-contact-copy">
            <div className="shabda-section-heading" style={{ textAlign: "left", marginBottom: 15 }}>
              <div className="eyebrow">GET IN TOUCH</div>
            </div>
            <h2>Let's Discuss Your Requirement</h2>
            <p>
              Share your product details, specifications or quantity with us.
              Our team will connect with you to discuss your enquiry.
            </p>

            <div className="shabda-contact-detail">
              <span>CALL US</span>
              <a href="tel:+919643276764">+91 96432 76764</a><br />
              <a href="tel:+919654165174">+91 96541 65174</a>
            </div>

            <div className="shabda-contact-detail">
              <span>EMAIL US</span>
              <a href="mailto:shabdaengg1001@gmail.com">shabdaengg1001@gmail.com</a>
            </div>

            <div className="shabda-contact-detail">
              <span>LOCATION</span>
              <strong>Faridabad, Haryana, India</strong>
            </div>

            <div className="shabda-contact-detail">
              <span>BUSINESS HOURS</span>
              <strong>10:00 AM – 6:30 PM</strong>
            </div>
          </div>

          <form className="shabda-form" onSubmit={submitEnquiry}>
            <h3>Send an Enquiry</h3>

            <div className="shabda-form-row">
              <label>
                Name *
                <input required value={form.name} onChange={(event) => updateForm("name", event.target.value)} placeholder="Your name" />
              </label>
              <label>
                Company *
                <input required value={form.company} onChange={(event) => updateForm("company", event.target.value)} placeholder="Company name" />
              </label>
            </div>

            <div className="shabda-form-row">
              <label>
                Phone *
                <input required type="tel" value={form.phone} onChange={(event) => updateForm("phone", event.target.value)} placeholder="+91 XXXXX XXXXX" />
              </label>
              <label>
                Email *
                <input required type="email" value={form.email} onChange={(event) => updateForm("email", event.target.value)} placeholder="you@company.com" />
              </label>
            </div>

            <label>
              Requirement *
              <textarea required rows={5} value={form.requirement} onChange={(event) => updateForm("requirement", event.target.value)} placeholder="Product, quantity, specifications or other details..." />
            </label>

            <button type="submit" className="shabda-button">
              SEND ENQUIRY VIA WHATSAPP <Arrow />
            </button>
            <p style={{ fontSize: 10, color: "#7d8b95", marginTop: 14 }}>
              Your enquiry will open in WhatsApp for sending.
            </p>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="shabda-footer">
        <div className="shabda-wrap shabda-footer-grid">
          <div>
            <a href="#home" className="shabda-footer-logo">
              <img src="/images/shabda-logo-white.png" alt="Shabda Engineering" />
            </a>
            <p>
              Shabda Engineering is a Faridabad-based manufacturer and supplier
              of fasteners and machined components, serving business requirements
              across industrial sectors.
            </p>
          </div>

          <div>
            <h4>COMPANY</h4>
            <div className="shabda-footer-links">
              <a href="#about">About Us</a>
              <a href="#solutions">Our Solutions</a>
              <a href="#industries">Industries</a>
              <a href="#faq">FAQs</a>
              <a href="#contact">Contact Us</a>
            </div>
          </div>

          <div>
            <h4>PRODUCTS</h4>
            <div className="shabda-footer-links">
              {products.map((product) => (
                <a href={`/products?category=${product.slug}`} key={product.slug}>
                  {product.name}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4>CONTACT DETAILS</h4>
            <div className="shabda-footer-links">
              <a href="tel:+919643276764">+91 96432 76764</a>
              <a href="tel:+919654165174">+91 96541 65174</a>
              <a href="mailto:shabdaengg1001@gmail.com">shabdaengg1001@gmail.com</a>
              <a href={`https://wa.me/${phone}`} target="_blank" rel="noopener noreferrer">WhatsApp Us ↗</a>
              <span>Faridabad, Haryana, India</span>
            </div>
          </div>
        </div>

        <div className="shabda-wrap shabda-footer-bottom">
          <span>© {new Date().getFullYear()} Shabda Engineering. All rights reserved.</span>
          <span>Powered & Secured by <strong>YNRS Business Solutions</strong></span>
        </div>
      </footer>

      {/* FLOATING WHATSAPP */}
      <a
        className="shabda-whatsapp"
        href={`https://wa.me/${phone}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Shabda Engineering on WhatsApp"
      >
        ☎
      </a>
    </main>
  );
}
