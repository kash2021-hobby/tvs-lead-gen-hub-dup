import { useState } from "react";
import tvsLogo from "@/assets/tvs-logo.png";
import { Phone, ChevronDown, MapPin, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

const BIKE_OPTIONS = [
  "TVS Jupiter 110",
  "TVS Ntorq 125",
  "TVS Ntorq 150",
  "TVS Apache 160",
  "TVS Ronin 250",
  "TVS Raider 125",
];

const PURCHASE_TIMELINE = [
  { value: "christmas", label: "Within the Christmas Offer" },
  { value: "newyear", label: "Within New Year" },
  { value: "enquiring", label: "Just enquiring for now" },
];

const Index = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    bike: "",
    timeline: "",
    fullName: "",
    phone: "",
    postCode: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.bike || !formData.timeline || !formData.fullName || !formData.phone) {
      toast({
        title: "Please fill all required fields",
        description: "Bike selection, timeline, name, and phone are required.",
        variant: "destructive",
      });
      return;
    }

    if (!/^\d{10}$/.test(formData.phone)) {
      toast({
        title: "Invalid phone number",
        description: "Please enter a valid 10-digit mobile number.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    
    // Construct WhatsApp message with form data
    const message = `*New TVS Enquiry*
    
*Bike Model:* ${formData.bike}
*Purchase Timeline:* ${formData.timeline}
*Name:* ${formData.fullName}
*Phone:* ${formData.phone}
*Post Code:* ${formData.postCode || 'Not provided'}`;

    // WhatsApp number (Indian format: 91 + number without spaces)
    const whatsappNumber = "916001454201";
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    
    // Open WhatsApp in new tab
    window.open(whatsappUrl, '_blank');
    
    toast({
      title: "Redirecting to WhatsApp",
      description: "Please send the message to complete your enquiry.",
    });
    
    setIsSubmitting(false);
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, "").slice(0, 10);
    setFormData({ ...formData, phone: value });
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-40">
        <div className="container py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src={tvsLogo} alt="TVS Logo" className="h-8 w-auto" />
            <div>
              <h1 className="font-bold text-foreground text-sm">TVS Hojai, M/s S.D Auto</h1>
              <p className="text-xs text-muted-foreground">Authorized Dealer</p>
            </div>
          </div>
        </div>
      </header>

      <main className="container py-6 space-y-6">
        {/* Hero Section */}
        <section className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-accent/10 text-accent px-3 py-1.5 rounded-full text-xs font-medium mb-4">
            <span className="w-2 h-2 bg-accent rounded-full animate-pulse-soft"></span>
            Limited Time Offers
          </div>
          <h2 className="text-2xl font-bold text-foreground mb-2">
            Enquiry for TVS 2-Wheelers
          </h2>
          <p className="text-muted-foreground text-sm">
            Your enquiry will be sent directly to the showroom team.
          </p>
        </section>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Section 1: Bike Selection */}
          <div className="form-section">
            <h3 className="section-title">Select Your Bike</h3>
            <p className="section-description">
              Choose from our popular TVS models
            </p>

            <div className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="bike" className="text-sm font-medium">
                  Which is the bike you want to buy? <span className="text-accent">*</span>
                </Label>
                <Select
                  value={formData.bike}
                  onValueChange={(value) => setFormData({ ...formData, bike: value })}
                >
                  <SelectTrigger id="bike" className="h-12 bg-background">
                    <SelectValue placeholder="Select a bike model" />
                  </SelectTrigger>
                  <SelectContent className="bg-card">
                    {BIKE_OPTIONS.map((bike) => (
                      <SelectItem key={bike} value={bike} className="py-3">
                        {bike}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-3">
                <Label className="text-sm font-medium">
                  How soon are you expected to purchase? <span className="text-accent">*</span>
                </Label>
                <RadioGroup
                  value={formData.timeline}
                  onValueChange={(value) => setFormData({ ...formData, timeline: value })}
                  className="space-y-3"
                >
                  {PURCHASE_TIMELINE.map((option) => (
                    <label
                      key={option.value}
                      className={`flex items-center gap-3 p-4 rounded-lg border cursor-pointer transition-all ${
                        formData.timeline === option.value
                          ? "border-primary bg-primary/5"
                          : "border-border bg-background hover:border-primary/50"
                      }`}
                    >
                      <RadioGroupItem value={option.value} id={option.value} />
                      <span className="text-sm font-medium">{option.label}</span>
                    </label>
                  ))}
                </RadioGroup>
              </div>
            </div>
          </div>

          {/* Section 2: Contact Information */}
          <div className="form-section">
            <h3 className="section-title">Contact Information</h3>
            <p className="section-description">
              Thanks for the information provided. Please share your contact details below.
            </p>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="fullName" className="text-sm font-medium">
                  Full Name <span className="text-accent">*</span>
                </Label>
                <Input
                  id="fullName"
                  type="text"
                  placeholder="Enter your full name"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="h-12 bg-background"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone" className="text-sm font-medium">
                  Phone Number <span className="text-accent">*</span>
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="Enter your mobile number"
                  value={formData.phone}
                  onChange={handlePhoneChange}
                  className="h-12 bg-background"
                  inputMode="numeric"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="postCode" className="text-sm font-medium flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-muted-foreground" />
                  Post Code
                </Label>
                <Input
                  id="postCode"
                  type="text"
                  placeholder="Enter your area pin code"
                  value={formData.postCode}
                  onChange={(e) => setFormData({ ...formData, postCode: e.target.value.replace(/\D/g, "").slice(0, 6) })}
                  className="h-12 bg-background"
                  inputMode="numeric"
                />
              </div>
            </div>

            <Button
              type="submit"
              className="w-full mt-6"
              size="lg"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Submitting..." : "Submit Enquiry"}
            </Button>
          </div>

          {/* Section 3: Call CTA */}
          <div className="form-section text-center">
            <h3 className="section-title">You can directly call us to know more</h3>
            <p className="section-description">
              Click on the blue button below to speak with our showroom team instantly.
            </p>
            <a href="tel:+916001454201" className="block">
              <Button variant="call" size="lg" className="w-full" type="button">
                <Phone className="w-5 h-5" />
                Call Us Now
              </Button>
            </a>
          </div>
        </form>

        {/* Trust Badge */}
        <div className="flex items-center justify-center gap-2 text-muted-foreground text-xs">
          <Shield className="w-4 h-4" />
          <span>Your information is secure and confidential</span>
        </div>
      </main>

      {/* Sticky Call Button */}
      <div className="sticky-bottom md:hidden">
        <a href="tel:+916001454201" className="block">
          <Button variant="call" size="lg" className="w-full animate-pulse-soft">
            <Phone className="w-5 h-5" />
            📞 Call Us Now
          </Button>
        </a>
      </div>

      {/* Footer */}
      <footer className="border-t border-border mt-8 pb-24 md:pb-8">
        <div className="container py-6">
          <div className="flex flex-col items-center gap-4 text-center">
            <a
              href="#"
              className="text-sm text-primary hover:underline"
              onClick={(e) => {
                e.preventDefault();
                toast({
                  title: "Privacy Policy",
                  description: "Privacy policy page would open here.",
                });
              }}
            >
              Privacy Policy
            </a>
            <div className="flex items-center gap-2">
              <img src={tvsLogo} alt="TVS Logo" className="h-6 w-auto" />
              <p className="text-xs text-muted-foreground">
                © TVS Hojai, M/s S.D Auto. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
