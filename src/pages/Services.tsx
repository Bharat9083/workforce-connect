import Layout from "@/components/Layout";
import SectionHeading from "@/components/SectionHeading";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Users, Wrench, Clock, Shield, Award, ArrowRight } from "lucide-react";

const services = [
  {
    icon: Users,
    title: "Skilled Manpower Supply",
    desc: "We provide highly trained and experienced professionals including engineers, technicians, welders, electricians, and more. All workers undergo rigorous skill assessment and background verification.",
    features: ["Skill-tested professionals", "Industry certifications verified", "Ongoing training programs"],
  },
  {
    icon: Wrench,
    title: "Unskilled Labor Supply",
    desc: "Reliable general labor for construction sites, warehouses, factories, and facilities. Our workers are vetted for physical fitness, work ethic, and safety compliance.",
    features: ["Physical fitness verified", "Safety training provided", "Large-scale deployment"],
  },
  {
    icon: Clock,
    title: "Temporary Staffing",
    desc: "Flexible workforce solutions for seasonal demands, project-based work, or peak periods. Scale your team up or down without the burden of long-term commitments.",
    features: ["Rapid mobilization", "Flexible contract terms", "No long-term commitment"],
  },
  {
    icon: Shield,
    title: "Permanent Staffing",
    desc: "Find the right long-term hires through our thorough recruitment process. We handle sourcing, screening, and onboarding so you get the perfect fit.",
    features: ["Comprehensive screening", "Cultural fit assessment", "Replacement guarantee"],
  },
  {
    icon: Award,
    title: "Contract Staffing",
    desc: "Managed workforce for specific contracts or projects. We handle payroll, compliance, and HR — you focus on project delivery.",
    features: ["Full compliance managed", "Payroll & HR handled", "Dedicated project teams"],
  },
];

const Services = () => (
  <Layout>
    <section className="hero-gradient py-20">
      <div className="container mx-auto px-4 text-center">
        <h1 className="font-heading text-4xl md:text-5xl font-bold text-primary-foreground mb-4">Our Services</h1>
        <p className="text-primary-foreground/80 max-w-2xl mx-auto text-lg">
          Comprehensive manpower solutions designed to meet your every workforce need.
        </p>
      </div>
    </section>

    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="space-y-8 max-w-4xl mx-auto">
          {services.map((s, i) => (
            <div key={s.title} className="bg-card rounded-xl p-8 card-elevated border border-border flex flex-col md:flex-row gap-6">
              <div className="w-14 h-14 rounded-lg hero-gradient flex items-center justify-center shrink-0">
                <s.icon className="w-7 h-7 text-primary-foreground" />
              </div>
              <div className="flex-1">
                <h3 className="font-heading text-2xl font-bold text-foreground mb-3">{s.title}</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">{s.desc}</p>
                <ul className="flex flex-wrap gap-2">
                  {s.features.map((f) => (
                    <li key={f} className="text-xs font-medium bg-primary/10 text-primary px-3 py-1 rounded-full">{f}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-4">Need a customized solution?</p>
          <Button asChild size="lg">
            <Link to="/contact">Get a Quote <ArrowRight className="w-4 h-4 ml-1" /></Link>
          </Button>
        </div>
      </div>
    </section>
  </Layout>
);

export default Services;
