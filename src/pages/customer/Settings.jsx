import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft,Bell,LockKeyhole,ShieldCheck,Eye,EyeOff,Save,RefreshCw,LogOut,CheckCircle2, } from "lucide-react";
import settingsService from "../../services/settingsService";
import { useAuth } from "../../context/AuthContext";
import ThemeToggle from "../../components/common/ThemeToggle";

const defaultPreferences = {
    orderUpdates: true,
    promotions: false,
    deliveryUpdates: true,
    emailNotifications: true,
    smsNotifications: true,
};

export default function Settings(){
    const {logout} = useAuth();
    const [preferences, setPreferences] = useState(defaultPreferences);
    const [passwords, setPasswords] = useState({currentPassword: "", newPassword: "", confirmPassword: "",});
    const [showPassword, setShowPasswords] = useState({current: false, new: false, confirm: false});
    const [loading, setLoading] = useState(true);
    const [savingPreferences,setSavingPreferences] = useState(false);
    const [changingPassword, setChangingPassword] = useState(false);
    const [revokingSessions, setRevokingSessions] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const fetchSettings = useCallback(async () => {
        try {
            setLoading(true);
            setError("");
            const data = await settingsService.getSettings();
            setPreferences({...defaultPreferences, ...(data.notifications || {})});
        } catch (err) {
            setError(
                err.response?.data?.message || "Unable to load your account settings."
            );
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchSettings();
    }, [fetchSettings]);

    const handlePasswordChange = (event) => {
        const {name, value} = event.target;
        setPasswords((current) => ({
            ...current,[name]: value,
        }));
        setError("");
        setSuccess("");
    };

    const handlePreferenceChange = async (event) =>{
        const {name, checked} = event.target;
        setPreferences((current) => ({
            ...current,
            [name]: checked,
        }));
        setError("");
        setSuccess("");
    };
    const togglePasswordVisibility = (field) => {
        setShowPasswords((current) => ({
            ...current,
            [field]: !current[field],
        }));
    };

    const savePreferences = async (event) => {
        event.preventDefault();
        setError("");
        setSuccess("");

        try {
            setSavingPreferences(true);
            const updated = await settingsService.updateNotifications(preferences);
            setPreferences({
                ...defaultPreferences,
                ...(updated.notifications || preferences),
            });
            setSuccess("Notification preferences saved.");
        } catch (err) {
            setError(
                err.response?.data?.message || "Unable to save notification preferences."
            );
        } finally {
            setSavingPreferences(false);
        }
    };

    const changePassword = async (event) => {
        event.preventDefault();
        setError("");
        setSuccess("");

        if (
            !passwords.currentPassword || 
            !passwords.newPassword ||
            !passwords.confirmPassword
        ) {
            setError("Please complete all password fields.");
            return;
        }

        if (passwords.newPassword.length < 12){
            setError("Your new password must contain at least 12 characters.");
            return;
        }
        if (passwords.newPassword !== passwords.confirmPassword){
            setError("The new password do not match.");
            return;
        }
        if(passwords.currentPassword === passwords.newPassword){
            setError("Your new password must be different from the current password.");
            return;
        }
        try {
            setChangingPassword(true);
            await settingsService.changePassword({
                currentPassword: passwords.currentPassword, 
                newPassword: passwords.newPassword
            });
            setPasswords({
                currentPassword: "",
                newPassword: "",
                confirmPassword: "",
            });

            setSuccess("Your password has been changed successfully.");
        } catch (err) {
            setError(
                err.response?.data?.message || "Unable to change your password."
            );
        } finally {
            setChangingPassword(false);
        }
    };
    const revokeOtherSessions = async () => {
        const confirmed = window.confirm("This will sign out other active sessions. Continue?");
        if(!confirmed) return;
        setError("");
        setSuccess("");

        try {
            setRevokingSessions(true);
            await settingsService.logoutAllSessions();
            setSuccess("Your other active sessions have been revoked.");
        } catch (err){
            setError(
                err.response?.data?.message || "Unable to revoke other sessions."
            );
        } finally {
            setRevokingSessions(false);
        }
    };

    const signOut = async () => {
        try {
            await logout();
        } finally {
            window.location.assign("/login");
        }
    };

    if(loading){
        return (
            <div className="min-h-screen flex items-center justify-center bg-[var(--bg-main)]">
                <div className="text-center">
                    <RefreshCw size={30} className="mx-auto animate-spin text-emerald-700"/>
                    <p className="mt-3 text-sm text-[var(--text-muted)]">
                        Loading account settings...
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="main-h-screen flex items-center justify-center bg-[var(--bg-main)]">
            <header className="bg-[var(--bg-card)] border-b border-[var(--border-color)]">
                <div className="max-w-5xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between">
                    <Link to="/customer/dashboard" className="text-xl font-bold">
                      <span className="text-emerald-700">Swift</span>
                      <span className="text-yellow-500">Bazaar</span>
                    </Link>
                    <ThemeToggle/>
                </div>
            </header>
            <main className="max-w-5xl mx-auto px-5 sm:px-8 py-8">
                <Link to="/customer/dashboard" className="inline-flex items-center gap-2 text-sm text-emerald-700 hover:underline mb-6">
                  <ArrowLeft size={17}/>
                  Back to dashboard
                </Link>
                <div className="mb-8">
                    <h1 className="text-2xl sm:text-3xl font-bold text-[var(--text-main)]">Account settings</h1>
                    <p className="text-sm text-[var(--text-muted)] mt-2">Manage your security and notification preferences.</p>
                </div>
                {error && (
                    <div role="alert" className="mb-5 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                        {error}
                    </div>
                )}
                {success && (
                    <div role="status" className="mb-5 rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800 flex-center gap-2">
                        <CheckCircle2 size={18}/>
                        {success}
                    </div>
                )}
                <section className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl p-6 sm:p-8 mb-6">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-11 h-11 rounded-lg bg-emerald-100 dark:bg-emerald-900 flex items-center justify-center">
                            <LockKeyhole className="text-emerald-700 dark:text-emerald-300"/>
                        </div>
                        <div>
                            <h2 className="font-bold text-lg text-[var(--text-main)]">Change password</h2>
                            <p className="text-sm text-[var(--text-muted)]">Keep your account protected with a strong password.</p>
                        </div>
                    </div>
                    <form onSubmit={changePassword} className="space-y-5">
                        <PasswordField label="current password" name="currentPassword" value={passwords.currentPassword} visiblr={setShowPasswords.current} onChange={handlePasswordChange} onToggle={() => togglePasswordVisibility("current")} autoComplete="current-password"/>
                        <PasswordField label="New password" name="newPassword" value={passwords.newPassword} visible={setShowPasswords.new} onChange={handlePasswordChange} onToggle={() => togglePasswordVisibility("new")} autoComplete="new-password"/>
                        <PasswordField label="Confirm new password" name="confirmPassword" value={passwords.confirmPassword} visible={setShowPasswords.confirm} onChange={handlePasswordChange} onToggle={()=> togglePasswordVisibility("confirm")} autoComplete="new-password"/>
                        <p className="text-xs text-[var(--text-muted)]">Use at least 12 characters. A longer unique passphrase is recommended.</p>
                        <button type="submit" disabled={changingPassword} className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-6 py-3 text-white font-semibold hover:bg-emerald-800 disabled:opacity-60">
                            {changePassword ? (
                                <RefreshCw size={17} className="animate-spin"/>
                            ) : (
                                <Save size={17}/>
                            )}
                            {changePassword ? "Changing..." : "Change password"}
                        </button>           
                    </form>
                </section>
                <section className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl p-6 sm:p-8 mb-6">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-11 h-11 rounded-lg bg-yellow-100 flex items-center justify-center">
                            <Bell className="text-yellow-700"/>
                        </div>
                        <div>
                            <h2 className="font-bold text-lg text-[var(--text-main)]">Notification preferences</h2>
                            <p className="text-sm text-[var(--text-muted)]">Choose which updates you want to receive</p>
                        </div>
                    </div>
                    <form onSubmit={savePreferences} className="space-y-5">
                        <Preference name="orderUpdates" checked={preferences.orderUpdates} onChange={handlePreferenceChange} title="Order updates" description="Receive updates when your orders change status."/>
                        <Preference name="deliveryUpdates" checked={preferences.deliveryUpdates} onChange={handlePreferenceChange} title="Delivery updates" description="Receive updates about your deliveries."/>
                        <Preference name="promotions" checked={preferences.promotions} onChange={handlePreferenceChange} title="Promotions and offers" description="Receive information about offers and marketplace promotions."/>
                        <div className="border-t border-[var(--border-color)] pt-5">
                            <h3 className="font-semibold text-sm text-[var(--text-main)] mb-4">Notification channels</h3>
                            <Preference name="emailNotifications" checked={preferences.emailNotifications} onChange={handlePreferenceChange} title="Email notifications" description="Receive supported notifications by email"/>
                            <div className="mt-5">
                                <Preference name="smsNotifications" checked={preferences.smsNotifications} onChange={handlePreferenceChange} title="SMS notifications" description ="Receive supported notifications by text message."/>
                            </div>
                        </div>
                        <button type="submit" disabled={savingPreferences} className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-6 py-3 text-white font-semibold hover:bg-emerald-800 disabled:opacity-60">
                            {savingPreferences ? (
                                <RefreshCw size={17} className="animate-spin"/>
                            ) : (
                                <Save size={17}/>
                            )}
                            {savingPreferences ? "Saving..." : "Save preferences"}
                        </button>
                    </form>
                </section>
                <section className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl p-6 sm:p-8 mb-6">
                    <div className="flex items-center gap-3 mb-5">
                        <ShieldCheck className="text-emerald-700" size={25}/>
                        <div>
                            <h2 className="font-bold text-lg text-[var(--text-main)]">Session security</h2>
                            <p className="text-sm text-[var(--text-muted)]">Manage other active sessions on your account.</p>
                        </div>
                    </div>
                    <p className="text-sm text-[var(--text-muted)] mb-5">
                        If you have signed in on another device, you can revoke those sessions. This action should leave your current session active.
                    </p>
                    <button type="button" onClick={revokeOtherSessions} disabled={revokingSessions} className="rounded-lg border border-[var(--border-color)] px-5 py-3 text-sm font-semibold text-[var(--text-main)] hover:bg-[var(--bg-secondary)] disabled:opacity-60">
                        {revokingSessions ? "Revoking sessions..." : "Sign out other devices"}
                    </button>
                </section>
                <section className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl p-6 sm:p-8">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <div>
                            <h2 className="font-bold text-lg text-[var(--text-main)]">Sign out</h2>
                            <p className="text-sm text-[var(--text-muted)] mt-1">Sign out of your current SwiftBazaar account.</p>
                        </div>
                        <button type="button" onClick={signOut} className="inline-flex items-center justify-center gap-2 rounded-lg bg-red-600 px-5 py-3 text-white font-semibold hover:bg-red-700">
                            <LogOut size={18}/>
                            Sign out
                        </button>
                    </div>
                </section>
            </main>
        </div>
    );
}

function PasswordField({
    label, name, value, visible, onChange, onToggle, autoComplete,
}) {
    return (
        <div>
            <label htmlFor={name} className="block text-sm font-medium text-[var(--text-mian)] mb-2">{label}</label>
            <div className="relative">
                <input id={name} name={name} type={visible ? "text" : "password"} value={value} onChange={onChange} autoComplete={autoComplete} required className="w-full rounded-lg border border-[var(--border-color)] bg-transparent px-4 py-3 pr-12 text-[var(--text-main)] outline-none focus:border-emerald-600"/>
                <button type="button" onClick={onToggle} aria-label={visible ? "Hide password" : "Show password"} className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]">
                  {visible ? <EyeOff size={19}/> : <Eye size={19}/>}
                </button>
            </div>
        </div>
    );
}

function Preference({
    name, checked, onChange, title, description
}) {
    return (
        <label className="flex item-start justify-between gap-5 cursor-pointer">
            <div>
                <p className="font-medium text-sm text-[var(--text-main)]">{title}</p>
                <p className="text-xs text-[var(--text-muted)] mt-1">{description}</p>
            </div>
            <input type="checkbox" name={name} checked={checked} onChange={onChange} className="mt-1 h-5 w-5 shrink-0 accent-emerald-700"/>
        </label>
    );
}