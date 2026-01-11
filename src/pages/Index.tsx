import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import { 
  Globe, 
  TrendingUp, 
  Palette, 
  Monitor, 
  Headphones,
  CheckCircle,
  Users,
  Award,
  MapPin,
  ArrowRight
} from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const services = [
  {
    icon: Globe,
    title: "Website Development",
    description: "Professional, responsive websites that convert visitors into customers.",
  },
  {
    icon: TrendingUp,
    title: "Digital Marketing",
    description: "SEO, social media, and advertising strategies that drive real results.",
  },
  {
    icon: Palette,
    title: "Business Branding",
    description: "Create a memorable brand identity that sets you apart from competition.",
  },
  {
    icon: Monitor,
    title: "IT Consulting",
    description: "Strategic technology guidance to streamline your business operations.",
  },
  {
    icon: Headphones,
    title: "Support Services",
    description: "Ongoing maintenance and support to keep your digital presence running smoothly.",
  },
];

const whyChooseUs = [
  { icon: Users, title: "Experienced Team", description: "10+ years of industry expertise" },
  { icon: Award, title: "Proven Results", description: "500+ successful projects delivered" },
  { icon: MapPin, title: "Local Support", description: "Personal attention in Erode & beyond" },
];

const Index = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroBg})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/95 to-background/50" />
        </div>
        
        <div className="container-custom relative z-10 py-20">
          <div className="max-w-2xl animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              Trusted IT & Digital Marketing Partner
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-foreground leading-tight mb-6">
              Helping Businesses{" "}
              <span className="text-gradient">Grow Digitally</span>
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8">
              Supreme Technology provides expert consulting, web development, and digital marketing 
              solutions for small and medium businesses. We're your local partner for digital success.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild variant="hero" size="xl">
                <Link to="/contact">
                  Get Free Consultation
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
              <Button asChild variant="heroOutline" size="xl">
                <Link to="/services">Explore Services</Link>
              </Button>
            </div>

            <div className="flex items-center gap-8 mt-12 pt-8 border-t border-border">
              <div>
                <div className="text-2xl font-heading font-bold text-foreground">500+</div>
                <div className="text-sm text-muted-foreground">Projects Delivered</div>
              </div>
              <div className="w-px h-12 bg-border" />
              <div>
                <div className="text-2xl font-heading font-bold text-foreground">10+</div>
                <div className="text-sm text-muted-foreground">Years Experience</div>
              </div>
              <div className="w-px h-12 bg-border" />
              <div>
                <div className="text-2xl font-heading font-bold text-foreground">200+</div>
                <div className="text-sm text-muted-foreground">Happy Clients</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section-padding bg-secondary/30">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
              Our Services
            </h2>
            <p className="text-muted-foreground text-lg">
              Comprehensive digital solutions tailored to help your business thrive in the modern world.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <div
                key={index}
                className="card-elevated p-8 group"
              >
                <div className="w-14 h-14 rounded-2xl hero-gradient-bg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <service.icon className="h-7 w-7 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-heading font-semibold text-foreground mb-3">
                  {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
            
            {/* CTA Card */}
            <div className="card-elevated p-8 hero-gradient-bg text-primary-foreground flex flex-col justify-center">
              <h3 className="text-xl font-heading font-semibold mb-3">
                Ready to Get Started?
              </h3>
              <p className="text-primary-foreground/80 mb-6">
                Let's discuss how we can help transform your business.
              </p>
              <Button asChild variant="secondary" size="lg" className="w-fit">
                <Link to="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-6">
                Why Local Businesses Trust Supreme Technology
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                We're not just another digital agency. We're consultants who understand the unique 
                challenges of small and medium businesses. Our approach is personal, transparent, 
                and focused on delivering real value.
              </p>

              <ul className="space-y-4 mb-8">
                {[
                  "Personalized attention to every project",
                  "Clear communication without technical jargon",
                  "Affordable solutions with flexible plans",
                  "Long-term partnership mindset",
                  "Local presence with quick support",
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className="h-6 w-6 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-foreground">{item}</span>
                  </li>
                ))}
              </ul>

              <Button asChild variant="hero" size="lg">
                <Link to="/why-choose-us">
                  Learn More About Us
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-6">
              {whyChooseUs.map((item, index) => (
                <div key={index} className="card-elevated p-6 flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <item.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-heading font-semibold text-foreground mb-1">
                      {item.title}
                    </h4>
                    <p className="text-muted-foreground text-sm">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-foreground">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-background mb-4">
            Ready to Transform Your Business?
          </h2>
          <p className="text-background/70 text-lg max-w-2xl mx-auto mb-8">
            Get a free consultation and discover how we can help you achieve your digital goals. 
            No obligations, just honest advice.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="xl" className="bg-primary hover:bg-primary/90">
              <Link to="/contact">
                Schedule Free Consultation
                <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="xl" className="border-background/30 text-background hover:bg-background/10">
              <a href="tel:+919843633337">Call Us Now</a>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
