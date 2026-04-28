import { useState, useEffect } from "react";
import { useRoute } from "wouter";
import { Volume2, VolumeX } from "lucide-react";
import { toast } from "sonner";

interface ClientData {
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
}

export default function Invitation() {
  const [, params] = useRoute("/invitation/:id");
  const clientId = params?.id;

  const [clientData, setClientData] = useState<ClientData | null>(null);
  const [isRevealed, setIsRevealed] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [scratchRevealed, setScratchRevealed] = useState({
    month: false,
    day: false,
    year: false,
  });
  const [confetti, setConfetti] = useState(false);

  useEffect(() => {
    // Load client data from localStorage
    if (clientId) {
      const clients = JSON.parse(localStorage.getItem("wedding-clients") || "[]");
      const client = clients.find((c: any) => c.id === clientId);
      if (client) {
        setClientData(client);
        document.title = `${client.groomName} & ${client.brideName} - Wedding Invitation`;
      } else {
        toast.error("Invitation not found");
      }
    }
  }, [clientId]);

  const weddingDate = clientData ? new Date(clientData.weddingDate) : null;
  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  
  const haldiDate = clientData ? new Date(clientData.weddingDate || new Date()) : null;
  if (haldiDate) haldiDate.setDate(haldiDate.getDate() - 3);

  const mehediDate = clientData ? new Date(clientData.weddingDate || new Date()) : null;
  if (mehediDate) mehediDate.setDate(mehediDate.getDate() - 2);

  const sangeetDate = clientData ? new Date(clientData.weddingDate || new Date()) : null;
  if (sangeetDate) sangeetDate.setDate(sangeetDate.getDate() - 1);

  const handleEnvelopeTap = () => {
    if (!isRevealed) {
      setIsRevealed(true);
      playSound(800, 0.1);
      if (!isMusicPlaying && clientData?.musicUrl) {
        setIsMusicPlaying(true);
      }
    }
  };

  const handleScratchReveal = (type: "month" | "day" | "year") => {
    setScratchRevealed((prev) => ({ ...prev, [type]: true }));
    playSound(800, 0.1);

    if (scratchRevealed.month && scratchRevealed.day && scratchRevealed.year) {
      setTimeout(() => {
        setConfetti(true);
        playCelebrationSound();
      }, 300);
    }
  };

  const playSound = (frequency: number, duration: number) => {
    try {
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);

      oscillator.frequency.value = frequency;
      oscillator.type = "sine";

      gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);

      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + duration);
    } catch (e) {
      console.log("Sound not available");
    }
  };

  const playCelebrationSound = () => {
    try {
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      const now = audioContext.currentTime;

      const frequencies = [523.25, 659.25, 783.99];

      frequencies.forEach((freq) => {
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);

        oscillator.frequency.value = freq;
        oscillator.type = "sine";

        gainNode.gain.setValueAtTime(0.2, now);
        gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.5);

        oscillator.start(now);
        oscillator.stop(now + 0.5);
      });
    } catch (e) {
      console.log("Sound not available");
    }
  };

  const triggerConfetti = () => {
    const canvas = document.getElementById("confetti-canvas") as HTMLCanvasElement;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles: any[] = [];
    const colors = ["#d4af37", "#c41e3a", "#f5f1e8", "#ffd700", "#ff69b4"];

    for (let i = 0; i < 100; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: -10,
        vx: (Math.random() - 0.5) * 8,
        vy: Math.random() * 5 + 3,
        size: Math.random() * 5 + 2,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.1,
      });
    }

    let animationId: number;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p, index) => {
        p.y += p.vy;
        p.x += p.vx;
        p.vy += 0.1;
        p.rotation += p.rotationSpeed;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
        ctx.restore();

        if (p.y > canvas.height) {
          particles.splice(index, 1);
        }
      });

      if (particles.length > 0) {
        animationId = requestAnimationFrame(animate);
      } else {
        canvas.style.display = "none";
      }
    };

    canvas.style.display = "block";
    animate();
  };

  useEffect(() => {
    if (confetti) {
      triggerConfetti();
    }
  }, [confetti]);

  if (!clientData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-cream to-light-gold">
        <div className="text-center">
          <p className="text-gray-600">Loading invitation...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-cream to-light-gold overflow-x-hidden">
      {/* Audio Control */}
      <div className="fixed top-6 right-6 z-50">
        <button
          onClick={() => setIsMusicPlaying(!isMusicPlaying)}
          className="w-12 h-12 rounded-full bg-gold hover:bg-gold/90 text-dark-brown flex items-center justify-center shadow-lg transition-all"
        >
          {isMusicPlaying ? <Volume2 size={20} /> : <VolumeX size={20} />}
        </button>
        {clientData.musicUrl && (
          <audio
            id="bg-music"
            src={clientData.musicUrl}
            loop
            autoPlay={isMusicPlaying}
            onPlay={() => setIsMusicPlaying(true)}
            onPause={() => setIsMusicPlaying(false)}
          />
        )}
      </div>

      {/* Scene 1: Envelope */}
      <section className={`min-h-screen flex items-center justify-center p-6 transition-all duration-500 ${isRevealed ? "opacity-0 pointer-events-none" : "opacity-100"}`}>
        <div className="w-full max-w-sm aspect-video bg-black rounded-3xl p-3 shadow-2xl">
          <div className="w-full h-full bg-gradient-to-br from-cream to-light-gold rounded-2xl flex items-center justify-center">
            <div
              onClick={handleEnvelopeTap}
              className="relative w-64 h-80 bg-gradient-to-br from-red-600 to-red-900 rounded-lg shadow-2xl cursor-pointer hover:shadow-3xl transition-shadow group"
            >
              <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-gold to-yellow-600 rounded-t-lg opacity-90"></div>
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-28 h-28 bg-gradient-to-br from-yellow-300 to-gold rounded-full shadow-lg flex items-center justify-center animate-pulse">
                <div className="w-24 h-24 bg-gradient-to-br from-light-gold to-gold rounded-full flex items-center justify-center">
                  <span className="text-2xl font-bold text-dark-red">
                    {clientData.groomName.charAt(0)}{clientData.brideName.charAt(0)}
                  </span>
                </div>
              </div>
              <p className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-cream text-xl font-semibold tracking-widest animate-bounce">
                Tap to Reveal
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Scene 2: Reveal Animation */}
      {isRevealed && (
        <section className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-br from-cream to-light-gold">
          <div className="relative w-80 h-96 animate-in fade-in zoom-in duration-500">
            <div className="absolute inset-0 bg-gradient-to-br from-gold/60 to-transparent rounded-full blur-3xl animate-pulse"></div>
            <div className="relative z-10 text-center">
              <div className="text-6xl mb-4">✨</div>
            </div>
          </div>
        </section>
      )}

      {/* Scene 3: Main Invitation */}
      <section className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-br from-cream to-light-gold">
        <div className="w-full max-w-2xl bg-cream rounded-2xl shadow-2xl p-16 text-center animate-in fade-in slide-in-from-bottom duration-700">
          <p className="text-2xl text-dark-red italic mb-8 animate-in fade-in slide-in-from-top duration-700 delay-100">
            Two souls, one heart, forever intertwined
          </p>

          <div className="mb-12">
            <h1 className="text-6xl font-bold text-dark-brown mb-4 animate-in fade-in slide-in-from-top duration-700 delay-200">
              {clientData.groomName}
            </h1>
            <p className="text-4xl text-gold mb-4 animate-in fade-in duration-700 delay-300">&</p>
            <h1 className="text-6xl font-bold text-dark-brown animate-in fade-in slide-in-from-top duration-700 delay-400">
              {clientData.brideName}
            </h1>
          </div>

          <div className="text-sm text-gray-700 space-y-2 animate-in fade-in slide-in-from-bottom duration-700 delay-500">
            {clientData.groomFather && clientData.groomMother && (
              <p>Son of {clientData.groomFather} & {clientData.groomMother}</p>
            )}
            {clientData.brideFather && clientData.brideMother && (
              <p>Daughter of {clientData.brideFather} & {clientData.brideMother}</p>
            )}
          </div>

          <div className="mt-12 animate-bounce">
            <p className="text-gold text-2xl">↓</p>
          </div>
        </div>
      </section>

      {/* Scene 4: Save the Date */}
      <section className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-br from-light-gold to-cream">
        <div className="w-full max-w-2xl">
          <h2 className="text-5xl font-bold text-dark-brown text-center mb-12 animate-in fade-in duration-700">
            Save the Date
          </h2>

          <div className="grid grid-cols-3 gap-6 mb-8">
            {/* Month */}
            <div
              onClick={() => handleScratchReveal("month")}
              className={`aspect-square rounded-2xl cursor-pointer transition-all duration-500 flex items-center justify-center text-center ${
                scratchRevealed.month
                  ? "bg-light-gold shadow-lg"
                  : "bg-gradient-to-br from-gold to-dark-red hover:shadow-xl"
              }`}
            >
              {!scratchRevealed.month ? (
                <p className="text-cream text-lg font-semibold">Tap</p>
              ) : (
                <p className="text-3xl font-bold text-dark-brown">
                  {weddingDate ? months[weddingDate.getMonth()] : ""}
                </p>
              )}
            </div>

            {/* Day */}
            <div
              onClick={() => handleScratchReveal("day")}
              className={`aspect-square rounded-2xl cursor-pointer transition-all duration-500 flex items-center justify-center text-center ${
                scratchRevealed.day
                  ? "bg-light-gold shadow-lg"
                  : "bg-gradient-to-br from-gold to-dark-red hover:shadow-xl"
              }`}
            >
              {!scratchRevealed.day ? (
                <p className="text-cream text-lg font-semibold">Tap</p>
              ) : (
                <p className="text-3xl font-bold text-dark-brown">
                  {weddingDate?.getDate()}
                </p>
              )}
            </div>

            {/* Year */}
            <div
              onClick={() => handleScratchReveal("year")}
              className={`aspect-square rounded-2xl cursor-pointer transition-all duration-500 flex items-center justify-center text-center ${
                scratchRevealed.year
                  ? "bg-light-gold shadow-lg"
                  : "bg-gradient-to-br from-gold to-dark-red hover:shadow-xl"
              }`}
            >
              {!scratchRevealed.year ? (
                <p className="text-cream text-lg font-semibold">Tap</p>
              ) : (
                <p className="text-3xl font-bold text-dark-brown">
                  {weddingDate?.getFullYear()}
                </p>
              )}
            </div>
          </div>

          <p className="text-center text-gray-600">Tap each card to reveal the date ✨</p>
        </div>
      </section>

      {/* Scene 5: Celebration */}
      {confetti && (
        <section className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-br from-cream to-light-gold">
          <div className="text-center">
            <h2 className="text-5xl font-bold text-dark-brown mb-4">Mark Your Calendar!</h2>
            <p className="text-xl text-gray-700">The celebration begins...</p>
          </div>
        </section>
      )}

      {/* Scene 6: Our Story */}
      <section className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-br from-light-gold to-cream">
        <div className="w-full max-w-4xl">
          <h2 className="text-5xl font-bold text-dark-brown text-center mb-2">Our Story</h2>
          <p className="text-center text-gray-600 mb-12">How it started</p>

          {clientData.storyText && (
            <p className="text-center text-lg text-gray-700 mb-12 italic">{clientData.storyText}</p>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {clientData.photo1 && (
              <div className="bg-white p-4 rounded-lg shadow-lg transform hover:-rotate-2 transition-transform">
                <img src={clientData.photo1} alt="Our Story 1" className="w-full h-64 object-cover rounded mb-2" />
                <p className="text-center text-sm text-gray-600">The Beginning</p>
              </div>
            )}
            {clientData.photo2 && (
              <div className="bg-white p-4 rounded-lg shadow-lg transform hover:rotate-2 transition-transform">
                <img src={clientData.photo2} alt="Our Story 2" className="w-full h-64 object-cover rounded mb-2" />
                <p className="text-center text-sm text-gray-600">Growing Together</p>
              </div>
            )}
            {clientData.photo3 && (
              <div className="bg-white p-4 rounded-lg shadow-lg transform hover:-rotate-2 transition-transform">
                <img src={clientData.photo3} alt="Our Story 3" className="w-full h-64 object-cover rounded mb-2" />
                <p className="text-center text-sm text-gray-600">Forever</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Scene 7: Event Details */}
      <section className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-br from-cream to-light-gold">
        <div className="w-full max-w-5xl">
          <h2 className="text-5xl font-bold text-dark-brown text-center mb-12">Wedding Functions</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Haldi */}
            <div className="bg-white rounded-xl shadow-lg p-6 border-t-4 border-yellow-400">
              <div className="text-4xl mb-3">🎨</div>
              <h3 className="text-2xl font-bold text-dark-brown mb-2">Haldi</h3>
              {clientData.haldiDate && (
                <p className="text-gray-700 mb-1">
                  {haldiDate?.toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
                </p>
              )}
              {clientData.haldiTime && <p className="text-gray-700 mb-1">{clientData.haldiTime}</p>}
              {clientData.haldiTheme && <p className="text-gray-600">{clientData.haldiTheme}</p>}
            </div>

            {/* Mehendi */}
            <div className="bg-white rounded-xl shadow-lg p-6 border-t-4 border-green-400">
              <div className="text-4xl mb-3">🌸</div>
              <h3 className="text-2xl font-bold text-dark-brown mb-2">Mehendi</h3>
              {clientData.mehediDate && (
                <p className="text-gray-700 mb-1">
                  {mehediDate?.toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
                </p>
              )}
              {clientData.mehediTime && <p className="text-gray-700 mb-1">{clientData.mehediTime}</p>}
              {clientData.mehediTheme && <p className="text-gray-600">{clientData.mehediTheme}</p>}
            </div>

            {/* Sangeet */}
            <div className="bg-white rounded-xl shadow-lg p-6 border-t-4 border-purple-400">
              <div className="text-4xl mb-3">🎵</div>
              <h3 className="text-2xl font-bold text-dark-brown mb-2">Sangeet</h3>
              {clientData.sangeetDate && (
                <p className="text-gray-700 mb-1">
                  {sangeetDate?.toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
                </p>
              )}
              {clientData.sangeetTime && <p className="text-gray-700 mb-1">{clientData.sangeetTime}</p>}
              {clientData.sangeetTheme && <p className="text-gray-600">{clientData.sangeetTheme}</p>}
            </div>

            {/* Wedding */}
            <div className="bg-white rounded-xl shadow-lg p-6 border-t-4 border-red-400">
              <div className="text-4xl mb-3">💍</div>
              <h3 className="text-2xl font-bold text-dark-brown mb-2">Wedding</h3>
              {weddingDate && (
                <p className="text-gray-700 mb-1">
                  {weddingDate.toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
                </p>
              )}
              {clientData.weddingTime && <p className="text-gray-700 mb-1">{clientData.weddingTime} Onwards</p>}
              <p className="text-gray-600">Royal Cream & Gold</p>
            </div>
          </div>
        </div>
      </section>

      {/* Scene 8: Final Feel */}
      <section className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-br from-light-gold to-cream">
        <div className="text-center">
          <div className="absolute inset-0 bg-gradient-to-br from-gold/20 to-transparent rounded-full blur-3xl"></div>
          <h2 className="text-5xl font-bold text-dark-brown mb-4 relative z-10">Join us in celebrating love</h2>
          <p className="text-6xl mb-4">❤️</p>
          <p className="text-2xl text-dark-red relative z-10">शुभ विवाह</p>
        </div>
      </section>

      {/* Confetti Canvas */}
      <canvas id="confetti-canvas" className="fixed inset-0 pointer-events-none" />
    </div>
  );
}
