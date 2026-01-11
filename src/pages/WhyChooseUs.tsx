import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import { 
  Users, 
  Wallet, 
  MessageCircle, 
  MapPin, 
  Handshake,
  Shield,
  Clock,
  Award,
  ArrowRight
} from "lucide-react";

const reasons = [
  {
    icon: Users,
    title: "Experienced Consultants",
    description: "Our team has over 10 years of experience working with businesses of all sizes. We've seen what works and what doesn't, and we bring that wisdom to every project.",
  },
  {
    icon: Wallet,
    title: "Affordable Solutions",
    description: "We believe professional digital services shouldn't break the bank. Our pricing is transparent, competitive, and designed to deliver value for small and medium businesses.",
  },
  {
    icon: MessageCircle,
    title: "Transparent Communication",
    description: "No hidden fees, no confusing jargon. We keep you informed at every step, explaining what we're doing and why in simple terms you can understand.",
  },
  {
    icon: MapPin,
    title: "Local Support in Erode",
    description: "Being based in Erode means we're always accessible. Need to meet in person? Have an urgent issue? We're just a call or short drive away.",
  },
  {
    icon: Handshake,
    title: "Long-Term Partnership",
    description: "We're not interested in quick wins. We want to build lasting relationships with our clients and grow together over the years.",
  },
  {
    icon: Shield,
    title: "Reliable & Trustworthy",
    description: "We treat your business as if it were our own. Your success is our success, and we're committed to delivering on every promise we make.",
  },
];

const stats = [
  { icon: Award, value: "10+", label: "Years Experience" },
  { icon: Users, value: "200+", label: "Happy Clients" },
  { icon: Clock, value: "24/7", label: "Support Available" },
  { icon: Shield, value: "95%", label: "Client Retention" },
];

const WhyChooseUs = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="section-padding bg-secondary/30">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6">
              Why Choose <span className="text-gradient">Supreme Technology</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              We're more than just a service provider. We're a partner committed to your 
              success. Here's what sets us apart.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 border-b border-border">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-3">
                  <stat.icon className="h-6 w-6 text-primary" />
                </div>
                <div className="text-3xl font-heading font-bold text-foreground mb-1">
                  {stat.value}
                </div>
                <div className="text-muted-foreground text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reasons */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {reasons.map((reason, index) => (
              <div key={index} className="card-elevated p-8">
                <div className="w-14 h-14 rounded-2xl hero-gradient-bg flex items-center justify-center mb-6">
                  <reason.icon className="h-7 w-7 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-heading font-semibold text-foreground mb-3">
                  {reason.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {reason.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial/Trust Section */}
      <section className="section-padding bg-secondary/30">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-8">
              Our Commitment to You
            </h2>
            <div className="card-elevated p-8 md:p-12">
              <blockquote className="text-xl md:text-2xl text-foreground font-medium leading-relaxed mb-6">
                "We don't measure our success by the number of projects we complete. 
                We measure it by the growth and satisfaction of our clients. When your 
                business thrives, so does ours."
              </blockquote>
              <div className="flex items-center justify-center gap-4">
                <div className="w-12 h-12 rounded-full hero-gradient-bg flex items-center justify-center">
                  <span className="text-lg font-bold text-primary-foreground">ST</span>
                </div>
                <div className="text-left">
                  <div className="font-heading font-semibold text-foreground">
                    Supreme Technology Team
                  </div>
                  <div className="text-muted-foreground text-sm">Your Digital Partners</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Industries We Serve */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
              Industries We Serve
            </h2>
            <p className="text-muted-foreground text-lg">
              We've helped businesses across various sectors achieve digital success.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            {[
              "Healthcare & Clinics",
              "Retail & Shops",
              "Restaurants & Cafes",
              "Professional Services",
              "Education & Training",
              "Real Estate",
              "Manufacturing",
              "Startups",
            ].map((industry, index) => (
              <div
                key={index}
                className="px-6 py-3 rounded-full bg-secondary text-secondary-foreground font-medium text-sm"
              >
                {industry}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-foreground">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-background mb-4">
            Experience the Difference
          </h2>
          <p className="text-background/70 text-lg max-w-2xl mx-auto mb-8">
            Ready to work with a team that truly cares about your success? 
            Let's start with a free consultation.
          </p>
          <Button asChild size="xl" className="bg-primary hover:bg-primary/90">
            <Link to="/contact">
              Get Free Consultation
              <ArrowRight className="h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default WhyChooseUs;
