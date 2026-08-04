import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { MapPin, Phone, Mail, Clock, Send, MessageSquare, CheckCircle, ChevronDown, ChevronUp } from "lucide-react";
import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";
import { Select } from "../../components/ui/Select";
import { Textarea } from "../../components/ui/Textarea";
import { Breadcrumb } from "../../components/ui/Breadcrumb";
import { useToast } from "../../context/ToastContext";

const appointmentSchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters"),
  phone: z.string().min(10, "Valid 10-digit phone number is required"),
  email: z.string().email("Valid email address is required"),
  preferredDate: z.string().min(1, "Please select preferred date"),
  preferredTime: z.string().min(1, "Please select preferred time slot"),
  interestCategory: z.string().min(1, "Please select jewellery interest"),
  notes: z.string().optional(),
});

type AppointmentFormData = z.infer<typeof appointmentSchema>;

export const ContactPage: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const toast = useToast();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<AppointmentFormData>({
    resolver: zodResolver(appointmentSchema),
    defaultValues: {
      fullName: "",
      phone: "",
      email: "",
      preferredDate: "",
      preferredTime: "11:00 AM - 1:00 PM",
      interestCategory: "Bridal Jewellery Suite",
      notes: "",
    },
  });

  const onSubmit = async (data: AppointmentFormData) => {
    // Simulate booking
    await new Promise((resolve) => setTimeout(resolve, 800));
    setSubmitted(true);
    toast.success("Appointment Scheduled", `Thank you ${data.fullName}. Our concierge will confirm your slot via WhatsApp/Phone.`);
    reset();
  };

  const faqs = [
    {
      q: "Can I buy or order jewellery directly online?",
      a: "Jagadish Jewellers operates an exclusive catalogue-only platform to ensure personalized craftsmanship and in-person Karatometer purity verification at our flagship showroom.",
    },
    {
      q: "How are the prices calculated on the catalogue?",
      a: "All displayed prices are live benchmark estimates calculated using: (Net Gold Weight × Daily Bullion Rate) + Making Charges + 3% GST.",
    },
    {
      q: "Do you offer bespoke custom bridal jewellery design?",
      a: "Yes. Our senior gemologists and master goldsmiths craft bespoke wedding harams, polki chokers, and custom diamond engagement rings based on your design vision.",
    },
    {
      q: "What certification accompanies solitaire diamonds?",
      a: "Every solitaire diamond starting from 0.30 carat is accompanied by an international grading report from GIA (Gemological Institute of America) or IGI.",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-12">
      <Breadcrumb items={[{ label: "Showroom Contact & Appointments" }]} />

      {/* Header */}
      <div>
        <span className="text-xs font-semibold text-[#997508] uppercase tracking-widest block">
          Flagship Experience
        </span>
        <h1 className="font-serif font-bold text-3xl sm:text-4xl text-[#1E1E1E]">Contact & VIP Booking</h1>
        <p className="text-xs text-gray-500 mt-1">Visit our flagship showroom or schedule a private bridal suite session</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Left: Contact Info & Interactive Embed Map */}
        <div className="space-y-6">
          <div className="bg-[#FAF9F6] border border-gray-200 p-6 space-y-4">
            <h3 className="font-serif font-bold text-lg text-[#1E1E1E] border-b border-gray-200 pb-2">
              Flagship Showroom Address
            </h3>

            <div className="space-y-3 text-xs text-gray-700">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <p>104 Heritage Jewel Plaza, M.G. Road, Fort, Mumbai - 400001</p>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <p>+91 22 2847 9000 / +91 98200 12345</p>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <p>concierge@jagadishjewellers.com</p>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <p>Monday - Saturday: 10:30 AM - 8:30 PM | Sunday: 11:00 AM - 6:00 PM</p>
              </div>
            </div>
          </div>

          {/* Map View */}
          <div className="border border-gray-200 h-72 bg-gray-100 relative">
            <iframe
              title="Jagadish Jewellers Showroom Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3773.9142!2d72.8310!3d18.9280!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTjCsDU1JzQwLjgiTiA3MsKwNDknNTEuNiJF!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
              className="w-full h-full border-0"
              loading="lazy"
            />
          </div>
        </div>

        {/* Right: Booking Form */}
        <div className="bg-white border-2 border-[#D4AF37]/50 p-6 md:p-8 space-y-6">
          <div>
            <h3 className="font-serif font-bold text-xl text-[#1E1E1E]">Schedule Showroom Consultation</h3>
            <p className="text-xs text-gray-500 mt-1">
              Select your preferred date & time for a dedicated gemologist consultation.
            </p>
          </div>

          {submitted ? (
            <div className="bg-[#F9F5E8] border border-[#D4AF37] p-6 text-center space-y-3">
              <CheckCircle className="w-10 h-10 text-[#D4AF37] mx-auto" />
              <h4 className="font-serif font-bold text-lg text-[#1E1E1E]">Appointment Request Received</h4>
              <p className="text-xs text-gray-600 leading-relaxed">
                Thank you. Our showroom concierge will contact you on your registered phone number to confirm your private suite appointment.
              </p>
              <Button variant="gold" size="sm" onClick={() => setSubmitted(false)}>
                Book Another Appointment
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <Input
                label="Full Name"
                placeholder="e.g. Ananya Sharma"
                {...register("fullName")}
                error={errors.fullName?.message}
                required
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Phone Number"
                  placeholder="e.g. 98200 12345"
                  {...register("phone")}
                  error={errors.phone?.message}
                  required
                />
                <Input
                  label="Email Address"
                  type="email"
                  placeholder="ananya@example.com"
                  {...register("email")}
                  error={errors.email?.message}
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Preferred Date"
                  type="date"
                  {...register("preferredDate")}
                  error={errors.preferredDate?.message}
                  required
                />
                <Select
                  label="Preferred Time Slot"
                  options={[
                    { label: "11:00 AM - 1:00 PM", value: "11:00 AM - 1:00 PM" },
                    { label: "1:00 PM - 3:00 PM", value: "1:00 PM - 3:00 PM" },
                    { label: "3:00 PM - 5:00 PM", value: "3:00 PM - 5:00 PM" },
                    { label: "5:00 PM - 7:30 PM", value: "5:00 PM - 7:30 PM" },
                  ]}
                  {...register("preferredTime")}
                  error={errors.preferredTime?.message}
                />
              </div>

              <Select
                label="Jewellery Category of Interest"
                options={[
                  { label: "Bridal Jewellery Suite", value: "Bridal Jewellery Suite" },
                  { label: "Antique Temple Necklaces", value: "Antique Temple Necklaces" },
                  { label: "GIA Certified Solitaire Diamond Rings", value: "GIA Certified Solitaire Diamond Rings" },
                  { label: "22K Gold Kadas & Bangles", value: "22K Gold Kadas & Bangles" },
                  { label: "Custom Bespoke Order", value: "Custom Bespoke Order" },
                ]}
                {...register("interestCategory")}
                error={errors.interestCategory?.message}
              />

              <Textarea
                label="Special Requests or Design Notes"
                placeholder="Specify design requirements, weight preferences, or stone preferences..."
                rows={3}
                {...register("notes")}
              />

              <Button
                type="submit"
                variant="gold"
                size="lg"
                className="w-full"
                isLoading={isSubmitting}
                rightIcon={<Send className="w-4 h-4" />}
              >
                Confirm Appointment Slot
              </Button>
            </form>
          )}
        </div>
      </div>

      {/* FAQ Accordion */}
      <section className="pt-8 border-t border-gray-200 space-y-6">
        <h3 className="font-serif font-bold text-2xl text-[#1E1E1E]">Frequently Asked Questions</h3>
        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = activeFaq === idx;
            return (
              <div key={idx} className="border border-gray-200 bg-white">
                <button
                  onClick={() => setActiveFaq(isOpen ? null : idx)}
                  className="w-full p-4 flex items-center justify-between text-left font-serif font-bold text-sm text-[#1E1E1E] hover:bg-[#FAF9F6]"
                >
                  <span>{faq.q}</span>
                  {isOpen ? <ChevronUp className="w-4 h-4 text-[#D4AF37]" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
                </button>
                {isOpen && (
                  <div className="p-4 pt-0 text-xs text-gray-600 border-t border-gray-100 bg-[#FAF9F6] leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
