import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";

const Footer = () => (
  <footer className="bg-primary text-primary-foreground">
    <div className="container mx-auto px-4 py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-9 h-9 rounded-lg bg-primary-foreground/20 flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg font-heading">M</span>
            </div>
            <span className="font-heading text-xl font-bold">ManpowerPro</span>
          </div>
          <p className="text-primary-foreground/70 text-sm leading-relaxed">
            Your trusted partner for reliable, skilled, and scalable manpower solutions across industries.
          </p>
        </div>

        <div>
          <h4 className="font-heading text-lg font-bold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            {[
              { label: "About Us", path: "/about" },
              { label: "Services", path: "/services" },
              { label: "Industries", path: "/industries" },
              { label: "Job Seekers", path: "/job-seekers" },
              { label: "Clients", path: "/clients" },
            ].map((link) => (
              <li key={link.path}>
                <Link to={link.path} className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-heading text-lg font-bold mb-4">Services</h4>
          <ul className="space-y-2 text-sm text-primary-foreground/70">
            <li>Skilled Manpower</li>
            <li>Unskilled Labor</li>
            <li>Temporary Staffing</li>
            <li>Permanent Staffing</li>
            <li>Contract Staffing</li>
          </ul>
        </div>

        <div>
          <h4 className="font-heading text-lg font-bold mb-4">Contact</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2 text-primary-foreground/70">
              <Phone className="w-4 h-4 mt-0.5 shrink-0" />
              +1 (234) 567-890
            </li>
            <li className="flex items-start gap-2 text-primary-foreground/70">
              <Mail className="w-4 h-4 mt-0.5 shrink-0" />
              info@manpowerpro.com
            </li>
            <li className="flex items-start gap-2 text-primary-foreground/70">
              <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
              123 Business District, Suite 400, City, Country
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-12 pt-8 border-t border-primary-foreground/20 text-center text-sm text-primary-foreground/50">
        © {new Date().getFullYear()} ManpowerPro. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
