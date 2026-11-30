"use client";

import { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  BookOpen,
  Send,
  Clock,
  Facebook,
  Youtube,
  Instagram,
  Twitter,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import Image from "next/image";
import Link from "next/link";
import TeamSection from "@/components/TeamSection";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [formStatus, setFormStatus] = useState<"idle" | "success" | "error">(
    "idle"
  );
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setFormStatus("idle");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to send message");
      }

      setFormStatus("success");
      setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
    } catch (error: any) {
      console.error("Failed to send contact email:", error);
      setFormStatus("error");
      // Optional: show more specific error to user
      alert(`Error: ${error.message}`);
    } finally {
      setIsLoading(false);
      setTimeout(() => setFormStatus("idle"), 5000);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // A long email address has no spaces to wrap at, so it would run past the
  // edge of its card. Offering a break after the "@" lets it wrap there.
  const withBreakAfterAt = (value: string) => {
    const at = value.indexOf("@");
    if (at === -1) return value;
    return (
      <>
        {value.slice(0, at + 1)}
        <wbr />
        {value.slice(at + 1)}
      </>
    );
  };

  const contactMethods = [
    {
      icon: Mail,
      title: "Email Us",
      description: "Send us an email and we'll get back to you as soon as we can",
      detail: "contact@islaminbelize.com",
      color: "from-teal-500 to-teal-600",
      action: "Send Email",
      href: "mailto:contact@islaminbelize.com",
    },
    {
      icon: Phone,
      title: "Call Us",
      description: "Our team is available to answer your questions.",
      detail: "501-623-0077",
      color: "from-teal-600 to-teal-700",
      action: "Call Now",
      href: "tel:501-623-0077",
    },
    {
      icon: MapPin,
      title: "Visit a Mosque",
      description:
        "Interested in visiting? We'll arrange a guided tour for you.",
      detail: "Find a location near you",
      color: "from-teal-500 to-teal-600",
      action: "Request Tour",
      href: "#contact-form",
    },
    {
      icon: BookOpen,
      title: "Free Resources",
      description: "Request free books, brochures, or a copy of the Quran.",
      detail: "Free educational materials",
      color: "from-teal-600 to-teal-700",
      action: "Get free access",
      href: "https://drive.google.com/drive/folders/16tXGPlukrQrVih8W-02lmvcnlAaHivnh",
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative text-white pt-48 pb-0 overflow-hidden">
        <div className="w-full h-[400px] relative">
          <Image
            src="/contactus.jpeg"
            alt="Contact us"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-teal-400/30 via-cyan-600/30 to-blue-100/30"></div>

          {/* Text Container */}
          <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-4">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              Contact Us
            </h1>
            <p className="text-xl sm:text-2xl text-teal-50 max-w-3xl leading-relaxed">
              We're here to help answer your questions and provide guidance on
              your spiritual journey
            </p>
          </div>
        </div>
      </section>

      {/* Contact Methods Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Many Ways to Reach Us
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Choose the method that works best for you
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactMethods.map((method, index) => (
              <Card
                key={index}
                className="border-2 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <CardHeader>
                  <div
                    className={`w-14 h-14 rounded-xl bg-gradient-to-br ${method.color} flex items-center justify-center mb-4`}
                  >
                    <method.icon className="w-7 h-7 text-white" />
                  </div>
                  <CardTitle className="text-xl">{method.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base mb-4">
                    {method.description}
                  </CardDescription>
                  {method.href.startsWith("mailto:") ||
                  method.href.startsWith("tel:") ? (
                    <a
                      href={method.href}
                      className="text-teal-600 font-semibold mb-4 block hover:underline break-words"
                    >
                      {method.href.startsWith("mailto:")
                        ? withBreakAfterAt(method.detail)
                        : method.detail}
                    </a>
                  ) : (
                    <p className="text-teal-600 font-semibold mb-4 break-words">
                      {method.detail}
                    </p>
                  )}
                  <Button
                    asChild
                    className="w-full bg-teal-600 hover:bg-teal-700"
                    onClick={() => {
                      if (method.href === "#contact-form") {
                        const subject =
                          method.action === "Request Tour"
                            ? "Requesting a Mosque Tour"
                            : "Order Free Literature";
                        setFormData((prev) => ({ ...prev, subject }));
                      }
                    }}
                  >
                    {method.href.startsWith("http") ||
                    method.href.startsWith("mailto:") ||
                    method.href.startsWith("tel:") ? (
                      <a
                        href={method.href}
                        target={
                          method.href.startsWith("http") ? "_blank" : undefined
                        }
                        rel={
                          method.href.startsWith("http")
                            ? "noopener noreferrer"
                            : undefined
                        }
                      >
                        {method.action}
                      </a>
                    ) : (
                      <Link href={method.href}>{method.action}</Link>
                    )}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Main Contact Form Section */}
      <section id="contact-form" className="py-16 bg-gray-50 scroll-mt-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Send Us a Message
            </h2>
            <p className="text-xl text-gray-600">
              Fill out the form below and we'll get back to you as soon as
              possible
            </p>
          </div>

          <Card className="border-2 shadow-xl">
            <CardContent className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-gray-700 mb-2"
                    >
                      Your Name *
                    </label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className="w-full"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-gray-700 mb-2"
                    >
                      Your Email *
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      className="w-full"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-sm font-medium text-gray-700 mb-2"
                    >
                      Phone Number (Optional)
                    </label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="(555) 123-4567"
                      className="w-full"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="subject"
                      className="block text-sm font-medium text-gray-700 mb-2"
                    >
                      Subject *
                    </label>
                    <Input
                      id="subject"
                      name="subject"
                      type="text"
                      required
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="How can we help?"
                      className="w-full"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Your Message *
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us more about your inquiry..."
                    rows={6}
                    className="w-full"
                  />
                </div>

                {formStatus === "success" && (
                  <div className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg">
                    Thank you for your message! We'll get back to you soon.
                  </div>
                )}

                {formStatus === "error" && (
                  <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg">
                    Something went wrong. Please try again.
                  </div>
                )}

                <Button
                  type="submit"
                  size="lg"
                  disabled={isLoading}
                  className="w-full bg-teal-600 hover:bg-teal-700"
                >
                  {isLoading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="mr-2 w-5 h-5" />
                      Send Message
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Connect With Us - Team Section */}
      <TeamSection title="Connect With Us" />
    </>
  );
}
