import { useState } from "react";
import Layout from "@/components/Layout";
import SectionHeading from "@/components/SectionHeading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { Upload, CheckCircle2 } from "lucide-react";

const benefits = [
  "Access to top employers across industries",
  "Free registration — no fees for workers",
  "Skill development and training programs",
  "Safe and compliant working conditions",
  "Competitive wages and timely payments",
];

const JobSeekers = () => {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", experience: "", position: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Application submitted successfully! We will contact you soon.");
    setFormData({ name: "", email: "", phone: "", experience: "", position: "", message: "" });
  };

  return (
    <Layout>
      <section className="hero-gradient py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-primary-foreground mb-4">Join Our Workforce</h1>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto text-lg">
            Looking for your next opportunity? Register with us and get matched with top employers.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <div>
              <SectionHeading title="Why Work With Us" center={false} />
              <ul className="space-y-3 mb-8">
                {benefits.map((b) => (
                  <li key={b} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-accent shrink-0" />
                    <span className="text-foreground">{b}</span>
                  </li>
                ))}
              </ul>
              <div className="bg-secondary/50 rounded-xl p-6 border border-border">
                <h4 className="font-heading text-lg font-bold text-foreground mb-2">How It Works</h4>
                <ol className="list-decimal list-inside space-y-2 text-muted-foreground text-sm">
                  <li>Fill out the application form</li>
                  <li>Our team reviews your profile</li>
                  <li>Get matched with suitable opportunities</li>
                  <li>Start working with trusted employers</li>
                </ol>
              </div>
            </div>

            <div>
              <div className="bg-card rounded-xl p-8 border border-border card-elevated">
                <h3 className="font-heading text-2xl font-bold text-foreground mb-6">Apply Now</h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <Input placeholder="Full Name *" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
                  <Input type="email" placeholder="Email Address *" required value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
                  <Input type="tel" placeholder="Phone Number *" required value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} />
                  <Select value={formData.experience} onValueChange={(v) => setFormData({ ...formData, experience: v })}>
                    <SelectTrigger><SelectValue placeholder="Years of Experience" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="0-1">0–1 years</SelectItem>
                      <SelectItem value="1-3">1–3 years</SelectItem>
                      <SelectItem value="3-5">3–5 years</SelectItem>
                      <SelectItem value="5+">5+ years</SelectItem>
                    </SelectContent>
                  </Select>
                  <Input placeholder="Desired Position" value={formData.position} onChange={(e) => setFormData({ ...formData, position: e.target.value })} />
                  <Textarea placeholder="Tell us about your skills and experience..." rows={3} value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} />
                  <div className="border-2 border-dashed border-border rounded-lg p-6 text-center cursor-pointer hover:border-primary/50 transition-colors">
                    <Upload className="w-8 h-8 mx-auto text-muted-foreground mb-2" />
                    <p className="text-sm text-muted-foreground">Upload Resume (PDF, DOC)</p>
                    <p className="text-xs text-muted-foreground/60 mt-1">Max 5MB</p>
                  </div>
                  <Button type="submit" size="lg" className="w-full">Submit Application</Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default JobSeekers;
