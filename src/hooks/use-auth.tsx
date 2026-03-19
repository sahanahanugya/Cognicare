import { createContext, useContext, ReactNode } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { 
  useGetCurrentPatient, 
  useLoginPatient, 
  useLogoutPatient, 
  useRegisterPatient,
  getGetCurrentPatientQueryKey
} from "@workspace/api-client-react";
import type { PatientProfile, LoginRequest, RegisterRequest } from "@workspace/api-client-react/src/generated/api.schemas";
import { useLocation } from "wouter";
import { useToast } from "@/hooks/use-toast";

interface AuthContextType {
  user: PatientProfile | null;
  isLoading: boolean;
  login: (data: LoginRequest) => void;
  register: (data: RegisterRequest) => void;
  logout: () => void;
  isLoggingIn: boolean;
  isRegistering: boolean;
  isLoggingOut: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: user, isLoading } = useGetCurrentPatient({
    query: {
      retry: false,
    }
  });

  const { mutate: loginMutation, isPending: isLoggingIn } = useLoginPatient({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getGetCurrentPatientQueryKey() });
        toast({ title: "Welcome back!", description: "Successfully logged in." });
        setLocation("/dashboard");
      },
      onError: (error) => {
        toast({ 
          title: "Login failed", 
          description: error.message || "Invalid email or password", 
          variant: "destructive" 
        });
      }
    }
  });

  const { mutate: registerMutation, isPending: isRegistering } = useRegisterPatient({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getGetCurrentPatientQueryKey() });
        toast({ title: "Account created!", description: "Welcome to Cognicare." });
        setLocation("/dashboard");
      },
      onError: (error) => {
        toast({ 
          title: "Registration failed", 
          description: error.message || "Could not create account", 
          variant: "destructive" 
        });
      }
    }
  });

  const { mutate: logoutMutation, isPending: isLoggingOut } = useLogoutPatient({
    mutation: {
      onSuccess: () => {
        queryClient.setQueryData(getGetCurrentPatientQueryKey(), null);
        toast({ title: "Logged out", description: "You have been logged out successfully." });
        setLocation("/");
      }
    }
  });

  const value = {
    user: user ?? null,
    isLoading,
    login: loginMutation,
    register: registerMutation,
    logout: logoutMutation,
    isLoggingIn,
    isRegistering,
    isLoggingOut
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
