import { useState, useEffect } from "react";
import { Check, Crown, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import BottomNav from "@/components/BottomNav";
import { toast } from "@/hooks/use-toast";
import { themeService, Theme } from "@/lib/theme";

const Subscription = () => {
  const [themeConfig, setThemeConfig] = useState(() => themeService.getThemeConfig());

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

  const freePlanFeatures = [
    "Offline POS system",
    "Basic table management",
    "Product catalog",
    "Order taking",
    "Ad-supported history",
    "Limited to 10 tables",
  ];

  const premiumFeatures = [
    "Everything in Free",
    "Unlimited tables",
    "Multi-device sync",
    "Staff accounts & permissions",
    "Advanced analytics",
    "No advertisements",
    "Priority support",
    "Custom branding",
  ];

  const handleSubscribe = (plan: string, interval: string) => {
    toast({
      title: "Subscription",
      description: `Opening checkout for ${plan} (${interval})`,
    });
  };

  return (
    <div className="min-h-screen pb-20 relative overflow-hidden">
      {/* Premium Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(/preminum.jpg)',
        }}
      >
        {/* Dark Overlay for better contrast - Theme based */}
        <div className={`absolute inset-0 bg-gradient-to-br ${themeConfig.colors.overlay}`} />
        
        {/* Subtle Color Gradient Overlay - Theme based */}
        <div className={`absolute inset-0 bg-gradient-to-tr ${themeConfig.colors.overlaySecondary}`} />
      </div>
      
      {/* Animated Color Accents */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Animated Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255, 255, 255, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px',
          }}
        />
        
        {/* Mixed Color Geometric Shapes - Subtle */}
        <div className="absolute top-0 left-0 w-full h-full">
          <div className={`absolute top-20 -left-20 w-96 h-96 ${themeConfig.colors.shape1} rounded-full blur-3xl`} />
          <div className={`absolute bottom-20 -right-20 w-80 h-80 ${themeConfig.colors.shape2} rounded-full blur-3xl`} />
          <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 ${themeConfig.colors.shape3} rounded-full blur-3xl`} />
        </div>

        {/* Very subtle shimmer effect - Theme based */}
        <div className={`absolute inset-0 bg-gradient-to-r from-transparent ${themeConfig.colors.shimmer} to-transparent -skew-x-12 animate-shimmer`} />
      </div>

      {/* Glass Header */}
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-white/10 dark:bg-black/20 border-b border-white/20 dark:border-white/10 relative">
        {/* Glass inner glow */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 py-8 text-center relative z-10">
          <div className="flex justify-center mb-3">
            <div className="rounded-full bg-gradient-to-br from-yellow-500/30 via-orange-500/30 to-yellow-500/30 p-3 ring-2 ring-yellow-500/20 backdrop-blur-sm">
              <Crown className="h-12 w-12 text-yellow-400" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-white drop-shadow-lg mb-2">
            Choose Your Plan
          </h1>
          <p className="text-white/80 drop-shadow">
            Unlock powerful features to grow your business
          </p>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8 relative z-10">
        <Tabs defaultValue="monthly" className="w-full mb-8">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-8 backdrop-blur-sm bg-white/10 border border-white/20">
            <TabsTrigger value="monthly" className="text-white data-[state=active]:bg-white/20 data-[state=active]:text-white">Monthly</TabsTrigger>
            <TabsTrigger value="yearly" className="text-white data-[state=active]:bg-white/20 data-[state=active]:text-white">
              Yearly
              <Badge className="ml-2 bg-green-500/80 text-white">Save 20%</Badge>
            </TabsTrigger>
          </TabsList>

          {["monthly", "yearly"].map((interval) => (
            <TabsContent key={interval} value={interval}>
              <div className="grid md:grid-cols-2 gap-6">
                {/* Free Plan */}
                <Card className="p-8 backdrop-blur-xl bg-white/10 dark:bg-black/20 border-2 border-white/20 dark:border-white/10 rounded-2xl overflow-hidden relative shadow-2xl">
                  {/* Glass inner glow */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent pointer-events-none rounded-lg" />
                  <div className="text-center mb-6 relative z-10">
                    <h2 className="text-2xl font-bold text-white drop-shadow-lg mb-2">
                      Free Plan
                    </h2>
                    <div className="mb-4">
                      <span className="text-4xl font-bold text-white drop-shadow-lg">$0</span>
                      <span className="text-white/70 drop-shadow">/{interval === "monthly" ? "mo" : "yr"}</span>
                    </div>
                    <Button 
                      variant="outline" 
                      className="w-full backdrop-blur-sm bg-white/10 hover:bg-white/20 border border-white/20 text-white" 
                      disabled
                    >
                      Current Plan
                    </Button>
                  </div>

                  <div className="space-y-3 relative z-10">
                    {freePlanFeatures.map((feature) => (
                      <div key={feature} className="flex items-start gap-2">
                        <Check className="h-5 w-5 text-green-400 mt-0.5 flex-shrink-0 drop-shadow" />
                        <span className="text-sm text-white drop-shadow">{feature}</span>
                      </div>
                    ))}
                  </div>
                </Card>

                {/* Premium Plan */}
                <Card className="p-8 backdrop-blur-xl bg-white/10 dark:bg-black/20 border-4 border-yellow-500/50 rounded-2xl overflow-hidden relative shadow-2xl">
                  {/* Premium glow effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/20 via-orange-500/20 to-yellow-500/20 pointer-events-none rounded-lg" />
                  {/* Glass inner glow */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent pointer-events-none rounded-lg" />
                  
                  <div className="absolute top-4 right-4 z-10">
                    <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white border-0">
                      <Zap className="h-3 w-3 mr-1" />
                      Popular
                    </Badge>
                  </div>

                  <div className="text-center mb-6 relative z-10">
                    <h2 className="text-2xl font-bold text-white drop-shadow-lg mb-2">
                      Premium Plan
                    </h2>
                    <div className="mb-4">
                      <span className="text-4xl font-bold text-yellow-400 drop-shadow-lg">
                        ${interval === "monthly" ? "29" : "279"}
                      </span>
                      <span className="text-white/70 drop-shadow">
                        /{interval === "monthly" ? "mo" : "yr"}
                      </span>
                      {interval === "yearly" && (
                        <p className="text-sm text-green-400 mt-1 drop-shadow">
                          Save $69/year
                        </p>
                      )}
                    </div>
                    <Button
                      onClick={() => handleSubscribe("Premium", interval)}
                      className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white border-0"
                    >
                      Upgrade to Premium
                    </Button>
                  </div>

                  <div className="space-y-3 relative z-10">
                    {premiumFeatures.map((feature) => (
                      <div key={feature} className="flex items-start gap-2">
                        <Check className="h-5 w-5 text-yellow-400 mt-0.5 flex-shrink-0 drop-shadow" />
                        <span className="text-sm font-medium text-white drop-shadow">
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>
            </TabsContent>
          ))}
        </Tabs>

        {/* Additional Info */}
        <Card className="p-6 backdrop-blur-xl bg-white/10 dark:bg-black/20 border border-white/20 dark:border-white/10 rounded-2xl text-center relative shadow-2xl">
          {/* Glass inner glow */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent pointer-events-none rounded-lg" />
          <p className="text-sm text-white/80 drop-shadow relative z-10">
            All plans include free updates • Cancel anytime • 14-day money-back guarantee
          </p>
        </Card>
      </main>

      <BottomNav />
    </div>
  );
};

export default Subscription;
