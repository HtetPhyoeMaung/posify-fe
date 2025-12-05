import { Plus, Crown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import BottomNav from "@/components/BottomNav";

interface StaffMember {
  id: number;
  name: string;
  email: string;
  role: "Owner" | "Staff";
  active: boolean;
  ordersHandled: number;
  salesGenerated: number;
}

const Staff = () => {
  const staffMembers: StaffMember[] = [
    {
      id: 1,
      name: "John Doe",
      email: "john@restaurant.com",
      role: "Owner",
      active: true,
      ordersHandled: 145,
      salesGenerated: 3245.50,
    },
    {
      id: 2,
      name: "Jane Smith",
      email: "jane@restaurant.com",
      role: "Staff",
      active: true,
      ordersHandled: 98,
      salesGenerated: 2187.25,
    },
    {
      id: 3,
      name: "Mike Johnson",
      email: "mike@restaurant.com",
      role: "Staff",
      active: false,
      ordersHandled: 67,
      salesGenerated: 1543.00,
    },
  ];

  return (
    <div className="min-h-screen pb-20 bg-background">
      {/* Header with Premium Badge */}
      <header className="bg-gradient-to-r from-premium/10 to-warning/10 border-b border-premium/20">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center gap-2 mb-2">
            <Crown className="h-6 w-6 text-premium" />
            <Badge className="bg-premium text-premium-foreground">Premium Feature</Badge>
          </div>
          <h1 className="text-2xl font-bold text-card-foreground">Staff Management</h1>
          <p className="text-sm text-muted-foreground">
            Manage your team and track performance
          </p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6">
        {/* Staff List */}
        <div className="space-y-4">
          {staffMembers.map((member) => (
            <Card key={member.id} className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-lg text-card-foreground">
                      {member.name}
                    </h3>
                    <Badge variant={member.role === "Owner" ? "default" : "secondary"}>
                      {member.role}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{member.email}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">
                    {member.active ? "Active" : "Inactive"}
                  </span>
                  <Switch checked={member.active} />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
                <div>
                  <p className="text-sm text-muted-foreground">Orders Handled</p>
                  <p className="text-xl font-bold text-card-foreground">
                    {member.ordersHandled}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Sales Generated</p>
                  <p className="text-xl font-bold text-primary">
                    ${member.salesGenerated.toFixed(2)}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Performance Summary */}
        <Card className="p-6 mt-6 bg-gradient-to-br from-primary/5 to-info/5">
          <h3 className="text-lg font-semibold mb-4 text-card-foreground">
            Team Performance
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Total Staff</p>
              <p className="text-2xl font-bold text-card-foreground">
                {staffMembers.length}
              </p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Active Members</p>
              <p className="text-2xl font-bold text-success">
                {staffMembers.filter((m) => m.active).length}
              </p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Orders</p>
              <p className="text-2xl font-bold text-card-foreground">
                {staffMembers.reduce((sum, m) => sum + m.ordersHandled, 0)}
              </p>
            </div>
          </div>
        </Card>
      </main>

      {/* Floating Add Button */}
      <Button
        className="fixed bottom-24 right-6 h-14 w-14 rounded-full shadow-lg bg-premium hover:bg-premium/90 z-40"
        size="icon"
      >
        <Plus className="h-6 w-6" />
      </Button>

      <BottomNav />
    </div>
  );
};

export default Staff;
