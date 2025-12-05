import { Check, Crown, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import BottomNav from "@/components/BottomNav";
import { toast } from "@/hooks/use-toast";

const Subscription = () => {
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
    <div className="min-h-screen pb-20 bg-background">
      {/* Header */}
      <header className="bg-gradient-to-r from-premium/20 to-warning/20 border-b border-premium/30">
        <div className="max-w-7xl mx-auto px-4 py-8 text-center">
          <div className="flex justify-center mb-3">
            <Crown className="h-12 w-12 text-premium" />
          </div>
          <h1 className="text-3xl font-bold text-card-foreground mb-2">
            Choose Your Plan
          </h1>
          <p className="text-muted-foreground">
            Unlock powerful features to grow your business
          </p>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        <Tabs defaultValue="monthly" className="w-full mb-8">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-8">
            <TabsTrigger value="monthly">Monthly</TabsTrigger>
            <TabsTrigger value="yearly">
              Yearly
              <Badge className="ml-2 bg-success text-success-foreground">Save 20%</Badge>
            </TabsTrigger>
          </TabsList>

          {["monthly", "yearly"].map((interval) => (
            <TabsContent key={interval} value={interval}>
              <div className="grid md:grid-cols-2 gap-6">
                {/* Free Plan */}
                <Card className="p-8 border-2 border-border">
                  <div className="text-center mb-6">
                    <h2 className="text-2xl font-bold text-card-foreground mb-2">
                      Free Plan
                    </h2>
                    <div className="mb-4">
                      <span className="text-4xl font-bold text-card-foreground">$0</span>
                      <span className="text-muted-foreground">/{interval === "monthly" ? "mo" : "yr"}</span>
                    </div>
                    <Button variant="outline" className="w-full" disabled>
                      Current Plan
                    </Button>
                  </div>

                  <div className="space-y-3">
                    {freePlanFeatures.map((feature) => (
                      <div key={feature} className="flex items-start gap-2">
                        <Check className="h-5 w-5 text-success mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-card-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                </Card>

                {/* Premium Plan */}
                <Card className="p-8 border-4 border-premium bg-gradient-to-br from-premium/5 to-warning/5 relative overflow-hidden">
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-premium text-premium-foreground">
                      <Zap className="h-3 w-3 mr-1" />
                      Popular
                    </Badge>
                  </div>

                  <div className="text-center mb-6">
                    <h2 className="text-2xl font-bold text-card-foreground mb-2">
                      Premium Plan
                    </h2>
                    <div className="mb-4">
                      <span className="text-4xl font-bold text-premium">
                        ${interval === "monthly" ? "29" : "279"}
                      </span>
                      <span className="text-muted-foreground">
                        /{interval === "monthly" ? "mo" : "yr"}
                      </span>
                      {interval === "yearly" && (
                        <p className="text-sm text-success mt-1">
                          Save $69/year
                        </p>
                      )}
                    </div>
                    <Button
                      onClick={() => handleSubscribe("Premium", interval)}
                      className="w-full bg-premium hover:bg-premium/90 text-premium-foreground"
                    >
                      Upgrade to Premium
                    </Button>
                  </div>

                  <div className="space-y-3">
                    {premiumFeatures.map((feature) => (
                      <div key={feature} className="flex items-start gap-2">
                        <Check className="h-5 w-5 text-premium mt-0.5 flex-shrink-0" />
                        <span className="text-sm font-medium text-card-foreground">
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
        <Card className="p-6 bg-muted/50 text-center">
          <p className="text-sm text-muted-foreground">
            All plans include free updates • Cancel anytime • 14-day money-back guarantee
          </p>
        </Card>
      </main>

      <BottomNav />
    </div>
  );
};

export default Subscription;
