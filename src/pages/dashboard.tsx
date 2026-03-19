import { useListPatientAppointments, useCancelAppointment, getListPatientAppointmentsQueryKey } from "@workspace/api-client-react";
import { ProtectedRoute } from "@/components/ui/protected-route";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Video, MapPin, XCircle, Clock, CheckCircle2, User, Loader2 } from "lucide-react";
import { format } from "date-fns";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";

function DashboardContent() {
  const { data: appointments, isLoading } = useListPatientAppointments();
  const { mutate: cancelAppointment, isPending: isCancelling } = useCancelAppointment();
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const handleCancel = (id: number) => {
    if (confirm("Are you sure you want to cancel this appointment?")) {
      cancelAppointment({ id }, {
        onSuccess: () => {
          toast({ title: "Appointment Cancelled", description: "Your appointment has been cancelled successfully." });
          queryClient.invalidateQueries({ queryKey: getListPatientAppointmentsQueryKey() });
        }
      });
    }
  };

  const upcoming = appointments?.filter(a => a.status === 'upcoming') || [];
  const past = appointments?.filter(a => a.status !== 'upcoming') || [];

  return (
    <div className="min-h-screen bg-gray-50/50 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-10">
          <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground">My Dashboard</h1>
          <p className="text-muted-foreground mt-2">Manage your appointments and healthcare journey.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <Card className="rounded-2xl border-border/50 shadow-sm bg-gradient-to-br from-primary/5 to-transparent">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-medium text-muted-foreground">Total Appointments</h3>
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary"><Calendar className="w-5 h-5" /></div>
              </div>
              <p className="text-3xl font-display font-bold">{appointments?.length || 0}</p>
            </CardContent>
          </Card>
          <Card className="rounded-2xl border-border/50 shadow-sm bg-gradient-to-br from-blue-500/5 to-transparent">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-medium text-muted-foreground">Upcoming</h3>
                <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-600"><Clock className="w-5 h-5" /></div>
              </div>
              <p className="text-3xl font-display font-bold">{upcoming.length}</p>
            </CardContent>
          </Card>
          <Card className="rounded-2xl border-border/50 shadow-sm bg-gradient-to-br from-green-500/5 to-transparent">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-medium text-muted-foreground">Completed</h3>
                <div className="w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center text-green-600"><CheckCircle2 className="w-5 h-5" /></div>
              </div>
              <p className="text-3xl font-display font-bold">{past.filter(a => a.status === 'completed').length}</p>
            </CardContent>
          </Card>
        </div>

        <Card className="rounded-[2rem] border-border/50 shadow-md bg-white overflow-hidden">
          <Tabs defaultValue="upcoming" className="w-full">
            <div className="border-b border-border/50 px-6 pt-6">
              <TabsList className="h-12 bg-transparent space-x-6 p-0">
                <TabsTrigger 
                  value="upcoming" 
                  className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none h-12 px-2 font-semibold text-base"
                >
                  Upcoming Appointments
                </TabsTrigger>
                <TabsTrigger 
                  value="past"
                  className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none h-12 px-2 font-semibold text-base"
                >
                  Past History
                </TabsTrigger>
              </TabsList>
            </div>
            
            <TabsContent value="upcoming" className="p-6 min-h-[400px]">
              {isLoading ? (
                <div className="flex justify-center py-20"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>
              ) : upcoming.length > 0 ? (
                <div className="space-y-4">
                  {upcoming.map((apt) => (
                    <div key={apt.id} className="flex flex-col sm:flex-row items-center gap-6 p-6 rounded-2xl border border-border/80 hover:border-primary/30 hover:shadow-md transition-all group bg-white">
                      
                      <div className="flex-shrink-0 flex flex-col items-center justify-center w-24 h-24 bg-primary/5 rounded-2xl border border-primary/10 text-primary">
                        <span className="text-sm font-bold uppercase">{format(new Date(apt.date), "MMM")}</span>
                        <span className="text-3xl font-display font-black leading-none my-1">{format(new Date(apt.date), "dd")}</span>
                        <span className="text-xs font-semibold">{apt.timeSlot}</span>
                      </div>

                      <div className="flex-1 text-center sm:text-left">
                        <div className="flex items-center justify-center sm:justify-start gap-3 mb-1">
                          <h3 className="font-bold text-xl">{apt.doctorName}</h3>
                          <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                            {apt.appointmentType === 'video' ? <><Video className="w-3 h-3 mr-1"/> Video</> : <><User className="w-3 h-3 mr-1"/> In-person</>}
                          </Badge>
                        </div>
                        <p className="text-primary font-medium text-sm mb-3">{apt.doctorSpecialty}</p>
                        
                        <div className="flex flex-col sm:flex-row gap-3 sm:gap-6 text-sm text-muted-foreground">
                          {apt.appointmentType === 'in-person' && (
                            <span className="flex items-center justify-center sm:justify-start gap-1.5"><MapPin className="w-4 h-4"/> {apt.clinic}</span>
                          )}
                          {apt.reason && (
                            <span className="flex items-center justify-center sm:justify-start gap-1.5 max-w-[200px] truncate" title={apt.reason}>
                              Reason: {apt.reason}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="flex-shrink-0 flex flex-row sm:flex-col gap-3 w-full sm:w-auto mt-4 sm:mt-0">
                        <Button variant="outline" className="flex-1 sm:w-full rounded-xl border-destructive/30 text-destructive hover:bg-destructive hover:text-white" onClick={() => handleCancel(apt.id)} disabled={isCancelling}>
                          <XCircle className="w-4 h-4 mr-2" /> Cancel
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-20 text-center">
                  <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mb-4">
                    <Calendar className="w-8 h-8 text-muted-foreground" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">No upcoming appointments</h3>
                  <p className="text-muted-foreground mb-6">You don't have any appointments scheduled.</p>
                </div>
              )}
            </TabsContent>

            <TabsContent value="past" className="p-6 min-h-[400px]">
              {isLoading ? (
                <div className="flex justify-center py-20"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>
              ) : past.length > 0 ? (
                <div className="space-y-4">
                  {past.map((apt) => (
                    <div key={apt.id} className="flex flex-col sm:flex-row items-center gap-6 p-6 rounded-2xl border border-border/50 bg-muted/20 opacity-80 hover:opacity-100 transition-all">
                      <div className="flex-shrink-0 flex flex-col items-center justify-center w-20 h-20 bg-background rounded-2xl border border-border/80">
                        <span className="text-xs font-bold uppercase">{format(new Date(apt.date), "MMM")}</span>
                        <span className="text-2xl font-display font-black leading-none my-1">{format(new Date(apt.date), "dd")}</span>
                      </div>

                      <div className="flex-1 text-center sm:text-left">
                        <div className="flex items-center justify-center sm:justify-start gap-3 mb-1">
                          <h3 className="font-bold text-lg text-foreground/80">{apt.doctorName}</h3>
                          <Badge variant="outline" className={apt.status === 'completed' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-red-50 text-red-700 border-red-200'}>
                            {apt.status === 'completed' ? 'Completed' : 'Cancelled'}
                          </Badge>
                        </div>
                        <p className="text-muted-foreground text-sm">{apt.doctorSpecialty} • {apt.timeSlot}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-20 text-center">
                  <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mb-4">
                    <Clock className="w-8 h-8 text-muted-foreground" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">No past history</h3>
                  <p className="text-muted-foreground">Your completed or cancelled appointments will appear here.</p>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </Card>

      </div>
    </div>
  );
}

export default function Dashboard() {
  return (
    <ProtectedRoute>
      <DashboardContent />
    </ProtectedRoute>
  );
}
