import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import { Plus, Copy, Trash2, Download, Upload } from "lucide-react";

interface WeddingClient {
  id: string;
  groomName: string;
  brideName: string;
  weddingDate: string;
  weddingTime: string;
  venueName: string;
  venueAddress: string;
  city: string;
  state: string;
  groomFather: string;
  groomMother: string;
  brideFather: string;
  brideMother: string;
  haldiDate: string;
  haldiTime: string;
  haldiTheme: string;
  mehediDate: string;
  mehediTime: string;
  mehediTheme: string;
  sangeetDate: string;
  sangeetTime: string;
  sangeetTheme: string;
  storyText: string;
  musicUrl: string;
  photo1: string;
  photo2: string;
  photo3: string;
  amountCharged: number;
  paymentStatus: string;
  createdAt: string;
}

const GOOGLE_SHEET_ID = import.meta.env.VITE_GOOGLE_SHEET_ID || "YOUR_SHEET_ID";
const GOOGLE_API_KEY = import.meta.env.VITE_GOOGLE_API_KEY || "YOUR_API_KEY";

export default function AdminDashboard() {
  const [clients, setClients] = useState<WeddingClient[]>([]);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<Partial<WeddingClient>>({
    amountCharged: 2500,
    paymentStatus: "pending",
  });

  // Load clients from localStorage (fallback) or Google Sheets
  useEffect(() => {
    loadClients();
  }, []);

  const loadClients = async () => {
    setLoading(true);
    try {
      // Try to load from localStorage first
      const stored = localStorage.getItem("wedding-clients");
      if (stored) {
        setClients(JSON.parse(stored));
      }
    } catch (error) {
      console.error("Error loading clients:", error);
      toast.error("Failed to load clients");
    } finally {
      setLoading(false);
    }
  };

  const addClient = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.groomName || !formData.brideName || !formData.weddingDate) {
      toast.error("Please fill in required fields");
      return;
    }

    const newClient: WeddingClient = {
      id: Date.now().toString(),
      groomName: formData.groomName || "",
      brideName: formData.brideName || "",
      weddingDate: formData.weddingDate || "",
      weddingTime: formData.weddingTime || "",
      venueName: formData.venueName || "",
      venueAddress: formData.venueAddress || "",
      city: formData.city || "",
      state: formData.state || "",
      groomFather: formData.groomFather || "",
      groomMother: formData.groomMother || "",
      brideFather: formData.brideFather || "",
      brideMother: formData.brideMother || "",
      haldiDate: formData.haldiDate || "",
      haldiTime: formData.haldiTime || "",
      haldiTheme: formData.haldiTheme || "",
      mehediDate: formData.mehediDate || "",
      mehediTime: formData.mehediTime || "",
      mehediTheme: formData.mehediTheme || "",
      sangeetDate: formData.sangeetDate || "",
      sangeetTime: formData.sangeetTime || "",
      sangeetTheme: formData.sangeetTheme || "",
      storyText: formData.storyText || "",
      musicUrl: formData.musicUrl || "",
      photo1: formData.photo1 || "",
      photo2: formData.photo2 || "",
      photo3: formData.photo3 || "",
      amountCharged: formData.amountCharged || 2500,
      paymentStatus: formData.paymentStatus || "pending",
      createdAt: new Date().toISOString(),
    };

    const updatedClients = [...clients, newClient];
    setClients(updatedClients);
    localStorage.setItem("wedding-clients", JSON.stringify(updatedClients));

    const invitationLink = `${window.location.origin}/invitation/${newClient.id}`;
    toast.success(`Client added! Link: ${invitationLink}`);
    
    setFormData({ amountCharged: 2500, paymentStatus: "pending" });
  };

  const deleteClient = (id: string) => {
    const updated = clients.filter(c => c.id !== id);
    setClients(updated);
    localStorage.setItem("wedding-clients", JSON.stringify(updated));
    toast.success("Client deleted");
  };

  const copyLink = (id: string) => {
    const link = `${window.location.origin}/invitation/${id}`;
    navigator.clipboard.writeText(link);
    toast.success("Link copied to clipboard!");
  };

  const totalRevenue = clients.reduce((sum, c) => sum + c.amountCharged, 0);
  const upcomingCount = clients.filter(c => new Date(c.weddingDate) > new Date()).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-cream to-light-gold p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-dark-brown mb-2">💍 Wedding Admin Dashboard</h1>
          <p className="text-gray-600">Manage your wedding invitation clients</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Total Clients</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{clients.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Total Revenue</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">₹{totalRevenue.toLocaleString()}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Upcoming Weddings</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{upcomingCount}</div>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="add" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="add">Add New Client</TabsTrigger>
            <TabsTrigger value="list">All Clients ({clients.length})</TabsTrigger>
          </TabsList>

          {/* Add Client Tab */}
          <TabsContent value="add">
            <Card>
              <CardHeader>
                <CardTitle>Create New Wedding Invitation</CardTitle>
                <CardDescription>Fill in the couple's details to generate their invitation</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={addClient} className="space-y-6">
                  {/* Couple Details */}
                  <div>
                    <h3 className="text-lg font-semibold mb-4">Couple Details</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label>Groom's Name *</Label>
                        <Input
                          placeholder="e.g., Rajesh Kumar"
                          value={formData.groomName || ""}
                          onChange={(e) => setFormData({ ...formData, groomName: e.target.value })}
                          required
                        />
                      </div>
                      <div>
                        <Label>Bride's Name *</Label>
                        <Input
                          placeholder="e.g., Priya Singh"
                          value={formData.brideName || ""}
                          onChange={(e) => setFormData({ ...formData, brideName: e.target.value })}
                          required
                        />
                      </div>
                    </div>
                  </div>

                  {/* Wedding Details */}
                  <div>
                    <h3 className="text-lg font-semibold mb-4">Wedding Details</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label>Wedding Date *</Label>
                        <Input
                          type="date"
                          value={formData.weddingDate || ""}
                          onChange={(e) => setFormData({ ...formData, weddingDate: e.target.value })}
                          required
                        />
                      </div>
                      <div>
                        <Label>Wedding Time</Label>
                        <Input
                          type="time"
                          value={formData.weddingTime || ""}
                          onChange={(e) => setFormData({ ...formData, weddingTime: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label>Venue Name</Label>
                        <Input
                          placeholder="e.g., Grand Banquet Hall"
                          value={formData.venueName || ""}
                          onChange={(e) => setFormData({ ...formData, venueName: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label>Venue Address</Label>
                        <Input
                          placeholder="e.g., Connaught Place, Delhi"
                          value={formData.venueAddress || ""}
                          onChange={(e) => setFormData({ ...formData, venueAddress: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label>City</Label>
                        <Input
                          placeholder="e.g., Delhi"
                          value={formData.city || ""}
                          onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label>State</Label>
                        <Input
                          placeholder="e.g., Delhi"
                          value={formData.state || ""}
                          onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Parents Details */}
                  <div>
                    <h3 className="text-lg font-semibold mb-4">Parents Details</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label>Groom's Father</Label>
                        <Input
                          placeholder="e.g., Mr. Vikram Kumar"
                          value={formData.groomFather || ""}
                          onChange={(e) => setFormData({ ...formData, groomFather: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label>Groom's Mother</Label>
                        <Input
                          placeholder="e.g., Mrs. Sunita Kumar"
                          value={formData.groomMother || ""}
                          onChange={(e) => setFormData({ ...formData, groomMother: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label>Bride's Father</Label>
                        <Input
                          placeholder="e.g., Mr. Arun Singh"
                          value={formData.brideFather || ""}
                          onChange={(e) => setFormData({ ...formData, brideFather: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label>Bride's Mother</Label>
                        <Input
                          placeholder="e.g., Mrs. Neha Singh"
                          value={formData.brideMother || ""}
                          onChange={(e) => setFormData({ ...formData, brideMother: e.target.value })}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Wedding Functions */}
                  <div>
                    <h3 className="text-lg font-semibold mb-4">Wedding Functions</h3>
                    
                    <div className="space-y-4">
                      <div className="border rounded-lg p-4">
                        <h4 className="font-medium mb-3">Haldi</h4>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div>
                            <Label>Date</Label>
                            <Input
                              type="date"
                              value={formData.haldiDate || ""}
                              onChange={(e) => setFormData({ ...formData, haldiDate: e.target.value })}
                            />
                          </div>
                          <div>
                            <Label>Time</Label>
                            <Input
                              type="time"
                              value={formData.haldiTime || ""}
                              onChange={(e) => setFormData({ ...formData, haldiTime: e.target.value })}
                            />
                          </div>
                          <div>
                            <Label>Theme</Label>
                            <Input
                              placeholder="e.g., Golden & Yellow"
                              value={formData.haldiTheme || ""}
                              onChange={(e) => setFormData({ ...formData, haldiTheme: e.target.value })}
                            />
                          </div>
                        </div>
                      </div>

                      <div className="border rounded-lg p-4">
                        <h4 className="font-medium mb-3">Mehendi</h4>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div>
                            <Label>Date</Label>
                            <Input
                              type="date"
                              value={formData.mehediDate || ""}
                              onChange={(e) => setFormData({ ...formData, mehediDate: e.target.value })}
                            />
                          </div>
                          <div>
                            <Label>Time</Label>
                            <Input
                              type="time"
                              value={formData.mehediTime || ""}
                              onChange={(e) => setFormData({ ...formData, mehediTime: e.target.value })}
                            />
                          </div>
                          <div>
                            <Label>Theme</Label>
                            <Input
                              placeholder="e.g., Green & Gold"
                              value={formData.mehediTheme || ""}
                              onChange={(e) => setFormData({ ...formData, mehediTheme: e.target.value })}
                            />
                          </div>
                        </div>
                      </div>

                      <div className="border rounded-lg p-4">
                        <h4 className="font-medium mb-3">Sangeet</h4>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div>
                            <Label>Date</Label>
                            <Input
                              type="date"
                              value={formData.sangeetDate || ""}
                              onChange={(e) => setFormData({ ...formData, sangeetDate: e.target.value })}
                            />
                          </div>
                          <div>
                            <Label>Time</Label>
                            <Input
                              type="time"
                              value={formData.sangeetTime || ""}
                              onChange={(e) => setFormData({ ...formData, sangeetTime: e.target.value })}
                            />
                          </div>
                          <div>
                            <Label>Theme</Label>
                            <Input
                              placeholder="e.g., Red & Gold"
                              value={formData.sangeetTheme || ""}
                              onChange={(e) => setFormData({ ...formData, sangeetTheme: e.target.value })}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Story & Media */}
                  <div>
                    <h3 className="text-lg font-semibold mb-4">Story & Media</h3>
                    <div className="space-y-4">
                      <div>
                        <Label>Our Story (Brief Text)</Label>
                        <Input
                          placeholder="Tell your love story..."
                          value={formData.storyText || ""}
                          onChange={(e) => setFormData({ ...formData, storyText: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label>Background Music URL</Label>
                        <Input
                          type="url"
                          placeholder="https://example.com/music.mp3"
                          value={formData.musicUrl || ""}
                          onChange={(e) => setFormData({ ...formData, musicUrl: e.target.value })}
                        />
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <Label>Photo 1 URL</Label>
                          <Input
                            type="url"
                            placeholder="https://example.com/photo1.jpg"
                            value={formData.photo1 || ""}
                            onChange={(e) => setFormData({ ...formData, photo1: e.target.value })}
                          />
                        </div>
                        <div>
                          <Label>Photo 2 URL</Label>
                          <Input
                            type="url"
                            placeholder="https://example.com/photo2.jpg"
                            value={formData.photo2 || ""}
                            onChange={(e) => setFormData({ ...formData, photo2: e.target.value })}
                          />
                        </div>
                        <div>
                          <Label>Photo 3 URL</Label>
                          <Input
                            type="url"
                            placeholder="https://example.com/photo3.jpg"
                            value={formData.photo3 || ""}
                            onChange={(e) => setFormData({ ...formData, photo3: e.target.value })}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Business Details */}
                  <div>
                    <h3 className="text-lg font-semibold mb-4">Business Details</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label>Amount Charged (₹)</Label>
                        <Input
                          type="number"
                          value={formData.amountCharged || 2500}
                          onChange={(e) => setFormData({ ...formData, amountCharged: parseInt(e.target.value) })}
                        />
                      </div>
                      <div>
                        <Label>Payment Status</Label>
                        <Select value={formData.paymentStatus || "pending"} onValueChange={(value) => setFormData({ ...formData, paymentStatus: value })}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="pending">Pending</SelectItem>
                            <SelectItem value="paid">Paid</SelectItem>
                            <SelectItem value="partial">Partial</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>

                  <Button type="submit" className="w-full bg-gold hover:bg-gold/90 text-dark-brown">
                    <Plus className="mr-2 h-4 w-4" />
                    Create Client & Invitation
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Clients List Tab */}
          <TabsContent value="list">
            <Card>
              <CardHeader>
                <CardTitle>All Clients</CardTitle>
              </CardHeader>
              <CardContent>
                {clients.length === 0 ? (
                  <p className="text-gray-500 text-center py-8">No clients yet. Add your first client to get started!</p>
                ) : (
                  <div className="space-y-4">
                    {clients.map((client) => (
                      <div key={client.id} className="border rounded-lg p-4 flex justify-between items-start">
                        <div>
                          <h4 className="font-semibold">{client.groomName} & {client.brideName}</h4>
                          <p className="text-sm text-gray-600">📅 {new Date(client.weddingDate).toLocaleDateString()}</p>
                          <p className="text-sm text-gray-600">💰 ₹{client.amountCharged} ({client.paymentStatus})</p>
                          <p className="text-sm text-gray-600">📍 {client.venueName || "TBD"}</p>
                        </div>
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => copyLink(client.id)}
                          >
                            <Copy className="h-4 w-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => deleteClient(client.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
