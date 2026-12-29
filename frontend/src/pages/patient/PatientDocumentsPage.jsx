import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Upload,
  FileText,
  Image as ImageIcon,
  Trash2,
  Eye,
  X,
  Lock,
  CheckCircle2,
} from 'lucide-react';
import { usePortal } from '../../context/PortalContext';
import { RevealCard } from '../../components/PortalVisuals';

const CATEGORIES = ['All', 'Medical Reports', 'Passport & Visa', 'Hospital Letters', 'Billing'];

export function PatientDocumentsPage() {
  const { documents, addDocument, deleteDocument } = usePortal();
  const [cat, setCat] = useState('All');
  const [previewDoc, setPreviewDoc] = useState(null);
  const [uploading, setUploading] = useState(false);

  const filtered = cat === 'All' ? documents : documents.filter((d) => d.category === cat);

  const handleUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setTimeout(() => {
      addDocument({
        id: `DOC-${Date.now()}`,
        name: file.name,
        category: cat === 'All' ? 'Medical Reports' : cat,
        size: `${Math.max(12, Math.round(file.size / 1024))} KB`,
        date: 'Today',
        status: 'Ready (Demo)',
        fileType: file.type.includes('image') ? 'IMG' : 'PDF',
      });
      setUploading(false);
    }, 650);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-medium text-ink">My Documents</h1>
          <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-muted">
            <Lock className="h-3.5 w-3.5 text-emerald-700" /> Encrypted DPDP-ready vault (demo local state)
          </p>
        </div>
      </div>

      {/* Animated Dropzone */}
      <RevealCard>
        <label className="group flex cursor-pointer flex-col items-center justify-center rounded-3xl border-2 border-dashed border-brand-200 bg-gradient-to-br from-brand-50/80 via-white to-emerald-50/40 px-6 py-10 text-center transition-all hover:border-brand-700 hover:shadow-md">
          <motion.div
            animate={uploading ? { scale: [1, 1.12, 1] } : {}}
            transition={{ duration: 0.6, repeat: uploading ? Infinity : 0 }}
            className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-900 text-white shadow-sm transition-transform group-hover:-translate-y-1"
          >
            <Upload className="h-6 w-6" />
          </motion.div>
          <p className="mt-3 text-sm font-bold text-ink">
            {uploading ? 'Adding file to vault…' : 'Drop scans, reports, or passport PDFs'}
          </p>
          <p className="mt-1 text-xs text-muted">Client-side preview only · PDF, JPG, PNG</p>
          <input type="file" accept=".pdf,.png,.jpg,.jpeg" onChange={handleUpload} className="hidden" />
        </label>
      </RevealCard>

      {/* Category Pills */}
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCat(c)}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
              cat === c
                ? 'bg-brand-900 text-white'
                : 'border border-line bg-white text-muted hover:border-brand-700 hover:text-ink'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Thumbnail Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence>
          {filtered.map((doc) => (
            <motion.div
              key={doc.id}
              layout
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="card-surface card-hover flex flex-col rounded-2xl p-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
                    doc.fileType === 'IMG'
                      ? 'bg-amber-50 text-accent'
                      : 'bg-brand-50 text-brand-800'
                  }`}
                >
                  {doc.fileType === 'IMG' ? (
                    <ImageIcon className="h-5.5 w-5.5" />
                  ) : (
                    <FileText className="h-5.5 w-5.5" />
                  )}
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                  <CheckCircle2 className="h-3 w-3" /> {doc.status}
                </span>
              </div>

              <h3 className="mt-3 truncate text-sm font-bold text-ink" title={doc.name}>
                {doc.name}
              </h3>
              <p className="mt-0.5 text-[11px] text-muted">
                {doc.category} · {doc.size} · {doc.date}
              </p>

              <div className="mt-4 flex items-center gap-2 border-t border-line/70 pt-3">
                <button
                  type="button"
                  onClick={() => setPreviewDoc(doc)}
                  className="inline-flex flex-1 items-center justify-center gap-1 rounded-xl bg-brand-50 py-1.5 text-xs font-semibold text-brand-900 hover:bg-brand-100"
                >
                  <Eye className="h-3.5 w-3.5" /> Preview
                </button>
                <button
                  type="button"
                  onClick={() => deleteDocument(doc.id)}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-line text-muted hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                  aria-label="Delete document"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Preview Modal */}
      <AnimatePresence>
        {previewDoc && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-brand-950/50 p-4 backdrop-blur-xs"
            onClick={() => setPreviewDoc(null)}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-base font-bold text-ink break-all">{previewDoc.name}</h3>
                <button
                  type="button"
                  onClick={() => setPreviewDoc(null)}
                  className="rounded-lg p-1 text-muted hover:bg-canvas"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="mt-5 flex h-44 flex-col items-center justify-center rounded-2xl border border-dashed border-line bg-canvas text-center">
                <FileText className="h-10 w-10 text-brand-700" />
                <p className="mt-2 text-xs font-semibold text-ink">{previewDoc.fileType} Document Preview</p>
                <p className="text-[11px] text-muted">{previewDoc.size} · {previewDoc.status}</p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewDoc(null)}
                className="mt-5 w-full rounded-xl bg-brand-900 py-2.5 text-xs font-semibold text-white"
              >
                Close Preview
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
