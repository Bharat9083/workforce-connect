import Layout from "@/components/Layout";
import SectionHeading from "@/components/SectionHeading";
import { Building2, Factory, Truck, Hotel, Wrench } from "lucide-react";

const industries = [
  {
    icon: Building2,
    title: "Construction",
    desc: "From civil engineers to laborers, we supply manpower for residential, commercial, and infrastructure projects of all sizes.",
    roles: ["Civil Engineers", "Masons", "Carpenters", "Laborers", "Crane Operators"],
  },
  {
    icon: Factory,
    title: "Manufacturing",
    desc: "Skilled operators, technicians, and assembly line workers to keep your production running at peak efficiency.",
    roles: ["Machine Operators", "Quality Inspectors", "Assembly Workers", "Maintenance Techs"],
  },
  {
    icon: Truck,
    title: "Logistics & Warehousing",
    desc: "Warehouse staff, drivers, and logistics coordinators for seamless supply chain operations.",
    roles: ["Forklift Operators", "Warehouse Staff", "Delivery Drivers", "Inventory Clerks"],
  },
  {
    icon: Hotel,
    title: "Hospitality",
    desc: "Front-of-house and back-of-house staff for hotels, restaurants, and event venues.",
    roles: ["Housekeeping", "Kitchen Staff", "Servers", "Front Desk", "Event Crew"],
  },
  {
    icon: Wrench,
    title: "Facility Management",
    desc: "Maintenance, cleaning, and security personnel for commercial properties and campuses.",
    roles: ["Janitors", "Security Guards", "Maintenance Staff", "Gardeners", "Electricians"],
  },
];

const Industries = () => (
  <Layout>
    <section className="hero-gradient py-20">
      <div className="container mx-auto px-4 text-center">
        <h1 className="font-heading text-4xl md:text-5xl font-bold text-primary-foreground mb-4">Industries We Serve</h1>
        <p className="text-primary-foreground/80 max-w-2xl mx-auto text-lg">
          Delivering tailored workforce solutions across key sectors.
        </p>
      </div>
    </section>

    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {industries.map((ind) => (
            <div key={ind.title} className="bg-card rounded-xl p-8 card-elevated border border-border">
              <div className="w-12 h-12 rounded-lg hero-gradient flex items-center justify-center mb-5">
                <ind.icon className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="font-heading text-2xl font-bold text-foreground mb-3">{ind.title}</h3>
              <p className="text-muted-foreground leading-relaxed mb-4">{ind.desc}</p>
              <div className="flex flex-wrap gap-2">
                {ind.roles.map((r) => (
                  <span key={r} className="text-xs font-medium bg-secondary text-secondary-foreground px-3 py-1 rounded-full">
                    {r}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

export default Industries;
