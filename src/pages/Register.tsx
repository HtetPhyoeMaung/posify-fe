import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Eye, EyeOff, Loader2, Store } from "lucide-react";
import { sessionService } from "@/lib/session";
import { themeService, Theme } from "@/lib/theme";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface FormData {
  businessName: string;
  ownerName: string;
  phoneNumber: string;
  password: string;
  confirmPassword: string;
  businessType: string;
}

interface FormErrors {
  businessName?: string;
  ownerName?: string;
  phoneNumber?: string;
  password?: string;
  confirmPassword?: string;
  businessType?: string;
}

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<FormData>({
    businessName: "",
    ownerName: "",
    phoneNumber: "",
    password: "",
    confirmPassword: "",
    businessType: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [themeConfig, setThemeConfig] = useState(() => {
    // Default to simple theme if no theme is set
    const currentTheme = themeService.getTheme();
    return themeService.getThemeConfig();
  });

  // Background images from public/register folder
  const backgroundImages = [
    "/register/convenience-stor.webp",
    "/register/grilled-pork-sold-by-night-market-vendor-generated-by-ai.jpg",
    "/register/POS.jpg",
    "/register/report.jpg",
    "/register/restaurant-checkout.jpg",
    "/register/street-food-man.jpg",
    "/register/street-food.jpg",
  ];

  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Cycle through background images
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % backgroundImages.length);
    }, 5000); // Change image every 5 seconds

    return () => clearInterval(interval);
  }, [backgroundImages.length]);

  // Listen for theme changes
  useEffect(() => {
    const handleThemeChange = (e: CustomEvent<Theme>) => {
      setThemeConfig(themeService.getThemeConfig());
    };
    window.addEventListener("themechange", handleThemeChange as EventListener);
    return () => {
      window.removeEventListener("themechange", handleThemeChange as EventListener);
    };
  }, []);

  // Redirect to home if user already has a session
  useEffect(() => {
    if (sessionService.hasSession()) {
      navigate("/", { replace: true });
    }
  }, [navigate]);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.businessName.trim()) {
      newErrors.businessName = "Business name is required";
    }

    if (!formData.ownerName.trim()) {
      newErrors.ownerName = "Owner name is required";
    }

    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = "Phone number is required";
    } else if (!/^[\d\s\-\+\(\)]+$/.test(formData.phoneNumber)) {
      newErrors.phoneNumber = "Please enter a valid phone number";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password";
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    if (!formData.businessType) {
      newErrors.businessType = "Business type is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Save session (simulation - will be replaced with API call later)
    sessionService.createSession({
      businessName: formData.businessName,
      ownerName: formData.ownerName,
      phoneNumber: formData.phoneNumber,
      businessType: formData.businessType,
    });

    console.log("Registration Form Data:", {
      businessName: formData.businessName,
      ownerName: formData.ownerName,
      phoneNumber: formData.phoneNumber,
      businessType: formData.businessType,
      password: "***hidden***",
    });

    setIsSubmitting(false);

    // Redirect to home page after successful registration
    navigate("/", { replace: true });
  };

  const handleChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center p-4 overflow-hidden">
      {/* Background Images from public/register folder */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-opacity duration-1000"
        style={{
          backgroundImage: `url(${backgroundImages[currentImageIndex]})`,
        }}
      >
        {/* Theme-based Overlay */}
        <div className={`absolute inset-0 bg-gradient-to-br ${themeConfig.colors.overlay}`}>
          {/* Secondary Gradient Layer - Theme based */}
          <div className={`absolute inset-0 bg-gradient-to-tr ${themeConfig.colors.overlaySecondary}`} />
        
        {/* Animated Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255, 255, 255, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px',
          }}
        />
        
        {/* Theme-based Geometric Shapes */}
        <div className="absolute top-0 left-0 w-full h-full">
          <div className={`absolute top-20 -left-20 w-96 h-96 ${themeConfig.colors.shape1} rounded-full blur-3xl`} />
          <div className={`absolute bottom-20 -right-20 w-80 h-80 ${themeConfig.colors.shape2} rounded-full blur-3xl`} />
          <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 ${themeConfig.colors.shape3} rounded-full blur-3xl`} />
        </div>

        {/* Abstract Geometric Patterns (Professional) */}
        <div className="absolute inset-0 opacity-5">
          {/* Hexagon Pattern */}
          <div className="absolute top-10 left-10 w-32 h-32">
            <svg viewBox="0 0 100 100" className="w-full h-full text-white">
              <polygon points="50,5 90,25 90,75 50,95 10,75 10,25" fill="currentColor" opacity="0.3" />
            </svg>
          </div>
          {/* Diamond Pattern */}
          <div className="absolute top-40 right-20 w-24 h-24 rotate-45">
            <div className="w-full h-full border-2 border-white/30" />
          </div>
          {/* Circle Grid Pattern */}
          <div className="absolute bottom-40 left-20 w-40 h-40">
            <svg viewBox="0 0 100 100" className="w-full h-full text-white">
              <circle cx="20" cy="20" r="8" fill="currentColor" opacity="0.2" />
              <circle cx="50" cy="20" r="8" fill="currentColor" opacity="0.2" />
              <circle cx="80" cy="20" r="8" fill="currentColor" opacity="0.2" />
              <circle cx="20" cy="50" r="8" fill="currentColor" opacity="0.2" />
              <circle cx="50" cy="50" r="8" fill="currentColor" opacity="0.2" />
              <circle cx="80" cy="50" r="8" fill="currentColor" opacity="0.2" />
              <circle cx="20" cy="80" r="8" fill="currentColor" opacity="0.2" />
              <circle cx="50" cy="80" r="8" fill="currentColor" opacity="0.2" />
              <circle cx="80" cy="80" r="8" fill="currentColor" opacity="0.2" />
            </svg>
          </div>
          {/* Line Pattern */}
          <div className="absolute bottom-20 right-40 w-28 h-28">
            <svg viewBox="0 0 100 100" className="w-full h-full text-white">
              <line x1="10" y1="50" x2="90" y2="50" stroke="currentColor" strokeWidth="2" opacity="0.3" />
              <line x1="50" y1="10" x2="50" y2="90" stroke="currentColor" strokeWidth="2" opacity="0.3" />
              <line x1="20" y1="20" x2="80" y2="80" stroke="currentColor" strokeWidth="1.5" opacity="0.2" />
              <line x1="80" y1="20" x2="20" y2="80" stroke="currentColor" strokeWidth="1.5" opacity="0.2" />
            </svg>
          </div>
          {/* Triangle Pattern */}
          <div className="absolute top-1/4 left-1/3 w-20 h-20">
            <svg viewBox="0 0 100 100" className="w-full h-full text-white">
              <polygon points="50,10 90,90 10,90" fill="currentColor" opacity="0.25" />
            </svg>
          </div>
          {/* Wave Pattern */}
          <div className="absolute bottom-1/4 right-1/3 w-36 h-36">
            <svg viewBox="0 0 100 100" className="w-full h-full text-white">
              <path d="M0,50 Q25,20 50,50 T100,50" stroke="currentColor" strokeWidth="2" fill="none" opacity="0.2" />
              <path d="M0,50 Q25,80 50,50 T100,50" stroke="currentColor" strokeWidth="2" fill="none" opacity="0.2" />
            </svg>
          </div>
        </div>

        {/* Theme-based Shimmer Effect */}
        <div className={`absolute inset-0 bg-gradient-to-r from-transparent ${themeConfig.colors.shimmer} to-transparent -skew-x-12 animate-shimmer`} />
        </div>
      </div>

      {/* Layout: Animations on left (tablet/web), Form on right (tablet/web) or centered (mobile) */}
      <div className="w-full max-w-7xl mx-auto grid md:grid-cols-2 gap-8 items-center relative z-10">
        {/* Left Side - Animations (hidden on mobile, visible on tablet/web) */}
        <div className="hidden md:flex flex-col items-center justify-center space-y-8">
          {/* Animated Logo/Icon */}
          <div className="relative">
            <div className={`rounded-full ${themeConfig.colors.primary} p-8 ring-8 ring-white/20 backdrop-blur-sm shadow-2xl animate-pulse`}>
              <Store className="h-16 w-16 text-white" />
            </div>
            <div className={`absolute inset-0 rounded-full ${themeConfig.colors.primary} opacity-50 blur-2xl animate-ping`} style={{ animationDelay: '0.5s' }} />
          </div>
          
          {/* Animated Text */}
          <div className="text-center space-y-4">
            <h2 className="text-4xl font-bold text-white drop-shadow-lg animate-fade-in">
              Welcome to POSify
            </h2>
            <p className="text-xl text-white/80 drop-shadow">
              Register your business and get started
            </p>
          </div>

          {/* Floating Geometric Shapes */}
          <div className="relative w-full h-64">
            <div className={`absolute top-10 left-10 w-20 h-20 ${themeConfig.colors.shape1} rounded-lg rotate-45 animate-bounce`} style={{ animationDuration: '3s' }} />
            <div className={`absolute top-32 right-16 w-16 h-16 ${themeConfig.colors.shape2} rounded-full animate-bounce`} style={{ animationDuration: '2s', animationDelay: '0.5s' }} />
            <div className={`absolute bottom-10 left-1/4 w-24 h-24 ${themeConfig.colors.shape3} rounded-full animate-bounce`} style={{ animationDuration: '2.5s', animationDelay: '1s' }} />
            <div className={`absolute bottom-20 right-10 w-12 h-12 ${themeConfig.colors.shape1} rounded-lg rotate-12 animate-bounce`} style={{ animationDuration: '3.5s', animationDelay: '1.5s' }} />
          </div>
        </div>

        {/* Right Side - Form (full width on mobile, half on tablet/web) */}
        <Card className="w-full max-w-md mx-auto md:mx-0 shadow-2xl backdrop-blur-xl bg-white/10 dark:bg-black/20 border border-white/20 dark:border-white/10 rounded-2xl overflow-hidden">
        {/* Glass Card Inner Glow */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent pointer-events-none" />
        
        {/* Glass Card Border Glow */}
        <div className={`absolute inset-0 rounded-2xl ${themeConfig.colors.primary} opacity-30 blur-xl -z-10`} />
        <CardHeader className="space-y-4 text-center relative z-10">
          {/* Logo - only show on mobile, hidden on tablet/web (shown in left panel) */}
          <div className="flex justify-center md:hidden">
            <div className={`rounded-full ${themeConfig.colors.primary} p-4 ring-4 ring-white/20 backdrop-blur-sm shadow-lg`}>
              <Store className="h-8 w-8 text-white" />
            </div>
          </div>
          <CardTitle className="text-3xl font-bold tracking-tight text-white drop-shadow-lg">
            Register Your Business
          </CardTitle>
          <CardDescription className="text-base text-white/90 drop-shadow">
            Create your account and start managing your business today
          </CardDescription>
        </CardHeader>
        <CardContent className="relative z-10">
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Business Name */}
            <div className="space-y-2">
              <Label htmlFor="businessName" className="text-white/90 font-medium">
                Business Name <span className="text-red-400">*</span>
              </Label>
              <Input
                id="businessName"
                type="text"
                placeholder="Enter your business name"
                value={formData.businessName}
                onChange={(e) => handleChange("businessName", e.target.value)}
                className={`backdrop-blur-sm bg-white/20 dark:bg-black/30 border-white/30 text-white placeholder:text-white/60 focus:bg-white/30 focus:border-white/50 ${errors.businessName ? "border-red-400" : ""}`}
              />
              {errors.businessName && (
                <p className="text-sm text-red-300">{errors.businessName}</p>
              )}
            </div>

            {/* Owner Name */}
            <div className="space-y-2">
              <Label htmlFor="ownerName" className="text-white/90 font-medium">
                Owner Name <span className="text-red-400">*</span>
              </Label>
              <Input
                id="ownerName"
                type="text"
                placeholder="Enter owner's full name"
                value={formData.ownerName}
                onChange={(e) => handleChange("ownerName", e.target.value)}
                className={`backdrop-blur-sm bg-white/20 dark:bg-black/30 border-white/30 text-white placeholder:text-white/60 focus:bg-white/30 focus:border-white/50 ${errors.ownerName ? "border-red-400" : ""}`}
              />
              {errors.ownerName && (
                <p className="text-sm text-red-300">{errors.ownerName}</p>
              )}
            </div>

            {/* Phone Number */}
            <div className="space-y-2">
              <Label htmlFor="phoneNumber" className="text-white/90 font-medium">
                Phone Number <span className="text-red-400">*</span>
              </Label>
              <Input
                id="phoneNumber"
                type="tel"
                placeholder="Enter phone number"
                value={formData.phoneNumber}
                onChange={(e) => handleChange("phoneNumber", e.target.value)}
                className={`backdrop-blur-sm bg-white/20 dark:bg-black/30 border-white/30 text-white placeholder:text-white/60 focus:bg-white/30 focus:border-white/50 ${errors.phoneNumber ? "border-red-400" : ""}`}
              />
              {errors.phoneNumber && (
                <p className="text-sm text-red-300">{errors.phoneNumber}</p>
              )}
            </div>

            {/* Business Type */}
            <div className="space-y-2">
              <Label htmlFor="businessType" className="text-white/90 font-medium">
                Business Type <span className="text-red-400">*</span>
              </Label>
              <Select
                value={formData.businessType}
                onValueChange={(value) => handleChange("businessType", value)}
              >
                <SelectTrigger
                  id="businessType"
                  className={`backdrop-blur-sm bg-white/20 dark:bg-black/30 border-white/30 text-white placeholder:text-white/60 focus:bg-white/30 focus:border-white/50 ${errors.businessType ? "border-red-400" : ""}`}
                >
                  <SelectValue placeholder="Select business type" className="text-white" />
                </SelectTrigger>
                <SelectContent className="backdrop-blur-xl bg-white/20 dark:bg-black/40 border-white/30 text-white">
                  <SelectItem value="Service" className="text-white focus:bg-white/20">Service</SelectItem>
                  <SelectItem value="Mini Store" className="text-white focus:bg-white/20">Mini Store</SelectItem>
                  <SelectItem value="F&B" className="text-white focus:bg-white/20">F&B</SelectItem>
                </SelectContent>
              </Select>
              {errors.businessType && (
                <p className="text-sm text-red-300">{errors.businessType}</p>
              )}
            </div>

            {/* Password */}
            <div className="space-y-2">
              <Label htmlFor="password" className="text-white/90 font-medium">
                Password <span className="text-red-400">*</span>
              </Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter password"
                  value={formData.password}
                  onChange={(e) => handleChange("password", e.target.value)}
                  className={`backdrop-blur-sm bg-white/20 dark:bg-black/30 border-white/30 text-white placeholder:text-white/60 focus:bg-white/30 focus:border-white/50 pr-10 ${errors.password ? "border-red-400" : ""}`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-white/70 hover:text-white transition-colors"
                  tabIndex={-1}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
              {errors.password && (
                <p className="text-sm text-red-300">{errors.password}</p>
              )}
            </div>

            {/* Confirm Password */}
            <div className="space-y-2">
              <Label htmlFor="confirmPassword" className="text-white/90 font-medium">
                Confirm Password <span className="text-red-400">*</span>
              </Label>
              <div className="relative">
                <Input
                  id="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm your password"
                  value={formData.confirmPassword}
                  onChange={(e) => handleChange("confirmPassword", e.target.value)}
                  className={`backdrop-blur-sm bg-white/20 dark:bg-black/30 border-white/30 text-white placeholder:text-white/60 focus:bg-white/30 focus:border-white/50 pr-10 ${errors.confirmPassword ? "border-red-400" : ""}`}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-white/70 hover:text-white transition-colors"
                  tabIndex={-1}
                >
                  {showConfirmPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
              {errors.confirmPassword && (
                <p className="text-sm text-red-300">{errors.confirmPassword}</p>
              )}
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              className={`w-full h-11 text-base font-semibold ${themeConfig.colors.primary} ${themeConfig.colors.primaryHover} text-white border ${themeConfig.colors.border} shadow-lg backdrop-blur-sm`}
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Registering...
                </>
              ) : (
                "Register"
              )}
            </Button>
          </form>
          
          {/* Switch to Login */}
          <div className="mt-6 text-center">
            <p className="text-sm text-white/70">
              Already have an account?{" "}
              <Link 
                to="/login" 
                className="font-semibold text-white hover:underline"
              >
                Login here
              </Link>
            </p>
          </div>
        </CardContent>
      </Card>
      </div>
    </div>
  );
};

export default Register;

