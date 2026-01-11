import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import { 
  Globe, 
  TrendingUp, 
  Palette, 
  Monitor, 
  Headphones,
  ArrowRight,
  CheckCircle
} from "lucide-react";

const services = [
  {
    icon: Globe,
    title: "Website Design & Development",
    description: "Professional, mobile-responsive websites that represent your business and convert visitors into customers.",
    benefits: [
      "Custom design tailored to your brand",
      "Mobile-friendly & fast-loading",
      "Easy-to-use content management",
      "SEO-optimized structure",
      "Secure hosting included",
    ],
  },
  {
    icon: TrendingUp,
    title: "Digital Marketing",
    description: "Comprehensive digital marketing strategies to increase your online visibility and attract more customers.",
    benefits: [
      "Search Engine Optimization (SEO)",
      "Social Media Marketing",
      "Google & Facebook Ads",
      "Content Marketing",
      "Analytics & Reporting",
    ],
  },
  {
    icon: Palette,
    title: "Business Branding",
    description: "Create a memorable brand identity that sets you apart from competitors and builds trust with customers.",
    benefits: [
      "Logo design & brand guidelines",
      "Business cards & stationery",
      "Social media branding",
      "Marketing collateral",
      "Brand strategy consultation",
    ],
  },
  {
    icon: Monitor,
    title: "IT Consulting & Support",
    description: "Strategic technology guidance to streamline your operations and solve technical challenges.",
    benefits: [
      "Technology assessment",
      "Software recommendations",
      "System integration",
      "Cloud solutions",
      "Security consultation",
    ],
  },
  {
    icon: Headphones,
    title: "Maintenance & Support Services",
    description: "Ongoing support to keep your digital presence running smoothly and up-to-date.",
    benefits: [
      "Website maintenance",
      "Regular security updates",
      "Content updates",
      "Performance monitoring",
      "Priority support",
    ],
  },
];

const Services = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="section-padding bg-secondary/30">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6">
              Our <span className="text-gradient">Services</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              Comprehensive digital solutions designed to help your business grow. 
              Each service is tailored to deliver real, measurable results.
            </p>
          </div>
        </div>
      </section>

      {/* Services List */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="space-y-16">
            {services.map((service, index) => (
              <div 
                key={index} 
                className={`grid lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                  <div className="w-16 h-16 rounded-2xl hero-gradient-bg flex items-center justify-center mb-6">
                    <service.icon className="h-8 w-8 text-primary-foreground" />
                  </div>
                  <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-4">
                    {service.title}
                  </h2>
                  <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                    {service.description}
                  </p>
                  <Button asChild variant="hero" size="lg">
                    <Link to="/contact">
                      Get Quote
                      <ArrowRight className="h-5 w-5" />
                    </Link>
                  </Button>
                </div>

                <div className={`card-elevated p-8 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <h3 className="font-heading font-semibold text-foreground mb-6">
                    What's Included:
                  </h3>
                  <ul className="space-y-4">
                    {service.benefits.map((benefit, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                        <span className="text-muted-foreground">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-foreground">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-background mb-4">
            Not Sure What You Need?
          </h2>
          <p className="text-background/70 text-lg max-w-2xl mx-auto mb-8">
            Let's have a conversation. We'll assess your current situation and recommend 
            the services that will have the biggest impact on your business.
          </p>
          <Button asChild size="xl" className="bg-primary hover:bg-primary/90">
            <Link to="/contact">
              Schedule Free Consultation
              <ArrowRight className="h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default Services;
