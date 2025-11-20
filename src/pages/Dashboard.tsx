import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WelcomeBanner from "@/components/dashboard/WelcomeBanner";
import RecommendedConsultant from "@/components/dashboard/RecommendedConsultant";
import UpcomingBookings from "@/components/dashboard/UpcomingBookings";
import RecommendedCourses from "@/components/dashboard/RecommendedCourses";
import DashboardTabs from "@/components/dashboard/DashboardTabs";
import AiTools from "@/components/dashboard/AiTools";
import ProjectsOverview from "@/components/dashboard/ProjectsOverview";
import Tasks from "@/components/dashboard/Tasks";
import HackathonPrompt from "@/components/dashboard/HackathonPrompt";
import CommunityPrompt from "@/components/dashboard/CommunityPrompt";
import LmsCorner from "@/components/dashboard/LmsCorner";

const Dashboard = () => {
  return (
    <div className="flex flex-col min-h-screen bg-gray-100 font-sans">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8">
        <div className="space-y-6">
          <WelcomeBanner />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <RecommendedConsultant />
            <UpcomingBookings />
          </div>
          <RecommendedCourses />
          <DashboardTabs />
          <AiTools />
          <ProjectsOverview />
          <Tasks />
          <HackathonPrompt />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <CommunityPrompt />
            <LmsCorner />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Dashboard;