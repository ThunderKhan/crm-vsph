import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Eye, EyeOff, Loader2, AlertCircle, ArrowRight } from 'lucide-react'
import { api } from "../../../utils/api"

const LoginForm = ({ title = "Welcome back", subtitle = "Sign in to your CRM workspace." }) => {
    const [showPassword, setShowPassword] = useState(false);
    const [capsLock, setCapsLock] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);
    const [formData, setFormData] = useState({ email: '', password: '' });
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        if (isLoading) return;
        setIsLoading(true);
        setError(null);
        try {
            const res = await api.post("/api/auth/login", {
                email: formData.email,
                password: formData.password,
            });

            if (res.success) {
                const user = res.user;
                localStorage.setItem("vsph_auth_token", res.token);
                localStorage.setItem("vsph_user_id", user.id);
                localStorage.setItem("vsph_user_role", user.role);
                localStorage.setItem("vsph_user_name", user.name);
                localStorage.setItem("vsph_user_email", user.email);
                localStorage.setItem("vsph_user_owner", user.isTenantOwner ? "true" : "false");
                localStorage.setItem("vsph_org_role", user.orgRole || "");
                localStorage.setItem("vsph_tenant_id", user.tenantId || "");
                localStorage.setItem("vsph_tenant_name", user.tenantName || "");
                localStorage.setItem("vsph_tenant_code", user.tenantCode || "");
                localStorage.setItem("vsph_user_modules", JSON.stringify(user.modules ?? null));
                localStorage.setItem("vsph_user_actions", JSON.stringify(user.moduleActions ?? null));

                if (user.role === "SUPER_ADMIN") {
                    navigate("/superadmin");
                } else {
                    navigate("/v2/dashboard");
                }
            } else {
                setError(res.message || "Login failed");
            }
        } catch (err) {
            if (err.status === 401 || err.status === 404) {
                setError("Unable to sign in. Check your email and password, or contact your administrator.");
            } else if (err.status === 403) {
                setError("Access is unavailable. Check your invitation or contact your administrator.");
            } else if (err.status === 429) {
                setError("Too many attempts. Try again later.");
            } else {
                setError("Unable to connect. Please try again.");
            }
        } finally {
            setIsLoading(false);
        }
    }

    const updateCapsLock = (event) => setCapsLock(event.getModifierState("CapsLock"));

    return (
        <section className="crm-login-form" aria-labelledby="login-title">
            <div className="crm-login-heading">
                <h1 id="login-title">{title}</h1>
                <p>{subtitle}</p>
            </div>

            {error && (
                <div role="alert" className="crm-login-error">
                    <AlertCircle size={18} aria-hidden="true" />
                    <span>{error}</span>
                </div>
            )}

            <form onSubmit={handleLogin} aria-busy={isLoading}>
                <div className="crm-login-field">
                    <label htmlFor="email">Work email</label>
                    <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="you@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                    />
                </div>

                <div className="crm-login-field">
                    <div className="crm-login-field-heading">
                        <label htmlFor="password">Password</label>
                        {capsLock && <span id="login-caps-lock" role="status" className="crm-login-caps-lock">Caps Lock is on</span>}
                    </div>
                    <div className="crm-login-password">
                        <input
                            id="password"
                            name="password"
                            type={showPassword ? "text" : "password"}
                            autoComplete="current-password"
                            aria-describedby={capsLock ? "login-caps-lock" : undefined}
                            onKeyDown={updateCapsLock}
                            onKeyUp={updateCapsLock}
                            onBlur={() => setCapsLock(false)}
                            placeholder="Enter your password"
                            value={formData.password}
                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            required
                        />
                        <button
                            type="button"
                            className="crm-login-password-toggle"
                            onClick={() => setShowPassword(visible => !visible)}
                            aria-label={showPassword ? "Hide password" : "Show password"}
                        >
                            <span className="crm-login-toggle-icon" data-visible={!showPassword} aria-hidden="true"><Eye size={19} /></span>
                            <span className="crm-login-toggle-icon" data-visible={showPassword} aria-hidden="true"><EyeOff size={19} /></span>
                        </button>
                    </div>
                </div>

                <button type="submit" disabled={isLoading} className="crm-login-submit" data-loading={isLoading}>
                    <span>{isLoading ? "Signing in…" : "Sign in"}</span>
                    <span className="crm-login-submit-icon" aria-hidden="true">
                        <span className="crm-login-arrow-layer"><ArrowRight size={18} /></span>
                        {isLoading && <span className="crm-login-loading-layer"><Loader2 size={18} className="crm-login-spinner" /></span>}
                    </span>
                </button>
            </form>
            <span className="sr-only" role="status">{isLoading ? "Signing in…" : ""}</span>

            <p className="crm-login-help">Need access? Contact your administrator.</p>
        </section>
    )
}

export default LoginForm
