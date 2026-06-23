import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Lock, Mail, ShieldCheck } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const AdminLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();
  const [csrfToken, setCsrfToken] = useState("");

  useEffect(() => {
    if (localStorage.getItem("portal_admin") === "true") {
      navigate("/admin/panel");
      return;
    }

    fetch(`http://${window.location.hostname}:5001/api/csrf-token`, { credentials: 'include' })
      .then(res => res.json())
      .then(data => setCsrfToken(data.csrfToken));
  }, [navigate]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch(`http://${window.location.hostname}:5001/api/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-csrf-token': csrfToken
        },
        credentials: 'include',
        body: JSON.stringify({ email, password, _csrf: csrfToken })
      });
      const data = await response.json();

      if (response.ok && data.success) {
        localStorage.setItem("portal_admin", "true");
        localStorage.setItem("portal_role", data.user.role);
        toast({ title: "Giriş başarılı!", description: "Yönetim paneline yönlendiriliyorsunuz." });
        navigate("/admin/panel");
      } else {
        toast({ title: "Hata!", description: data.error || "Geçersiz e-posta veya şifre.", variant: "destructive" });
      }
    } catch (err) {
      toast({ title: "Bağlantı Hatası", description: "Sunucuya bağlanılamadı.", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <section className="py-20 flex items-center justify-center min-h-[70vh]">
        <div className="w-full max-w-md mx-auto px-4">
          <div className="card-elevated p-8">
            <div className="text-center mb-8">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <ShieldCheck className="w-8 h-8 text-primary" />
              </div>
              <h1 className="font-display font-bold text-2xl">Yönetim Paneli</h1>
              <p className="text-sm text-muted-foreground mt-2">Yetkili hesabınızla giriş yapın</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <input type="hidden" name="_csrf" value={csrfToken} />
              <div>
                <Label htmlFor="email">E-posta</Label>
                <div className="relative mt-1.5">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="admin@techtoplulugu.edu.tr"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-10"
                    required
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="password">Şifre</Label>
                <div className="relative mt-1.5">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="password"
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10"
                    required
                  />
                </div>
              </div>
              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? "Giriş yapılıyor..." : "Giriş Yap"}
              </Button>
            </form>

          </div>
        </div>
      </section>
    </Layout>
  );
};

export default AdminLogin;
