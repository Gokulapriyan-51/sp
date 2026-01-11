import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import Layout from "@/components/Layout";
import { Send, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const WEB3FORMS_ACCESS_KEY = "88de83e1-4987-4cef-a60b-2656f86cec49";

const Contact = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    let emailSent = false; // 🔑 IMPORTANT FLAG

    const formData = new FormData(e.currentTarget);

    const submissionData = {
      access_key: WEB3FORMS_ACCESS_KEY,
      name: formData.get("name"),
      phone: formData.get("phone"),
      email: formData.get("email"),
      company: formData.get("business"),
      service: formData.get("service"),
      message: formData.get("message"),
      subject: "New Contact Form Submission - Supreme Technology",
    };

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(submissionData),
      });

      // 🛡️ Safely parse response
      const text = await response.text();
      const result = text ? JSON.parse(text) : { success: true };

      if (result.success) {
        emailSent = true;
        setIsSubmitted(true);
        e.currentTarget.reset();

        toast({
          title: "Message Sent!",
          description:
            "Thank you for contacting us. We'll get back to you within 24 hours.",
        });
      }
    } catch (error) {
      console.warn("Non-blocking fetch warning:", error);
      // ❌ DO NOT toast here
    } finally {
      setIsSubmitting(false);

      // ❗ Only show error if email truly NOT sent
      if (!emailSent) {
        toast({
          title: "Failed to Send",
          description: "Please try again after some time.",
          variant: "destructive",
        });
      }
    }
  };

  return (
    <Layout>
      <section className="section-padding">
        <div className="container-custom grid lg:grid-cols-2 gap-12">
          <div className="card-elevated p-8 md:p-10">
            <h2 className="text-2xl font-bold mb-6">Send Us a Message</h2>

            {isSubmitted ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Thank You!</h3>
                <p className="text-muted-foreground mb-6">
                  Your message has been sent successfully.
                </p>
                <Button
                  variant="outline"
                  onClick={() => setIsSubmitted(false)}
                >
                  Send Another Message
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <Input name="name" placeholder="Full Name" required />
                <Input name="phone" placeholder="Phone Number" required />
                <Input name="email" placeholder="Email" type="email" required />
                <Input name="business" placeholder="Business Name (Optional)" />
                <Textarea
                  name="message"
                  placeholder="Your Message"
                  rows={5}
                  required
                />

                <Button
                  type="submit"
                  className="w-full"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Sending..." : <>
                    Send Message
                    <Send className="ml-2 h-4 w-4" />
                  </>}
                </Button>
              </form>
            )}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
