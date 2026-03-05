import { useState } from "react";
import Layout from "@/components/Layout";
import SectionHeading from "@/components/SectionHeading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { CheckCircle2, ArrowRight } from "lucide-react";

const reasons = [
  "Pre-screened and vetted workforce",
  "Rapid deployment within 48 hours",
  "Full compliance and documentation",
  "Dedicated account manager",
  "Flexible and scalable solutions",
  "Competitive and transparent pricing",
];

const Clients = () => {
  const [form, setForm] = useState({ company: "", name: "", email: "", phone: "", industry: "", workers: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Inquiry submitted! Our team will contact you within 24 hours.");
    setForm({ company: "", name: "", email: "", phone: "", industry: "", workers: "", message: "" });
  };

  return (
    <Layout>
      <section className="hero-gradient py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-primary-foreground mb-4">For Clients</h1>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto text-lg">
            Need manpower? Tell us your requirements and we'll deliver the right workforce.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <div>
              <SectionHeading title="Why Partner With Us" center={false} />
              <ul className="space-y-3 mb-8">
                {reasons.map((r) => (
                  <li key={r} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-accent shrink-0" />
                    <span className="text-foreground">{r}</span>
                  </li>
                ))}
              </ul>
              <div className="bg-primary/5 rounded-xl p-6 border border-primary/10">
                <h4 className="font-heading text-lg font-bold text-foreground mb-2">Quick Process</h4>
                <ol className="list-decimal list-inside space-y-2 text-muted-foreground text-sm">
                  <li>Submit your manpower requirements</li>
                  <li>We match suitable candidates from our pool</li>
                  <li>Review and approve selected workers</li>
                  <li>Workers deployed to your site</li>
                </ol>
              </div>
            </div>

            <div className="bg-card rounded-xl p-8 border border-border card-elevated">
              <h3 className="font-heading text-2xl font-bold text-foreground mb-6">Request Manpower</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <Input placeholder="Company Name *" required value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} />
                <Input placeholder="Contact Person *" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                <Input type="email" placeholder="Business Email *" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                <Input type="tel" placeholder="Phone Number *" required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                <Select value={form.industry} onValueChange={(v) => setForm({ ...form, industry: v })}>
                  <SelectTrigger><SelectValue placeholder="Industry" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="construction">Construction</SelectItem>
                    <SelectItem value="manufacturing">Manufacturing</SelectItem>
                    <SelectItem value="logistics">Logistics</SelectItem>
                    <SelectItem value="hospitality">Hospitality</SelectItem>
                    <SelectItem value="facility">Facility Management</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
                <Input placeholder="Number of Workers Needed" value={form.workers} onChange={(e) => setForm({ ...form, workers: e.target.value })} />
                <Textarea placeholder="Describe your requirements..." rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
                <Button type="submit" size="lg" className="w-full">Submit Inquiry <ArrowRight className="w-4 h-4 ml-1" /></Button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Clients;
