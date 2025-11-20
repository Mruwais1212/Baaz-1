import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";

const WelcomeBanner = () => {
  const userName = "Khaled"; // Mock data
  const profileProgress = 72; // Mock data

  return (
    <div className="bg-brand-blue text-white p-6 rounded-lg flex flex-col md:flex-row justify-between items-center gap-4">
      <div className="text-center md:text-left">
        <h2 className="text-2xl font-bold">Welcome {userName} 👋</h2>
        <p className="text-white/80">Let's check your stats and profile to get you personalized insights.</p>
      </div>
      <div className="text-center md:text-right w-full md:w-auto">
        <Button variant="link" className="text-white hover:text-white/80">View Your Journey Progress</Button>
        <div className="flex items-center justify-center md:justify-end gap-4 mt-2">
          <span className="text-lg font-bold">{profileProgress}%</span>
          <Progress value={profileProgress} className="w-48 bg-white/20" />
          <span className="text-sm">Finish Profile</span>
        </div>
      </div>
    </div>
  );
};

export default WelcomeBanner;