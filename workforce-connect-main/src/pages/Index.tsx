import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import SectionHeading from "@/components/SectionHeading";
import heroImage from "@/assets/hero-manpower.jpg";
import {
  Users,
  Shield,
  Clock,
  Award,
  Building2,
  Factory,
  Truck,
  Hotel,
  Wrench,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

const services = [
  { icon: Users, title: "Skilled Manpower", desc: "Trained professionals for technical and specialized roles." },
  { icon: Wrench, title: "Unskilled Labor", desc: "Dependable general labor for operational tasks." },
  { icon: Clock, title: "Temporary Staffing", desc: "Flexible workforce for short-term project needs." },
  { icon: Shield, title: "Permanent Staffing", desc: "Long-term placements for sustained growth." },
  { icon: Award, title: "Contract Staffing", desc: "Managed workforce for contract-based engagements." },
];

const industries = [
  { icon: Building2, label: "Construction" },
  { icon: Factory, label: "Manufacturing" },
  { icon: Truck, label: "Logistics" },
  { icon: Hotel, label: "Hospitality" },
  { icon: Wrench, label: "Facility Management" },
];

const stats = [
  { value: "500+", label: "Clients Served" },
  { value: "10K+", label: "Workers Deployed" },
  { value: "15+", label: "Years Experience" },
  { value: "98%", label: "Client Satisfaction" },
];

const Index = () => (
  <Layout>
    {/* Hero */}
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <img src={heroImage} alt="Professional workforce team" className="w-full h-full object-cover" />
        <div className="absolute inset-0 hero-gradient opacity-85" />
      </div>
      <div className="relative container mx-auto px-4 py-24 md:py-36">
        <div className="max-w-2xl animate-fade-in-up">
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-6">
            Reliable Manpower Solutions for Your Business
          </h1>
          <p className="text-primary-foreground/80 text-lg md:text-xl mb-8 leading-relaxed">
            We provide skilled, reliable, and scalable workforce solutions tailored to your industry needs — so you can focus on what matters most.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button asChild size="lg" variant="hero-outline">
              <Link to="/contact">Request Manpower <ArrowRight className="w-4 h-4 ml-1" /></Link>
            </Button>
            <Button asChild size="lg" variant="hero-outline">
              <Link to="/about">Learn More</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>

    {/* Stats */}
    <section className="bg-card border-b border-border">
      <div className="container mx-auto px-4 py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {stats.map((s) => (
            <div key={s.label}>
              <div className="font-heading text-3xl md:text-4xl font-bold text-primary">{s.value}</div>
              <div className="text-sm text-muted-foreground mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* About snippet */}
    <section className="section-gradient py-20">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <SectionHeading title="Who We Are" center={false} />
            <p className="text-muted-foreground leading-relaxed mb-4">
              ManpowerPro is a leading manpower supply company with over 15 years of experience deploying skilled and unskilled workers across multiple industries. We help businesses scale efficiently with pre-vetted, reliable professionals.
            </p>
            <ul className="space-y-2 mb-6">
              {["Pre-screened & vetted workforce", "Rapid deployment within 48 hours", "Dedicated account management", "Full compliance & documentation"].map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm text-foreground">
                  <CheckCircle2 className="w-4 h-4 text-accent shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
            <Button asChild>
              <Link to="/about">More About Us <ArrowRight className="w-4 h-4 ml-1" /></Link>
            </Button>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {stats.map((s) => (
              <div key={s.label} className="bg-card rounded-xl p-6 card-elevated text-center">
                <div className="font-heading text-2xl font-bold text-primary">{s.value}</div>
                <div className="text-xs text-muted-foreground mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>

    {/* Services */}
    <section className="py-20">
      <div className="container mx-auto px-4">
        <SectionHeading title="Our Services" subtitle="Comprehensive staffing solutions tailored to your business needs." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s) => (
            <div key={s.title} className="bg-card rounded-xl p-8 card-elevated border border-border">
              <div className="w-12 h-12 rounded-lg hero-gradient flex items-center justify-center mb-5">
                <s.icon className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="font-heading text-xl font-bold text-foreground mb-2">{s.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
        <div className="text-center mt-10">
          <Button asChild variant="outline">
            <Link to="/services">View All Services <ArrowRight className="w-4 h-4 ml-1" /></Link>
          </Button>
        </div>
      </div>
    </section>

    {/* Industries */}
    <section className="section-gradient py-20">
      <div className="container mx-auto px-4">
        <SectionHeading title="Industries We Serve" subtitle="Delivering workforce solutions across key sectors." />
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
          {industries.map((ind) => (
            <div key={ind.label} className="bg-card rounded-xl p-6 card-elevated border border-border text-center">
              <ind.icon className="w-10 h-10 mx-auto text-primary mb-3" />
              <span className="text-sm font-medium text-foreground">{ind.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="hero-gradient py-20">
      <div className="container mx-auto px-4 text-center">
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
          Ready to Scale Your Workforce?
        </h2>
        <p className="text-primary-foreground/80 max-w-xl mx-auto mb-8 text-lg">
          Get in touch today and let us provide the right manpower for your business needs.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Button asChild size="lg" variant="hero-outline">
            <Link to="/contact">Contact Us <ArrowRight className="w-4 h-4 ml-1" /></Link>
          </Button>
          <Button asChild size="lg" variant="hero-outline">
            <Link to="/job-seekers">Apply for Jobs</Link>
          </Button>
        </div>
      </div>
    </section>
  </Layout>
);

export default Index;
