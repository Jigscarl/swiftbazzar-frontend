import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {ArrowLeft,MapPin, Plus,Pencil,Trash2,Star,RefreshCw,X,Save,} from "lucide-react";
import addressService from "../../services/addressService";
import ThemeToggle from "../../components/common/ThemeToggle";

const initialForm= {
    recipientName: "",
    phoneNumber: "",
    addressLine1: "",
    addressLine2: "",
    city: "",
    county: "",
    postalCode: "",
    deliveryInstructions: "",
    isDefault: false,
};

export default function Addresses(){
    const [addresses, setAddresses] = useState([]);
    const [form, setForm] = useState(initialForm);
    const [editingId, setEditingId] = useState(null);
    const [showForm, setShowForm] = useState(false);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const fetchAddresses = useCallback(async () => {
        try {
            setLoading(true);
            setError("");
            const response = await addressService.getAll();
            const records = Array.isArray(response) ? response : response.item || [];
            setAddresses(records);
        } catch (err) {
            setError(
                err.response?.data?.message || "Unable to load your saved addresses"
            );
        } finally{
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchAddresses();
    }, [fetchAddresses]);

    const handleChange = (event) => {
        const {name, value, type, checked} = event.target;
        setForm((current) => ({
            ...current,
            [name]: type === "checkbox" ? checked : value,
        }));
        setError("");
        swtSuccess("");
    };
    const openCreateForm = () => {
        setEditingId(null);
        setForm(initialForm);
        setShowForm(true);
        setError("");
        setSuccess("");
    };
    const openEditForm = (address) => {
        setEditingId(address.id);
        setForm({
            recipientName: address.recipientName || "",
            phoneNumber: address.phoneNumber || "",
            addressLine1: address.addressLine1 || "",
            addressLine2: address.addressLine2 || "",
            city: address.city || "",
            county: address.county || "",
            postalCode: address.postalCode || "",
            deliveryInstructions: address.deliveryInstructions || "",
            isDefault: Boolean(address.isDefault),
        });

        setShowForm(true);
        setError("");
        setSuccess("");
    };

    const closeForm = () => {
        setShowForm(false);
        setEditingId(null);
        setForm(initialForm);
        setError("");
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError("");
        setSuccess("");

        if(
            !form.recipientName.trim() ||
            !form.phoneNumber.trim() ||
            !form.addressLine1.trim() ||
            !form.city.trim() ||
            !form.county.trim()
        ){
            setError("Please complete all required fields.");
            return;
        }
        try {
            setSaving(true);

            const payload= {
                ...form,
                recipientName: form.recipientName.trim(),
                phoneNumber: form.phoneNumber.trim(),
                addressLine1: form.addressLine1.trim(),
                addressLine2: form.addressLine2.trim(),
                city: form.city.trim(),
                county: form.county.trim(),
                postalCode: form.postalCode.trim(),
                deliveryInstructions: form.deliveryInstructions.trim(),
            };
            if (editingId) {
                await addressService.update(editingId, payload);
                setSuccess("Address updated successfully.");
            } else {
                await addressService.create(payload);
                setSuccess("Address added successfully.");
            }
            closeForm();
            await fetchAddresses();
        } catch (err) {
            setError(
                err.response?.data?.message || "Unable to save this address."
            );
        } finally {
            setSaving(false);
        }
    };

    const handleSetDefault = async (addressId) => {
        try {
            setError("");
            setSuccess("");
            await addressService.setDefault(addressId);
            await fetchAddresses();
            setSuccess("Default delivery address updated.");
        } catch (err) {
            setError(
                err.response?.data?.message || "Unable to update the default address."
            );
        }
    };

    const handleDelete = async (addressId) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this address."
        );

        if(!confirmed) return;

        try {
            setError("");
            setSuccess("");
            await addressService.delete(addressId);
            await fetchAddresses();

            setSuccess("Address deleted successfully.");
        } catch (err) {
            setError(
                err.response?.data.message || "Unable to delete this address."
            );
        }
    };

    return(
        <div className="min-h-screen bg-[var(--bg-main)]">
            <header className="bg-[var(--bg-card)] border-b border-[var(--border-color)]">
                <div className="max-w-6xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between">
                    <Link to="/customer/dashboard" className="text-xl font-bold">
                      <span className="text-emerald-700">Swift</span>
                      <span className="text-yellow-500">Bazaar</span>
                    </Link>
                    <ThemeToggle/>
                </div>
            </header>
            <main className="max-w-6xl mx-auto px-5 sm:px-8 py-8">
                <Link to="/customer/dashboard" className="inline-flex items-center gap-2 text-sm text-emerald-700 hover:underline mb-6">
                  <ArrowLeft size={17}/>
                  Back to dashboard
                </Link>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-8">
                    <div>
                        <h1 className="text-2xl sm:text-3xl font-bold text-[var(--text-main)]">
                            My delivery address
                        </h1>
                        <p className="text-sm text-[var(--text-muted)] mt-2">Manage the locations where you receive your orders.</p>
                    </div>
                    <button onClick={openCreateForm} className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-700 px-5 py-3 text-white font-semibold hover:bg-emerald-800">
                        <Plus size={19}/>
                        Add address
                    </button>
                </div>
                {error && (
                    <div role="alert" className="mb-5 p-4 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm">
                        {error}
                    </div>
                )}
                {success && (
                    <div role="status" className="mb-5 p-4 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm">
                        {success}
                    </div>
                )}
                {showForm && (
                    <section className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl p-6 mb-8">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-lg font-bold text-[var(--text-main)]">
                                {editingId ? "Edit address" : "Add a delivery address"}
                            </h2>
                            <button type="button" onClick={closeForm} aria-label="Close address form" className="p-2 rounded-lg hover:bg-[var(--bg-secondary)]">
                                <X size={20}/>
                            </button>
                        </div>
                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                <Field label="Recipient name" name="recipientName" value={form.recipientName} onChange={handleChange} required/>
                                <Field label="Phone number" name="phoneNumber" value={form.phoneNumber} onChange={handleChange} placeholder="+254X XXX XXX XXX" required/>
                                <Field label="Address line 1" name="addressLine1" value={form.addressLine1} onChange={handleChange} placeholder="Building, street or estate" required/>
                                <Field label="Address line 2" name="addressLine2" value={form.addressLine2} onChange={handleChange} placeholder="Apartment, floor or landmark"/>
                                <Field label="city or town" name="city" value={form.city} onChange={handleChange} required/>
                                <Field label="County" name="county" value={form.county} onChange={handleChange} required/>
                                <Field label="postal code" name="postalCode" value={form.postalCode} onChange={handleChange}/>
                            </div>
                            
                                <label className="flex items-center gap-3 text-sm text-[var(--text-main)]">
                                    <input type="checkbox" name="isDefault" checked={form.isDefault} onChange={handleChange} className="accent-emerald-700"/>
                                    Set as my default delivery address
                                </label>
                                <div className="flex flex-wrap gap-3">
                                    <button type="submit" disabled={saving} className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-6 py-3 text-white font-semibold hover:bg-emerald-800 disabled:opacity-60">
                                        {saving ? (
                                            <RefreshCw size={17} className="animate-spin"/>
                                        ) : (
                                            <Save size={17}/>
                                        )}
                                        {saving ? "Saving..." : "Save address"}
                                    </button>
                                    <button type="button" onClick={closeForm} disabled={saving} className="rounded-lg border border-[var(--border-color)] px-6 py-3 text-[var(--text-main)]">
                                        Cancel
                                    </button>
                                </div>
                            </form>
                    </section>
                )}
                {loading ? (
                    <div className="py-16 text-center">
                        <RefreshCw size={30} className="mx-auto animate-spin text-emerald-700"/>
                        <p className="mt-3 text-sm text-[var(--text-muted)]">Loading saved addresses...</p>
                    </div>
                ) : addresses.length === 0 ? (
                    <div className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl p-10 text-center">
                        <MapPin size={42} className="mx-auto text-[var(--text-muted)] mb-4"/>
                        <h2 className="font-bold text-lg text-[var(--text-main)]">No saved addresses</h2>
                        <p className="text-sm text-[var(--text-muted)] mt-2">Add a delivery address to make future checkouts easier.</p>
                        <button onClick={openCreateForm} className="mt-5 rounded-lg bg-emerald-700 px-5 py-3 text-white font-semibold">
                            Add your first address
                        </button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        {addresses.map((addresses) => (
                            <article key={addresses.id} className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl p-6">
                                <div className="flex justify-between items-start gap-3">
                                    <div className="flex items-center gap-3">
                                        <div className="w-11 h-11 rounded-lg bg-emerald-100 dark:bg-emerald-900 flex items-center justify-center">
                                            <MapPin size={22} className="text-emerald-700 dark:text-emerald-300"/>
                                        </div>
                                        <div>
                                            <h2 className="font-bold text-[var(--text-main)]">{address.recipientName}</h2>
                                            <p className="text-sm text-[var(--text-muted)]">{address.phoneNumber}</p>
                                        </div>
                                    </div>
                                    {address.isDefault && (
                                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
                                            <Star size={13}/>
                                            Default
                                        </span>
                                    )}
                                </div>
                                <div className="mt-5 text-sm text-[var(--text-muted)] space-y-1">
                                    <p>
                                        {address.addressLine1}
                                    </p>
                                    {address.addressLine2 && (
                                        <p>{addressLine2}</p>
                                    )}
                                    <p>
                                        {[address.city, address.county].filter(Boolean).join(", ")}
                                    </p>
                                    {address.postalCode && (
                                        <p>{address.postalCode}</p>
                                    )}
                                    {address.deliveryInstructions && (
                                        <p className="pt-2">Instructions: {address.deliveryInstructions}</p>
                                    )}
                                </div>
                                <div className="flex flex-wrap gap-3 mt-6 pt-5 border-t border-[var(--border-color)]">
                                    <button onClick={() => openEditForm(addresses)} className="inline-flex items-center gap-2 text-sm font-medium text-emerald-700 hover:underline">
                                        <Pencil size={16}/>
                                        Edit
                                    </button>
                                    {!address.isDefault && (
                                        <button onClick={() => handleSetDefault(address.id)} className="text-sm font-medium text-[var(--text-main)] hover:underline">
                                            Set as default
                                        </button>
                                    )}
                                    <button onClick={() => handleDelete(address.id)} className="inline-flex items-center gap-2 text-sm font-medium text-red-600 hover: underline ml-auto">
                                        <Trash2 size={16}/>
                                        Delete
                                    </button>
                                </div>
                            </article>
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
}

function Field({
    label, name, value, onChange, placeholder, required = false
}){
    return (
        <div>
            <label htmlFor={name} className="block text-sm font-medium text-[var(--text-main)] mb-2">
                {label}
            </label>
            <input id={name} name={name} value={value} onChange={onChange} placeholder={placeholder} required={required} className="w-full rounded-lg border border-[var(--border-color)] bg-transparent px-4 py-3 text-[var(--text-main)] outline-none focus:border-emerald-600"/>
        </div>
    );
}