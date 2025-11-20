import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Briefcase, DollarSign, BarChart, FileText, CalendarCheck, FolderKanban, ListTodo, Users, GraduationCap } from "lucide-react";

const projectActions = [
  { label: "Book a Mentor", icon: <Briefcase className="h-8 w-8" /> },
  { label: "Apply For funding", icon: <DollarSign className="h-8 w-8" /> },
  { label: "Build Strategy", icon: <BarChart className="h-8 w-8" /> },
  { label: "Generate Pitch Deck", icon: <FileText className="h-8 w-8" /> },
];

const managementActions = [
  { label: "Bookings", icon: <CalendarCheck className="h-8 w-8" /> },
  { label: "Projects", icon: <FolderKanban className="h-8 w-8" /> },
  { label: "My Tasks", icon: <ListTodo className="h-8 w-8" /> },
];

const communityActions = [
  { label: "Join Community", icon: <Users className="h-8 w-8" /> },
  { label: "LMS Corner", icon: <GraduationCap className="h-8 w-8" /> },
  { label: "Find Teammates", icon: <Users className="h-8 w-8" /> },
  { label: "View Webinars", icon: <GraduationCap className="h-8 w-8" /> },
];

const ActionButton = ({ action }: { action: { label: string; icon: React.ReactNode } }) => (
  <div className="flex flex-col items-center justify-center p-4 rounded-lg hover:bg-gray-100 cursor-pointer transition-colors">
    <div className="bg-blue-100 text-brand-blue p-4 rounded-full mb-2">
      {action.icon}
    </div>
    <p className="font-semibold text-sm text-center">{action.label}</p>
  </div>
);

const DashboardTabs = () => {
  return (
    <Card>
      <CardContent className="p-4">
        <Tabs defaultValue="project" className="w-full">
          <TabsList className="grid w-full grid-cols-1 sm:grid-cols-3">
            <TabsTrigger value="project">Project Development & Resources</TabsTrigger>
            <TabsTrigger value="management">Management & Operations</TabsTrigger>
            <TabsTrigger value="community">Community & Learning</TabsTrigger>
          </TabsList>
          <TabsContent value="project">
            <div className="pt-4 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              {projectActions.map((action, index) => (
                <ActionButton key={index} action={action} />
              ))}
            </div>
          </TabsContent>
          <TabsContent value="management">
            <div className="pt-4 grid grid-cols-2 md:grid-cols-3 gap-4 text-center">
              {managementActions.map((action, index) => (
                <ActionButton key={index} action={action} />
              ))}
            </div>
          </TabsContent>
          <TabsContent value="community">
            <div className="pt-4 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              {communityActions.map((action, index) => (
                <ActionButton key={index} action={action} />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};

export default DashboardTabs;