import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useNavigate, useLocation } from "react-router-dom";
import { Gem, Lock, Mail, ShieldAlert, KeyRound } from "lucide-react";
import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";

const loginSchema = z.object({
  email: z.string().email("Please enter a valid admin email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type LoginFormData = z.infer<typeof loginSchema>;

export const AdminLoginPage: React.FC = () => {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const toast = useToast();

  const from = (location.state as any)?.from?.pathname || "/admin/dashboard";

  React.useEffect(() => {
    if (isAuthenticated) {
      navigate(from, { replace: true });
    }
  }, [isAuthenticated, navigate, from]);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "admin@jagadishjewellers.com",
      password: "admin123",
    },
  });

  const onSubmit = async (data: LoginFormData) => {
    try {
      await login(data.email, data.password);
      toast.success("Welcome Back", "Staff session authenticated successfully.");
      navigate(from, { replace: true });
    } catch (err: any) {
      const message = err?.response?.data?.message || err?.message || "Invalid credentials.";
      toast.error("Authentication Failed", message);
    }
  };

  const setDemoUser = (email: string) => {
    setValue("email", email);
    setValue("password", "admin123");
  };

  return (
    <div className="min-h-screen bg-[#1E1E1E] flex flex-col justify-center items-center p-4">
      <div className="w-full max-w-md bg-white border-2 border-[#D4AF37] p-8 space-y-6 shadow-2xl">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 bg-[#1E1E1E] text-[#D4AF37] flex items-center justify-center mx-auto border border-[#D4AF37]">
            <Gem className="w-7 h-7" />
          </div>
          <h2 className="font-serif font-bold text-2xl text-[#1E1E1E]">JAGADISH JEWELLERS</h2>
          <span className="text-[10px] text-[#997508] tracking-widest uppercase font-bold block">
            ADMIN STAFF PORTAL • JWT AUTH
          </span>
        </div>

        {/* Demo Helper Pill */}
        <div className="bg-[#FAF9F6] border border-gray-200 p-3 text-[11px] space-y-2">
          <div className="flex items-center gap-1.5 font-bold text-[#1E1E1E] uppercase">
            <KeyRound className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Demo Login Credentials (Password: admin123)</span>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setDemoUser("admin@jagadishjewellers.com")}
              className="flex-1 bg-white border border-gray-300 py-1 hover:border-[#D4AF37] text-gray-700 font-mono text-[10px]"
            >
              Super Admin
            </button>
            <button
              type="button"
              onClick={() => setDemoUser("catalogue@jagadishjewellers.com")}
              className="flex-1 bg-white border border-gray-300 py-1 hover:border-[#D4AF37] text-gray-700 font-mono text-[10px]"
            >
              Catalogue Mgr
            </button>
          </div>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input
            label="Staff Email"
            type="email"
            {...register("email")}
            error={errors.email?.message}
            leftIcon={<Mail className="w-4 h-4" />}
            required
          />

          <Input
            label="Password"
            type="password"
            {...register("password")}
            error={errors.password?.message}
            leftIcon={<Lock className="w-4 h-4" />}
            required
          />

          <Button
            type="submit"
            variant="gold"
            size="lg"
            className="w-full"
            isLoading={isSubmitting}
          >
            Authenticate Staff Session
          </Button>
        </form>

        <div className="text-center pt-2 border-t border-gray-100">
          <a href="/" className="text-xs text-gray-500 hover:text-[#D4AF37]">
            ← Return to Public Catalogue Website
          </a>
        </div>
      </div>
    </div>
  );
};
