import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import { Target, Eye, Users, MapPin, ArrowRight, CheckCircle } from "lucide-react";

const About = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="section-padding bg-secondary/30">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6">
              About <span className="text-gradient">Supreme Technology</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              We're a team of passionate consultants dedicated to helping local businesses 
              succeed in the digital world. Based in Erode, Tamil Nadu, we bring global 
              expertise with a personal, local touch.
            </p>
          </div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-heading font-bold text-foreground mb-6">
                Your Trusted Digital Partner
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Supreme Technology was founded with a simple mission: to make professional 
                  digital services accessible and affordable for small and medium businesses. 
                  We understand that not every business has a dedicated IT team or marketing 
                  department, and that's where we come in.
                </p>
                <p>
                  Unlike large agencies that treat you as just another account number, we 
                  take a consultant-based approach. This means we take the time to understand 
                  your unique challenges, goals, and constraints before recommending solutions.
                </p>
                <p>
                  Our team combines years of experience in web development, digital marketing, 
                  and IT consulting to deliver comprehensive solutions that actually work for 
                  your business.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="card-elevated p-6 text-center">
                <div className="text-4xl font-heading font-bold text-primary mb-2">10+</div>
                <div className="text-muted-foreground text-sm">Years of Experience</div>
              </div>
              <div className="card-elevated p-6 text-center">
                <div className="text-4xl font-heading font-bold text-primary mb-2">500+</div>
                <div className="text-muted-foreground text-sm">Projects Completed</div>
              </div>
              <div className="card-elevated p-6 text-center">
                <div className="text-4xl font-heading font-bold text-primary mb-2">200+</div>
                <div className="text-muted-foreground text-sm">Happy Clients</div>
              </div>
              <div className="card-elevated p-6 text-center">
                <div className="text-4xl font-heading font-bold text-primary mb-2">95%</div>
                <div className="text-muted-foreground text-sm">Client Retention</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding bg-secondary/30">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="card-elevated p-8">
              <div className="w-14 h-14 rounded-2xl hero-gradient-bg flex items-center justify-center mb-6">
                <Target className="h-7 w-7 text-primary-foreground" />
              </div>
              <h3 className="text-2xl font-heading font-bold text-foreground mb-4">Our Mission</h3>
              <p className="text-muted-foreground leading-relaxed">
                To empower local businesses with affordable, effective digital solutions that 
                drive real growth. We believe every business deserves access to professional 
                digital services, regardless of their size or budget.
              </p>
            </div>

            <div className="card-elevated p-8">
              <div className="w-14 h-14 rounded-2xl hero-gradient-bg flex items-center justify-center mb-6">
                <Eye className="h-7 w-7 text-primary-foreground" />
              </div>
              <h3 className="text-2xl font-heading font-bold text-foreground mb-4">Our Vision</h3>
              <p className="text-muted-foreground leading-relaxed">
                To become the most trusted digital partner for businesses in Tamil Nadu and 
                beyond, known for our transparency, reliability, and commitment to delivering 
                measurable results.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Consultant Approach */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
                Our Consultant-Based Approach
              </h2>
              <p className="text-muted-foreground text-lg">
                We don't just sell services—we provide expert guidance tailored to your needs.
              </p>
            </div>

            <div className="space-y-6">
              {[
                {
                  title: "We Listen First",
                  description: "Before proposing any solution, we take time to understand your business, your customers, and your goals."
                },
                {
                  title: "No Technical Jargon",
                  description: "We explain everything in simple, clear terms. You'll always know what we're doing and why."
                },
                {
                  title: "Honest Recommendations",
                  description: "We'll tell you what you need—not just what we can sell you. Sometimes less is more."
                },
                {
                  title: "Long-Term Partnership",
                  description: "We're not interested in one-time projects. We want to grow with your business over the years."
                },
                {
                  title: "Local & Accessible",
                  description: "Based right here in Erode, we're always available for in-person meetings and quick support."
                },
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-4">
                  <CheckCircle className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-heading font-semibold text-foreground mb-1">{item.title}</h4>
                    <p className="text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Local Presence */}
      <section className="section-padding bg-foreground">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-background/10 text-background/80 text-sm font-medium mb-6">
                <MapPin className="h-4 w-4" />
                Proudly Based in Erode
              </div>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-background mb-6">
                Local Presence, Global Standards
              </h2>
              <p className="text-background/70 text-lg leading-relaxed mb-6">
                Being based in Erode means we understand the local business landscape. We know 
                the challenges faced by shops, clinics, and service providers in our community. 
                This local insight, combined with global best practices, allows us to deliver 
                solutions that truly work.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
                  <Link to="/contact">
                    Visit Our Office
                    <ArrowRight className="h-5 w-5" />
                  </Link>
                </Button>
              </div>
            </div>

            <div className="card-elevated p-8">
              <Users className="h-12 w-12 text-primary mb-6" />
              <h3 className="text-xl font-heading font-semibold text-foreground mb-4">
                Client-First Mindset
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Every decision we make starts with one question: "Is this in the best interest 
                of our client?" This simple principle guides everything we do, from how we 
                price our services to how we handle challenges.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
            Ready to Work Together?
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-8">
            Let's discuss how Supreme Technology can help your business grow digitally.
          </p>
          <Button asChild variant="hero" size="xl">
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

export default About;
