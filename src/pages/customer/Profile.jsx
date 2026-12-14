import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {ArrowLeft, UserRound, Mail, Phone, Save, RefreshCw, CheckCircle2,} from "lucide-react";
import profileService from "../../services/profileService";
import ThemeToggle from "../../components/common/ThemeToggle";

export default function Profile(){
    const [profile, setProfile] = useState({firstName: "", lastName: "", email: "", phoneNumber: ""});
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const fetchProfile = useCallback(async () => {
        try {
            setLoading(true);
            setError("");
            const data = await profileService.getProfile();
            setProfile({
                firstName: data.firstName || "",
                lastName: data.lastName || "",
                email: data.email || "",
                phoneNumber: data.phoneNumber || "",
            });
        } catch (err) {
            setError(err.response?.data?.message || "unable to load your profile.");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchProfile();
    }, [fetchProfile]);

    const handleChange = (event) => {
        const {name, value} = event.target;
        setProfile((current) => ({
            ...current, [name]: value,
        }));
        setError("");
        setSuccess("");
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError("");
        setSuccess("");
        const firstName = profile.firstName.trim();
        const lastName = profile.lastName.trim();
        const phoneNumber = profile.phoneNumber.trim();

        if(!firstName || !lastName || !phoneNumber){
            setError("Please complete all required fields.");
            return;
        }
        if(!/^[+0-9\s()-]{9,20}$/.test(phoneNumber)){
            setError("Please enter a valid phone number.");
            return;
        }
        try {
            setSaving(true);
            const updated = await profileService.updateProfile({
                firstName, lastName, phoneNumber
            });
            setProfile((current) => ({
                ...current,
                firstName: updated.firstName ?? firstName,
                lastName: updated.lastName ?? lastName,
                phoneNumber: updated.phoneNumber ?? phoneNumber,
            }));
            setSuccess("Your profile has been updated successfully.");
        } catch (err) {
            setError(
                err.response?.data?.message || "Unable to save your profile. Please try again."
            );
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[var(--bg-main)]">
                <div className="text-center">
                    <RefreshCw size={30} className="mx-auto animate-spin text-emerald-700"/>
                    <p className="mt-3 text-sm text-[var(--text-muted)]">
                        Loading your profile...
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[var(--bg-main)]">
            <header className="bg-[var(--bg-card)] border-b border-[var(--border-color)]">
                <div className="max-w-5xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between">
                    <Link to="/customer/dashboard" className="font-bold text-xl">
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
                    <h1 className="text-2xl sm:text-3xl font-bold text-[var(--text-main)]">
                        My Profile
                    </h1>
                    <p className="text-sm text-[var(--text-muted)] mt-2">Manage your personal account information</p>
                </div>
                {error && (
                    <div role="alert" className="mb-5 rounded-lg border border-red-300 bg-red-50 text-red-700 p-4 text-sm">{error}</div>
                )}
                {success && (
                    <div role="status" className="mb-5 rounded-lg border border-emerald-200 bg-emerald-50 text-emerald-800 p-4 text-sm flex items-center gap-2">
                        <CheckCircle2 size={18}/>
                        {success}
                    </div>
                )}
                <div className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl overflow-hidden">
                    <div className="p-6 sm:p-8 border-b border-[var(--border-color)] flex items-center gap-4">
                        <div className="w-14 h-14 rounded-full bg-emerald-100 dark:bg-emerald-900 flex items-center justify-center">
                            <UserRound size={28} className="text-emerald-700 dark:text-emerald-300"/>
                        </div>
                        <div>
                            <h2 className="font-bold text-lg text-[var(--text-main)]">
                                Personal information
                            </h2>
                            <p className="text-sm text-[var(--text-muted)]">Update your account details below</p>
                        </div>
                    </div>
                    <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <div>
                                <label htmlFor="firstName" className="block text-sm font-medium text-[var(--text-main)] mb-2">
                                    First name
                                </label>
                                <input id="firstName" name="firstName" value={profile.firstName} onChange={handleChange} required disabled={saving} autoComplete="given-name" className="w-full rounded-lg border border-[var(--border-color)] bg-transparent px-4 py-3 text-[var(--text-main)] outline-none focus:border-emerald-600"/>
                            </div>
                            <div>
                                <label htmlFor="lastName" className="block text-sm font-medium text-[var(--text-main)] mb-2">
                                    Last name
                                </label>
                                <input id="lastName" name="lastName" value={profile.lastName} onChange={handleChange} required disabled={saving} autoComplete="family-name" className="w-full rounded-lg border border-[var(--border-color)] bg-transparent px-4 py-3 text-[var(--text-main)] outline-none focus:border-emerald-600"/>
                            </div>
                        </div>
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-[var(--text-main)] mb-2">Email address</label>
                            <div className="relative">
                                <Mail size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"/>
                                <input id="email" type="email" value={profile.email} readOnly className="w-full rounded-lg border border-[var(--border-color)] bg-[var(--bg-secondary)] px-4 py-3 pl-10 text-[var(--text-muted)] cursor-not allowed"/>
                            </div>
                            <p className="text-xs text-[var(--text-muted)] mt-2">Contact support or use email verification to change your email</p>
                        </div>
                        <div>
                            <label htmlFor="phoneNumber" className="block text-sm font-medium text-[var(--text-main)] mb-2">
                                Phone number
                            </label>
                            <div className="relative">
                                <Phone size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"/>
                                <input id="phoneNumber" name="phoneNumber" type="tel" value={profile.phoneNumber} onChange={handleChange} required disabled={saving} autoComplete="tel" placeholder="+254XXXXXXXXXX" className="w-full rounded-lg border border-[var(--border-color)] bg-transparent px-4 py-3 pl-10 text-[var(--text-main)] outline-none focus:border-emerald-600"/>
                            </div>
                        </div>
                        <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-[var(--border-color)]">
                            <button type="submit" disabled={saving} className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-700 px-6 py-3 font-semibold text-white hover:bg-emerald-800 disabled:opacity-60">
                                {saving ? (
                                    <RefreshCw size={18} className="animate-spin"/>
                                ) : (
                                    <Save size={18}/>
                                )}
                            </button>
                            <button type="button" onClick={fetchProfile} disabled={saving} className="rounded-lg border border-[var(--border-color)] px-6 py-3 text-[var(--text-main)] hover:bg-[var(--bg-secondary)]">
                                Reset changes
                            </button>
                        </div>
                    </form>
                </div>
            </main>
        </div>
    );
}