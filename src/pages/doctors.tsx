import { useState } from "react";
import { useLocation } from "wouter";
import { useListDoctors } from "@workspace/api-client-react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MapPin, Star, GraduationCap, Clock, IndianRupee, Search, Filter } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Label } from "@/components/ui/label";

export default function Doctors() {
  const [location, setLocation] = useLocation();
  const searchParams = new URLSearchParams(window.location.search);
  
  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [specialty, setSpecialty] = useState(searchParams.get("specialty") || "");
  const [city, setCity] = useState(searchParams.get("city") || "");

  // Use the exact parameters defined in api.schemas.ts
  const { data: doctors, isLoading } = useListDoctors({
    search: search || undefined,
    specialty: specialty || undefined,
    city: city || undefined,
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (search) params.set("search", search);
    if (specialty) params.set("specialty", specialty);
    if (city) params.set("city", city);
    setLocation(`/doctors?${params.toString()}`);
  };

  return (
    <div className="min-h-screen bg-gray-50/50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header & Search */}
        <div className="mb-10">
          <h1 className="text-4xl font-display font-bold text-foreground mb-4">Find your Doctor</h1>
          <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <Input 
                placeholder="Search by doctor name or clinic..." 
                className="pl-10 h-14 bg-white rounded-xl text-base shadow-sm border-border/50"
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
            
            <div className="flex gap-4">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" className="h-14 px-6 rounded-xl bg-white shadow-sm border-border/50 hover-elevate">
                    <Filter className="w-5 h-5 mr-2" /> Filters
                  </Button>
                </SheetTrigger>
                <SheetContent>
                  <SheetHeader>
                    <SheetTitle>Filter Doctors</SheetTitle>
                  </SheetHeader>
                  <div className="py-6 space-y-6">
                    <div className="space-y-2">
                      <Label>Specialty</Label>
                      <Select value={specialty} onValueChange={setSpecialty}>
                        <SelectTrigger className="h-12 rounded-lg">
                          <SelectValue placeholder="Any Specialty" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">Any Specialty</SelectItem>
                          <SelectItem value="Cardiologist">Cardiologist</SelectItem>
                          <SelectItem value="Neurologist">Neurologist</SelectItem>
                          <SelectItem value="General Physician">General Physician</SelectItem>
                          <SelectItem value="Pediatrician">Pediatrician</SelectItem>
                          <SelectItem value="Dermatologist">Dermatologist</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>City</Label>
                      <Input 
                        placeholder="Enter city" 
                        value={city} 
                        onChange={e => setCity(e.target.value)}
                        className="h-12 rounded-lg"
                      />
                    </div>
                    <Button onClick={handleSearch} className="w-full h-12 rounded-lg shadow-md hover-elevate">
                      Apply Filters
                    </Button>
                  </div>
                </SheetContent>
              </Sheet>
              
              <Button type="submit" className="h-14 px-8 rounded-xl shadow-md shadow-primary/20 hover-elevate font-semibold hidden md:flex">
                Search
              </Button>
            </div>
          </form>
        </div>

        {/* Results */}
        {isLoading ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <Card key={i} className="animate-pulse h-[300px] rounded-2xl border-border/50" />
            ))}
          </div>
        ) : doctors && doctors.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {doctors.map(doctor => (
              <Card key={doctor.id} className="rounded-2xl border-border/50 overflow-hidden shadow-md shadow-black/5 hover:shadow-xl hover:border-primary/30 transition-all duration-300 group flex flex-col">
                <CardContent className="p-6 flex-1">
                  <div className="flex items-start gap-4">
                    <div className="w-20 h-20 rounded-2xl overflow-hidden bg-primary/5 flex-shrink-0 relative border border-border/50">
                      {doctor.imageUrl ? (
                        <img src={doctor.imageUrl} alt={doctor.name} className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-primary font-bold text-2xl">
                          {doctor.name[0]}
                        </div>
                      )}
                      <div className={`absolute bottom-1 right-1 w-3 h-3 rounded-full border-2 border-white ${doctor.available ? 'bg-green-500' : 'bg-gray-300'}`} />
                    </div>
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-bold text-lg text-foreground line-clamp-1">{doctor.name}</h3>
                        <div className="flex items-center bg-yellow-100/50 text-yellow-700 px-1.5 py-0.5 rounded text-xs font-semibold">
                          <Star className="w-3 h-3 fill-current mr-1" /> {doctor.rating}
                        </div>
                      </div>
                      <p className="text-primary font-medium text-sm mt-1">{doctor.specialty}</p>
                      <div className="text-sm text-muted-foreground mt-2 space-y-1">
                        <div className="flex items-center gap-2"><GraduationCap className="w-4 h-4" /> <span className="line-clamp-1">{doctor.qualifications}</span></div>
                        <div className="flex items-center gap-2"><Clock className="w-4 h-4" /> {doctor.experience} Years Experience</div>
                        <div className="flex items-center gap-2"><MapPin className="w-4 h-4" /> <span className="line-clamp-1">{doctor.clinic}, {doctor.city}</span></div>
                      </div>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="p-4 bg-muted/20 border-t border-border/50 flex items-center justify-between mt-auto">
                  <div className="flex flex-col">
                    <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Consultation</span>
                    <span className="font-bold text-foreground flex items-center"><IndianRupee className="w-4 h-4 mr-0.5" />{doctor.consultationFee}</span>
                  </div>
                  <Button 
                    className="rounded-xl shadow-sm hover-elevate font-semibold px-6"
                    onClick={() => setLocation(`/doctors/${doctor.id}`)}
                  >
                    Book Visit
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-24 bg-white rounded-3xl border border-dashed border-border">
            <div className="bg-primary/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-10 h-10 text-primary opacity-50" />
            </div>
            <h3 className="text-2xl font-bold text-foreground">No doctors found</h3>
            <p className="text-muted-foreground mt-2 max-w-md mx-auto">We couldn't find any doctors matching your current filters. Try adjusting your search criteria.</p>
            <Button variant="outline" className="mt-6 rounded-xl hover-elevate" onClick={() => { setSearch(""); setSpecialty(""); setCity(""); setLocation("/doctors"); }}>
              Clear Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
