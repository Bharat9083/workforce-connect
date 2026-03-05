import Layout from "@/components/Layout";
import SectionHeading from "@/components/SectionHeading";
import { Target, Eye, Award, Users, Clock, Shield, CheckCircle2 } from "lucide-react";

const values = [
  { icon: Shield, title: "Integrity", desc: "We operate with honesty and transparency in all dealings." },
  { icon: Users, title: "People First", desc: "Our workers and clients are at the heart of everything we do." },
  { icon: Clock, title: "Reliability", desc: "Consistent, on-time delivery of workforce solutions." },
  { icon: Award, title: "Excellence", desc: "Committed to the highest standards of service quality." },
];

const About = () => (
  <Layout>
    {/* Hero */}
    <section className="hero-gradient py-20">
      <div className="container mx-auto px-4 text-center">
        <h1 className="font-heading text-4xl md:text-5xl font-bold text-primary-foreground mb-4">About ManpowerPro</h1>
        <p className="text-primary-foreground/80 max-w-2xl mx-auto text-lg">
          A trusted name in manpower supply with over 15 years of industry excellence.
        </p>
      </div>
    </section>

    {/* Story */}
    <section className="py-20">
      <div className="container mx-auto px-4 max-w-4xl">
        <SectionHeading title="Our Story" />
        <div className="prose prose-lg text-muted-foreground mx-auto text-center space-y-4">
          <p>Founded in 2009, ManpowerPro has grown from a small staffing firm into one of the region's most trusted manpower supply companies. We specialize in connecting businesses with pre-vetted, reliable professionals across diverse industries.</p>
          <p>Our commitment to quality, compliance, and rapid deployment has earned us the trust of 500+ clients and counting. We believe in building long-term partnerships, not just filling vacancies.</p>
        </div>
      </div>
    </section>

    {/* Mission & Vision */}
    <section className="section-gradient py-20">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <div className="bg-card rounded-xl p-8 card-elevated border border-border">
            <div className="w-12 h-12 rounded-lg hero-gradient flex items-center justify-center mb-5">
              <Target className="w-6 h-6 text-primary-foreground" />
            </div>
            <h3 className="font-heading text-2xl font-bold text-foreground mb-3">Our Mission</h3>
            <p className="text-muted-foreground leading-relaxed">
              To deliver reliable, skilled, and cost-effective manpower solutions that empower businesses to achieve their operational goals while creating meaningful employment opportunities.
            </p>
          </div>
          <div className="bg-card rounded-xl p-8 card-elevated border border-border">
            <div className="w-12 h-12 rounded-lg hero-gradient flex items-center justify-center mb-5">
              <Eye className="w-6 h-6 text-primary-foreground" />
            </div>
            <h3 className="font-heading text-2xl font-bold text-foreground mb-3">Our Vision</h3>
            <p className="text-muted-foreground leading-relaxed">
              To be the most trusted and preferred manpower supply partner globally, recognized for our commitment to quality, integrity, and innovation in workforce solutions.
            </p>
          </div>
        </div>
      </div>
    </section>

    {/* Why Choose Us */}
    <section className="py-20">
      <div className="container mx-auto px-4">
        <SectionHeading title="Why Choose Us" subtitle="What sets ManpowerPro apart from the rest." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {values.map((v) => (
            <div key={v.title} className="text-center bg-card rounded-xl p-6 card-elevated border border-border">
              <v.icon className="w-10 h-10 mx-auto text-primary mb-4" />
              <h3 className="font-heading text-lg font-bold text-foreground mb-2">{v.title}</h3>
              <p className="text-muted-foreground text-sm">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Achievements */}
    <section className="section-gradient py-20">
      <div className="container mx-auto px-4 max-w-3xl">
        <SectionHeading title="Our Achievements" />
        <ul className="space-y-4">
          {[
            "ISO 9001:2015 Certified Company",
            "Deployed 10,000+ workers across 5 countries",
            "Maintained 98% client retention rate",
            "Award-winning workplace safety programs",
            "Strategic partnerships with 50+ multinational corporations",
          ].map((item) => (
            <li key={item} className="flex items-center gap-3 bg-card rounded-lg p-4 border border-border">
              <CheckCircle2 className="w-5 h-5 text-accent shrink-0" />
              <span className="text-foreground font-medium">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  </Layout>
);

export default About;
