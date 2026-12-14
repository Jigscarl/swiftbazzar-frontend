import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {ArrowLeft, FileText,Upload,RefreshCw,Trash2,CheckCircle2,Clock3,AlertCircle,ShieldCheck} from "lucide-react";
import vendorVerificationService from "../../services/vendorVerificationService";
import ThemeToggle from "../../components/common/ThemeToggle";

const MAX_FILE_SIZE = 10 * 1024 * 1024;

const allowedTypes = ["application/pdf","image/jpeg","image/png",];
const documentTypes = [
    { value: "BusinessRegistration", label: "Business registration certificate"},
    {value: "BusinessPermit", label: "Business permit"},
    {value: "OwnerIdentity", label: "Owner or representative identification"},
    {value: "Other", label: "Other requested document"},
];

const statusConfig = {
    Pending: {
        label: "Pending review",
        icon: "Clock3",
        className: "bg-yellow-50 text-yellow-800 border-yellow-200",
    },
    UnderReview: {
        label: "Under review",
        icon: Clock3,
        className: "bg-blue-50 text-blue-50 text-blue-800 border-blue-200",
    },
    Approved: {
        label: "Approved",
        icon: CheckCircle2,
        className: "bg-emerald-50 text-emerald-800 border-emerald-200",
    },
    Rejected: {
         label: "Rejected",
         icon: AlertCircle,
         className: "bg-red-50 text-red-800 border-red-200"
    },
    ChangesRequested: {
        label: "Changes requested",
        icon: AlertCircle,
        className: "bg-orange-50 text-orange-800 border-orange-200",
    },
};

export default function VendorVerification(){
    const [documents, setDocuments] = useState([]);
    const [documentType, setDocumentType] = useState("");
    const [file, setFile] = useState(null);
    const [notes, setNotes] = useState("");
    const [loading, setLoading] = useState(true);
    const [uploading, setUploading] = useState(false);
    const [deletingId, setDelectingId] = useState(null);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const fetchDocuments = useCallback (async () => {
        try {
            setLoading(true);
            setError("");
            const response = await vendorVerificationService.getDocuments();
            const records = Array.isArray(response)? response : response.item || [];
            setDocuments(records);
        } catch (err) {
            setError(
                err.response?.data?.message || "Unable to load verification documents."
            );
        } finally {setLoading(false)}
    }, []);

    useEffect(() => {
        fetchDocuments();
    }, [fetchDocuments]);

    const handleFileChange = (event) => {
        const selectedFile = event.target.files?.[0];
        setFile(null);
        setError("");
        setSuccess("");
        if (!selectedFile) return;
        if (!allowedTypes.includes(selectedFile.type)) {
            setError("Only PDF, JPEG and PNG files are accepted.");
            event.target.value = "";
            return;
        }
        if (selectedFile.size > MAX_FILE_SIZE) {
            setError("The selected file exceeds the 10MB limit.");
            event.target.value = "";
            return;
        }
        setFile(selectedFile);
    };

    const handleUpload = async (event) => {
        event.preventDefault();
        setError("");
        setSuccess("");

        if (!documentType || !file){
            setError("Select a document type and choose a file.");
            return;
        }
        try {
            setUploading(true);
            await vendorVerificationService.uploadDocument({
                documentType,
                file,
                notes,
            });
            setFile(null);
            setDocumentType("");
            setNotes("");

            const fileInput = document.getElementById("verification-file");
            if(fileInput) fileInput.value = "";
            await fetchDocuments();
            setSuccess("Your document was uploaded successfully.");
        } catch(err) {
            setError(
                err.response?.data?.message || "Unable to upload the document. Please try again."
            );
        } finally {
            setUploading(false);
        }
    };
    const handleDelete = async (document) => {
        if (document.status === "Approved") {
            setError("Approved documents cannot be deleted here.");
            return;
        }
        const confirmed = window.confirm("Are you sure you want to delete this submitted document?");
        if (!confirmed) return;
        try {
            setDelectingId(document.id);
            setError("");
            setSuccess("");

            await vendorVerificationService.deleteDocument(document.id);
            await fetchDocuments();
            setSuccess("Document deleted successfully.");
        } catch (err) {
            setError(
                err.response?.data?.message || "Unable to delete this document."
            );
        } finally {
            setDelectingId(null);
        }
    };

    return (
        <div className="min-h-screen bg-[var(--bg-main)]">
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
                <Link to="/customer/become-vendor" className="inline-flex items-center gap-2 text-sm text-emerald-700 hover:underline mb-6">
                  <ArrowLeft size={17}/>
                  Back to vendor application
                </Link>
                <div className="mb-8">
                    <div className="w-14 h-14 rounded-xl bg-emerald-100 dark:bg-emerald-900 flex items-center justify-center mb-4">
                        <ShieldCheck size={28} className="text-emerald-700 dark:text-emerald-300"/>
                    </div>
                    <h1 className="text-2xl sm:text-3xl font-bold text-[var(--text-main)]">Vendor verification documents</h1>
                    <p className="text-sm text-[var(--text-muted)] mt-2 max-w-2xl">Submit the documents requested for your vendor application. Our team will review each submission.</p>
                </div>
                {error && (
                    <div role="alert" className="mb-5 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                        {error}
                    </div>
                )}
                {success && (
                    <div role="status" className="mb-5 rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
                        {success}
                    </div>
                )}
                <section className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl p-6 sm:p-8 mb-7">
                    <div className="flex items-center gap-3 mb-6">
                        <Upload size={23} className="text-emerald-700"/>
                        <div>
                            <h2 className="font-bold text-lg text-[var(--text-main)]">Upload a document</h2>
                            <p className="text-sm text-[var(--text-muted)]">PDF, JPEG or PNG. Maximum file size: 10MB.</p>
                        </div>
                    </div>
                    <form onSubmit={handleUpload} className="space-y-5">
                        <div>
                            <label htmlFor="documentType" className="block text-sm font-medium text-[var(--text-main)] mb-2">Document type</label>
                            <select id="documentType" value={documentType} onChange={(event) => setDocumentType(event.target.value)} required disabled={uploading} className="w-full rounded-lg border border-[var(--border-color)] bg-[var(--bg-card)] px-4 py-3 text-[var(--text-main)] outline-none focus:border-emerald-600">
                                <option value="">Select document type</option>
                                {documentTypes.map((type) => (
                                    <option key={type.value} value={type.value}>{type.label}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label htmlFor="verification-file" className="block text-sm font-medium text-[var(--text-main)] mb-2">Choose document</label>
                            <input id="verification-file" type="file" accept=".pdf,.jpg,.png,application/pdf,image/jpeg,image/png" onChange={handleFileChange} required disabled={uploading} className="w-full rounded-lg border border-[var(--border-color)] bg-transparent px-4 py-3 text-sm text-[var(--text-main)] file:rounded-md file:border-0 file:bg-emerald-50 file:px-4 file:py-2 file:font-semibold file:text-emerald-800"/>
                            {file && (
                                <p className="text-xs text-[var(--text-muted)] mt-2">
                                    Selected: {file.name} ({(file.size / 1024 / 1024).toFixed(2)} MB)
                                </p>
                            )}
                        </div>
                        <div>
                            <label htmlFor="document-notes" className="block text-sm font-medium text-[var(--text-main)] mb-2">
                                Additional notes (optional)
                            </label>
                            <textarea id="document-notes" value={notes} onChange={(event) => setNotes(event.target.value)} rows={3} disabled={uploading} placeholder="Add any relevant information about this document."
                            className="w-full rounded-lg border border-[var(--border-color)] bg-transparent px-4 py-3 text-[var(--text-main)] outline-none focus:border-emerald-600"/>
                        </div>
                        <button type="submit" disabled={uploading || !file || !documentType} className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-700 px-6 py-3 font-semibold text-white hover:bg-emerald-800 disabled:opacity-60">
                            {uploading ? (
                                <RefreshCw size={18} className="animate-spin"/>
                            ) : (
                                <Upload size={18}/>
                            )}
                            {uploading ? "Uploading..." : "Upload document"}
                        </button>
                    </form>
                </section>
                <section className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl p-6 sm:p-8">
                    <div className="flex items-center justify-between gap-4 mb-6">
                        <div>
                            <h2 className="font-bold text-lg text-[var(--text-main)]">Submitted documents</h2>
                            <p className="text-sm text-[var(--text-muted)] mt-1">
                                View the review status of your documents. 
                            </p>
                        </div>
                        <button onClick={fetchDocuments} disabled={loading} aria-label="Refresh documents" className="p-2 rounded-lg border border-[var(--border-color)] text-[var(--text-main)] hover:bg-[var(--bg-secondary)]">
                            <RefreshCw size={18} className={loading ? "animate-spin" : ""}/>
                        </button>
                    </div>
                    {loading ? (
                        <div className="py-10 text-center">
                            <RefreshCw size={28} className="mx-auto animate-spin text-emerald-700"/>
                            <p className="text-sm text-[var(--text-muted)] mt-3">Loading documents...</p>
                        </div>
                    ) : documents.length === 0 ? (
                        <div className="py-10 text-center">
                            <FileText size={40} className="mx-auto text-[var(--text-muted)] mb-3"/>
                            <p className="font-semibold text-[var(--text-main)]">No documents submitted</p>
                            <p className="text-sm text-[var(--text-muted)] mt-2">Your submitted verification documents will appear here.</p>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {documents.map((document) => {
                                const status = statusConfig[document.status] || statusConfig.Pending;
                                const StatusIcon = status.icon;
                                const documentLabel = documentTypes.find(
                                    (type) => type.value === document.documentType
                                )?.label || document.documentType;

                                return (
                                    <article key={document.id} className="rounded-lg border border-[var(--border-color)] p-4">
                                        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-betweeen gap-4">
                                            <div className="flex items-start gap-3 min-w-0">
                                                <div className="w-10 h-10 shrink-0 rounded-lg bg-emerald-100 dark:bg-emerald-900 flex items-center justify-center">
                                                    <FileText size={20} className="text-emerald-700 dark:text-emerald-300"/>
                                                </div>
                                                <div className="min-w-0">
                                                    <h3 className="font-semibold text-[var(--text-main)]">{documentLabel}</h3>
                                                    <p className="text-sm text-[var(--text-muted)] mt-1 break-all">{document.fileName}</p>
                                                    {document.createdAt && (
                                                        <p className="text-xs text-[var(--text-muted)] mt-2">Submitted: {new Date(document.createdAt).toLocaleDateString("en-KE")}</p>
                                                    )}
                                                </div>
                                            </div>
                                            <span className={`inline-flex items-center gap-2 self-start rounded-full border px-3 py-2 text-xs font-semibold ${status.className}`}>
                                                <StatusIcon size={15}/>
                                                {status.label}
                                            </span>
                                        </div>
                                        {document.reviewFeedback && (
                                            <div className="mt-4 rounded-lg bg-[var(--bg-secondary)] p-3">
                                                <p className="text-xs font-semibold text-[var(--text-main)]">Review feedback</p>
                                                <p className="text-sm text-[var(--text-muted)] mt-1">{document.reviewFeedback}</p>
                                            </div>
                                        )}
                                        {document.status !== "Approved" && (
                                            <div className="mt-4 pt-3 border-t border-[var(--border-color)]">
                                                <button type="button" onClick={() => handleDelete(document)} disabled={deletingId === document.id} className="inline-flex items-center gap-2 text-sm text-red-600 hover:underline disabled:opacity-60">
                                                    {deletingId === document.id ? (
                                                        <RefreshCw size={15} className="animate-spin"/>
                                                    ) : (
                                                        <Trash2 size={15}/>
                                                    )}
                                                    Delete document
                                                </button>
                                            </div>
                                        )}
                                    </article>
                                );
                            })}
                        </div>
                    )}
                </section>
                <p className="text-xs text-[var(--text-muted)] mt-6">
                    Your verification documents are private and will only be accessible to authorized verification personnel.
                </p>
            </main>
        </div>
    );
}