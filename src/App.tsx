import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/hooks/use-auth";
import NotFound from "@/pages/not-found";

import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { ChatWidget } from "@/components/layout/chat-widget";

import Home from "@/pages/home";
import Login from "@/pages/login";
import Register from "@/pages/register";
import Doctors from "@/pages/doctors";
import DoctorDetail from "@/pages/doctor-detail";
import Chatbot from "@/pages/chatbot";
import Specialties from "@/pages/specialties";
import LabTests from "@/pages/lab-tests";
import Articles from "@/pages/articles";
import ArticleDetail from "@/pages/article-detail";
import Dashboard from "@/pages/dashboard";
import Profile from "@/pages/profile";

const queryClient = new QueryClient();

function Router() {
  const [location] = useLocation();
  const hideChatWidget = location === "/chatbot" || location === "/specialties" || location === "/lab-tests";

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground font-sans">
      <Navbar />
      <main className="flex-1 flex flex-col">
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/login" component={Login} />
          <Route path="/register" component={Register} />
          <Route path="/doctors" component={Doctors} />
          <Route path="/doctors/:id" component={DoctorDetail} />
          <Route path="/chatbot" component={Chatbot} />
          <Route path="/specialties" component={Specialties} />
          <Route path="/lab-tests" component={LabTests} />
          <Route path="/articles" component={Articles} />
          <Route path="/articles/:slug" component={ArticleDetail} />
          <Route path="/dashboard" component={Dashboard} />
          <Route path="/profile" component={Profile} />
          <Route component={NotFound} />
        </Switch>
      </main>
      <Footer />
      {!hideChatWidget && <ChatWidget />}
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <AuthProvider>
            <Router />
          </AuthProvider>
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
