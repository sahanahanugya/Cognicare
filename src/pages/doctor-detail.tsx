import { useState } from "react";
import { useParams, useLocation } from "wouter";
import { useGetDoctorById, useGetDoctorSlots, useBookAppointment } from "@workspace/api-client-react";
import { format, addDays } from "date-fns";
import { useAuth } from "@/hooks/use-auth";
import { ProtectedRoute } from "@/components/ui/protected-route";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { MapPin, Star, GraduationCap, Clock, Calendar as CalendarIcon, Video, User, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import type { BookAppointmentRequestAppointmentType } from "@workspace/api-client-react/src/generated/api.schemas";

export default function DoctorDetail() {
  const { id } = useParams<{ id: string }>();
  const doctorId = parseInt(id, 10);
  const [, setLocation] = useLocation();
  const { user } = useAuth();
  const { toast } = useToast();

  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [appointmentType, setAppointmentType] = useState<BookAppointmentRequestAppointmentType>("in-person");
  const [reason, setReason] = useState("");
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const { data: doctor, isLoading: isDoctorLoading } = useGetDoctorById(doctorId);
  
  const { data: slots, isLoading: isSlotsLoading } = useGetDoctorSlots(doctorId, { 
    date: format(selectedDate, "yyyy-MM-dd") 
  });

  const { mutate: bookAppointment, isPending: isBooking } = useBookAppointment({
    mutation: {
      onSuccess: () => {
        toast({ title: "Appointment Confirmed!", description: `Your appointment with ${doctor?.name} is scheduled.` });
        setIsBookingOpen(false);
        setLocation("/dashboard");
      },
      onError: (err) => {
        toast({ title: "Booking failed", description: err.message, variant: "destructive" });
      }
    }
  });

  const handleBook = () => {
    if (!user) {
      setLocation("/login");
      return;
    }
    if (!selectedSlot) return;

    bookAppointment({
      data: {
        doctorId,
        date: format(selectedDate, "yyyy-MM-dd"),
        timeSlot: selectedSlot,
        appointmentType,
        reason
      }
    });
  };

  // Generate next 7 days
  const upcomingDays = Array.from({ length: 7 }).map((_, i) => addDays(new Date(), i));

  if (isDoctorLoading) {
    return <div className="min-h-screen flex justify-center pt-32"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>;
  }

  if (!doctor) {
    return <div className="min-h-screen flex justify-center pt-32 text-xl font-semibold">Doctor not found</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50/50 py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Profile Card */}
        <Card className="rounded-[2rem] border-border/50 shadow-lg shadow-black/5 overflow-hidden mb-8">
          <div className="h-32 bg-gradient-to-r from-primary/20 to-accent/20"></div>
          <CardContent className="px-8 pb-8 pt-0 relative">
            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="-mt-16 relative">
                <div className="w-32 h-32 rounded-2xl overflow-hidden border-4 border-white shadow-xl bg-white flex items-center justify-center text-4xl font-bold text-primary">
                  {doctor.imageUrl ? (
                    <img src={doctor.imageUrl} alt={doctor.name} className="w-full h-full object-cover" />
                  ) : doctor.name[0]}
                </div>
                {doctor.available && (
                  <Badge className="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap bg-green-500 hover:bg-green-600 border-2 border-white shadow-sm">
                    <CheckCircle2 className="w-3 h-3 mr-1" /> Available
                  </Badge>
                )}
              </div>
              
              <div className="flex-1 mt-4 md:mt-0 pt-4">
                <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
                  <div>
                    <h1 className="text-3xl font-display font-bold text-foreground">{doctor.name}</h1>
                    <p className="text-primary font-medium text-lg">{doctor.specialty}</p>
                    
                    <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1.5"><GraduationCap className="w-4 h-4" /> {doctor.qualifications}</span>
                      <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> {doctor.experience} Years Exp.</span>
                      <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4" /> {doctor.clinic}, {doctor.city}</span>
                    </div>
                  </div>
                  
                  <div className="flex flex-col items-start md:items-end gap-2 bg-muted/30 p-4 rounded-xl border border-border/50">
                    <div className="flex items-center gap-2">
                      <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                      <span className="text-xl font-bold">{doctor.rating}</span>
                      <span className="text-sm text-muted-foreground">({doctor.reviewCount} reviews)</span>
                    </div>
                    <div className="text-sm font-medium mt-1">
                      Fee: <span className="text-lg font-bold text-foreground">₹{doctor.consultationFee}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Left Column: Info */}
          <div className="md:col-span-1 space-y-6">
            <Card className="rounded-2xl border-border/50 shadow-md">
              <CardContent className="p-6">
                <h3 className="font-bold text-lg mb-4">About Doctor</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {doctor.about || `${doctor.name} is a highly experienced ${doctor.specialty} based in ${doctor.city}. Dedicated to providing excellent patient care and leveraging advanced medical knowledge.`}
                </p>
                
                {doctor.languages && doctor.languages.length > 0 && (
                  <div className="mt-6">
                    <h4 className="font-semibold text-sm mb-2">Languages Spoken</h4>
                    <div className="flex gap-2 flex-wrap">
                      {doctor.languages.map(lang => (
                        <Badge key={lang} variant="secondary" className="font-normal">{lang}</Badge>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card className="rounded-2xl border-border/50 shadow-md">
              <CardContent className="p-6">
                <h3 className="font-bold text-lg mb-4">Clinic Address</h3>
                <div className="flex items-start gap-3 text-sm text-muted-foreground">
                  <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <p>{doctor.address || doctor.clinic}<br/>{doctor.city}</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column: Booking */}
          <div className="md:col-span-2">
            <Card className="rounded-2xl border-border/50 shadow-md h-full flex flex-col">
              <CardContent className="p-6 md:p-8 flex-1 flex flex-col">
                <h3 className="font-display font-bold text-2xl mb-6">Book Appointment</h3>
                
                {/* Date Selection */}
                <div className="mb-8">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-semibold flex items-center gap-2"><CalendarIcon className="w-4 h-4 text-primary" /> Select Date</h4>
                    <span className="text-sm font-medium text-primary">{format(selectedDate, "MMMM yyyy")}</span>
                  </div>
                  <div className="flex gap-3 overflow-x-auto pb-2 -mx-2 px-2 snap-x scrollbar-hide">
                    {upcomingDays.map((date) => {
                      const isSelected = format(date, "yyyy-MM-dd") === format(selectedDate, "yyyy-MM-dd");
                      return (
                        <button
                          key={date.toISOString()}
                          onClick={() => { setSelectedDate(date); setSelectedSlot(null); }}
                          className={`snap-start shrink-0 flex flex-col items-center justify-center w-[72px] h-[88px] rounded-2xl border transition-all duration-200 ${
                            isSelected 
                              ? 'bg-primary border-primary text-white shadow-lg shadow-primary/25 scale-105' 
                              : 'bg-white border-border/80 text-foreground hover:border-primary/40 hover:bg-primary/5'
                          }`}
                        >
                          <span className={`text-xs font-medium mb-1 ${isSelected ? 'text-primary-foreground/80' : 'text-muted-foreground'}`}>
                            {format(date, "EEE")}
                          </span>
                          <span className="text-2xl font-bold">{format(date, "dd")}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Time Selection */}
                <div className="flex-1">
                  <h4 className="font-semibold flex items-center gap-2 mb-4"><Clock className="w-4 h-4 text-primary" /> Select Time Slot</h4>
                  
                  {isSlotsLoading ? (
                    <div className="flex justify-center py-8"><Loader2 className="w-6 h-6 animate-spin text-muted-foreground" /></div>
                  ) : slots && slots.length > 0 ? (
                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                      {slots.map((slot) => (
                        <button
                          key={slot}
                          onClick={() => setSelectedSlot(slot)}
                          className={`py-3 rounded-xl text-sm font-semibold transition-all border ${
                            selectedSlot === slot 
                              ? 'bg-primary border-primary text-white shadow-md' 
                              : 'bg-white border-border/80 text-foreground hover:border-primary hover:bg-primary/5'
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="bg-muted/50 rounded-xl p-6 text-center border border-border/50">
                      <AlertCircle className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                      <p className="text-muted-foreground font-medium">No slots available on this date.</p>
                      <p className="text-sm text-muted-foreground mt-1">Please select another date.</p>
                    </div>
                  )}
                </div>

                {/* Confirm Action */}
                <div className="mt-8 pt-6 border-t border-border/50">
                  <Dialog open={isBookingOpen} onOpenChange={setIsBookingOpen}>
                    <DialogTrigger asChild>
                      <Button 
                        size="lg" 
                        className="w-full h-14 rounded-xl text-lg shadow-xl shadow-primary/20 hover-elevate font-bold"
                        disabled={!selectedSlot}
                        onClick={(e) => {
                          if (!user) {
                            e.preventDefault();
                            toast({ title: "Authentication required", description: "Please log in to book an appointment.", variant: "destructive" });
                            setLocation("/login");
                          }
                        }}
                      >
                        Proceed to Book
                      </Button>
                    </DialogTrigger>
                    {user && (
                      <DialogContent className="sm:max-w-md rounded-3xl">
                        <DialogHeader>
                          <DialogTitle className="text-2xl font-display">Confirm Appointment</DialogTitle>
                          <DialogDescription>
                            Review the details of your appointment.
                          </DialogDescription>
                        </DialogHeader>
                        
                        <div className="py-4 space-y-6">
                          <div className="bg-muted/30 p-4 rounded-2xl border border-border/50 flex flex-col gap-2 text-sm">
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Doctor</span>
                              <span className="font-semibold">{doctor.name}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Date & Time</span>
                              <span className="font-semibold text-primary">{format(selectedDate, "MMM dd, yyyy")} at {selectedSlot}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Consultation Fee</span>
                              <span className="font-semibold">₹{doctor.consultationFee}</span>
                            </div>
                          </div>

                          <div className="space-y-3">
                            <Label className="text-foreground">Appointment Type</Label>
                            <Select value={appointmentType} onValueChange={(v) => setAppointmentType(v as BookAppointmentRequestAppointmentType)}>
                              <SelectTrigger className="h-12 rounded-xl">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="in-person">
                                  <div className="flex items-center"><User className="w-4 h-4 mr-2 text-primary" /> In-person Visit</div>
                                </SelectItem>
                                <SelectItem value="video">
                                  <div className="flex items-center"><Video className="w-4 h-4 mr-2 text-accent" /> Video Consultation</div>
                                </SelectItem>
                              </SelectContent>
                            </Select>
                          </div>

                          <div className="space-y-3">
                            <Label className="text-foreground">Reason for Visit (Optional)</Label>
                            <Textarea 
                              placeholder="Briefly describe your symptoms..." 
                              className="resize-none rounded-xl bg-background" 
                              rows={3}
                              value={reason}
                              onChange={(e) => setReason(e.target.value)}
                            />
                          </div>
                        </div>

                        <DialogFooter className="flex-col sm:flex-row gap-3 mt-4">
                          <Button variant="outline" className="h-12 rounded-xl w-full" onClick={() => setIsBookingOpen(false)}>Cancel</Button>
                          <Button className="h-12 rounded-xl w-full font-semibold hover-elevate" onClick={handleBook} disabled={isBooking}>
                            {isBooking ? <Loader2 className="w-5 h-5 animate-spin" /> : "Confirm Booking"}
                          </Button>
                        </DialogFooter>
                      </DialogContent>
                    )}
                  </Dialog>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

      </div>
    </div>
  );
}
