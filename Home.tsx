import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { Heart, BarChart3 } from "lucide-react";

export default function Home() {
  const [, navigate] = useLocation();

  return (
    <div className="min-h-screen bg-gradient-to-br from-cream via-light-gold to-cream flex flex-col items-center justify-center p-6">
      <div className="max-w-2xl text-center">
        {/* Header */}
        <div className="mb-12">
          <div className="text-6xl mb-4">💍</div>
          <h1 className="text-5xl font-bold text-dark-brown mb-4">Cinematic Wedding Invitations</h1>
          <p className="text-xl text-gray-700 mb-2">Create stunning, interactive digital invitations for your clients</p>
          <p className="text-gray-600">Completely free. No coding required. Deploy on Vercel.</p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Button
            onClick={() => navigate("/admin")}
            size="lg"
            className="bg-gold hover:bg-gold/90 text-dark-brown font-semibold"
          >
            <BarChart3 className="mr-2 h-5 w-5" />
            Go to Admin Panel
          </Button>
          <Button
            onClick={() => navigate("/invitation/demo")}
            size="lg"
            variant="outline"
            className="border-gold text-gold hover:bg-gold/10"
          >
            <Heart className="mr-2 h-5 w-5" />
            View Demo Invitation
          </Button>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
          <div className="bg-white rounded-lg p-6 shadow-lg">
            <div className="text-3xl mb-3">✨</div>
            <h3 className="font-bold text-dark-brown mb-2">Cinematic Design</h3>
            <p className="text-sm text-gray-600">8 beautiful scenes with smooth animations, wax seals, and confetti</p>
          </div>
          <div className="bg-white rounded-lg p-6 shadow-lg">
            <div className="text-3xl mb-3">🔄</div>
            <h3 className="font-bold text-dark-brown mb-2">Multi-Tenant</h3>
            <p className="text-sm text-gray-600">Create unlimited unique invitations for each client</p>
          </div>
          <div className="bg-white rounded-lg p-6 shadow-lg">
            <div className="text-3xl mb-3">🚀</div>
            <h3 className="font-bold text-dark-brown mb-2">Easy Deploy</h3>
            <p className="text-sm text-gray-600">Push to GitHub and deploy on Vercel in minutes</p>
          </div>
        </div>

        {/* Instructions */}
        <div className="mt-16 bg-light-gold rounded-lg p-8 text-left">
          <h2 className="text-2xl font-bold text-dark-brown mb-4">How to Use</h2>
          <ol className="space-y-3 text-gray-700">
            <li><strong>1. Go to Admin Panel:</strong> Click the button above to manage clients</li>
            <li><strong>2. Add a Client:</strong> Fill in the couple's details, wedding dates, and photos</li>
            <li><strong>3. Share the Link:</strong> Copy the unique invitation link and send to your client</li>
            <li><strong>4. Client Views:</strong> They see the cinematic invitation with all 8 scenes</li>
          </ol>
        </div>
      </div>
    </div>
  );
}
