import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  INITIAL_PATIENT,
  INITIAL_ENQUIRIES,
  INITIAL_DOCUMENTS,
  INITIAL_APPOINTMENTS,
  INITIAL_THREADS,
  INITIAL_NOTIFICATIONS,
} from '../data/portalData';
import { apiRequest, getAuthToken, setAuthToken } from '../utils/api';

const PortalContext = createContext(null);

function makeInitials(name = '') {
  return (
    name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase() || '')
      .join('') || 'KC'
  );
}

function buildPatientObject(user) {
  return {
    ...INITIAL_PATIENT,
    id: user.id || user._id || 'patient',
    name: user.name || 'Patient',
    initials: makeInitials(user.name),
    email: user.email || '',
    phone: user.phone || '',
    country: user.country || '',
    language: user.preferredLanguage || 'English',
  };
}

function mapApiEnquiry(e) {
  return {
    id: e.refCode || e._id || e.id,
    _id: e._id,
    treatment: e.treatmentInterest || e.department || 'Medical Consultation',
    department: e.department || 'General',
    hospital: e.hospitalPreference?.name || 'Coordinating Hospital Desk',
    status: e.status || 'new',
    stage: 1,
    created: e.createdAt ? new Date(e.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : 'Just now',
    updated: e.updatedAt ? new Date(e.updatedAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) : 'Today',
    estimateRange: 'Pending hospital review',
    notes: e.medicalSummary || 'Submitted via consultation intake.',
  };
}

function mapApiDocument(d) {
  return {
    id: d._id || d.id,
    name: d.title || d.name || 'Medical Document',
    category: d.category || 'medical_report',
    size: 'Verified file',
    uploaded: d.createdAt ? new Date(d.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : 'Just now',
    sharedWith: d.consentToShareWithHospital ? 'Hospital Desk (Consent Given)' : 'Private Vault',
  };
}

function mapApiNotification(n) {
  return {
    id: n._id || n.id,
    type: n.type || 'system',
    title: n.title,
    body: n.message || n.body,
    time: n.createdAt ? new Date(n.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) : 'Just now',
    read: Boolean(n.isRead ?? n.read),
    link: n.actionUrl || '/patient/dashboard',
  };
}

export function PortalProvider({ children }) {
  const [patient, setPatient] = useState(INITIAL_PATIENT);
  const [enquiries, setEnquiries] = useState(INITIAL_ENQUIRIES);
  const [documents, setDocuments] = useState(INITIAL_DOCUMENTS);
  const [appointments, setAppointments] = useState(INITIAL_APPOINTMENTS);
  const [threads, setThreads] = useState(INITIAL_THREADS);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [isSignedIn, setIsSignedIn] = useState(() => Boolean(getAuthToken()));
  const [isDemoMode, setIsDemoMode] = useState(false);
  const [authLoading, setAuthLoading] = useState(() => Boolean(getAuthToken()));

  const loadAuthenticatedPortal = useCallback(async (token) => {
    try {
      const meRes = await apiRequest('/api/auth/me', { token });
      const user = meRes.data;
      setPatient(buildPatientObject(user));
      setIsSignedIn(true);
      setIsDemoMode(false);

      const [enqRes, docRes, notifRes] = await Promise.allSettled([
        apiRequest('/api/enquiries', { token }),
        apiRequest('/api/documents', { token }),
        apiRequest('/api/notifications', { token }),
      ]);

      if (enqRes.status === 'fulfilled') {
        setEnquiries((enqRes.value.data || []).map(mapApiEnquiry));
      } else {
        setEnquiries([]);
      }

      if (docRes.status === 'fulfilled') {
        setDocuments((docRes.value.data || []).map(mapApiDocument));
      } else {
        setDocuments([]);
      }

      if (notifRes.status === 'fulfilled') {
        setNotifications((notifRes.value.data || []).map(mapApiNotification));
      } else {
        setNotifications([]);
      }
    } catch {
      setAuthToken('');
      setIsSignedIn(false);
    } finally {
      setAuthLoading(false);
    }
  }, []);

  useEffect(() => {
    const token = getAuthToken();
    if (!token) return;
    let cancelled = false;
    (async () => {
      if (!cancelled) {
        await loadAuthenticatedPortal(token);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [loadAuthenticatedPortal]);

  const loginPatient = async (email, password) => {
    const res = await apiRequest('/api/auth/login', {
      method: 'POST',
      body: { email, password },
      token: '',
    });
    const { token, user } = res.data;
    setAuthToken(token);
    setPatient(buildPatientObject(user));
    await loadAuthenticatedPortal(token);
    return user;
  };

  const registerPatient = async (payload) => {
    const res = await apiRequest('/api/auth/register', {
      method: 'POST',
      body: payload,
      token: '',
    });
    const { token, user } = res.data;
    setAuthToken(token);
    setPatient(buildPatientObject(user));
    await loadAuthenticatedPortal(token);
    return user;
  };

  const launchDemoPortal = () => {
    setAuthToken('');
    setIsDemoMode(true);
    setPatient(INITIAL_PATIENT);
    setEnquiries(INITIAL_ENQUIRIES);
    setDocuments(INITIAL_DOCUMENTS);
    setAppointments(INITIAL_APPOINTMENTS);
    setThreads(INITIAL_THREADS);
    setNotifications(INITIAL_NOTIFICATIONS);
    setIsSignedIn(true);
  };

  const logoutPatient = () => {
    setAuthToken('');
    setIsSignedIn(false);
    setIsDemoMode(false);
  };

  const submitEnquiry = async (payload) => {
    const res = await apiRequest('/api/enquiries', {
      method: 'POST',
      body: payload,
    });
    const created = res.data;
    if (getAuthToken()) {
      setEnquiries((prev) => [mapApiEnquiry(created), ...prev]);
    }
    return created;
  };

  const unreadNotifications = notifications.filter((n) => !n.read).length;
  const unreadMessages = threads.reduce((acc, th) => acc + th.unread, 0);

  const addDocument = async (doc) => {
    const token = getAuthToken();
    if (token && !isDemoMode) {
      const res = await apiRequest('/api/documents', {
        method: 'POST',
        token,
        body: {
          title: doc.name,
          category: doc.category || 'medical_report',
          fileUrl: doc.fileUrl || `vault://${encodeURIComponent(doc.name)}`,
          consentToShareWithHospital: true,
        },
      });
      setDocuments((prev) => [mapApiDocument(res.data), ...prev]);
      return;
    }

    setDocuments((prev) => [doc, ...prev]);
    setNotifications((prev) => [
      {
        id: `n-${Date.now()}`,
        type: 'doc',
        title: 'Document Uploaded',
        body: `${doc.name} added to your encrypted vault (demo).`,
        time: 'Just now',
        read: false,
        link: '/patient/documents',
      },
      ...prev,
    ]);
  };

  const deleteDocument = async (id) => {
    const token = getAuthToken();
    if (token && !isDemoMode) {
      await apiRequest(`/api/documents/${id}`, { method: 'DELETE', token });
    }
    setDocuments((prev) => prev.filter((d) => d.id !== id));
  };

  const sendMessage = (threadId, text) => {
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setThreads((prev) =>
      prev.map((th) =>
        th.id === threadId
          ? {
              ...th,
              unread: 0,
              messages: [...th.messages, { id: `m-${Date.now()}`, from: 'me', text, time: now }],
            }
          : th
      )
    );
  };

  const receiveReply = (threadId, text) => {
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setThreads((prev) =>
      prev.map((th) =>
        th.id === threadId
          ? {
              ...th,
              messages: [...th.messages, { id: `r-${Date.now()}`, from: 'them', text, time: now }],
            }
          : th
      )
    );
  };

  const markThreadRead = (threadId) => {
    setThreads((prev) => prev.map((th) => (th.id === threadId ? { ...th, unread: 0 } : th)));
  };

  const markNotificationRead = async (id) => {
    const token = getAuthToken();
    if (token && !isDemoMode) {
      await apiRequest(`/api/notifications/${id}/read`, { method: 'PATCH', token }).catch(() => {});
    }
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const dismissNotification = (id) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const updatePatient = async (patch) => {
    const token = getAuthToken();
    if (token && !isDemoMode) {
      const res = await apiRequest('/api/auth/me', {
        method: 'PUT',
        token,
        body: {
          name: patch.name,
          phone: patch.phone,
          country: patch.country,
          preferredLanguage: patch.language,
        },
      });
      setPatient(buildPatientObject(res.data));
      return;
    }
    setPatient((prev) => ({
      ...prev,
      ...patch,
      initials: patch.name ? makeInitials(patch.name) : prev.initials,
    }));
  };

  const rescheduleAppointment = (id, newDayLabel, newTime) => {
    setAppointments((prev) =>
      prev.map((a) =>
        a.id === id
          ? { ...a, dayLabel: newDayLabel, time: newTime, status: 'Reschedule Requested' }
          : a
      )
    );
  };

  return (
    <PortalContext.Provider
      value={{
        patient,
        updatePatient,
        enquiries,
        submitEnquiry,
        documents,
        addDocument,
        deleteDocument,
        appointments,
        rescheduleAppointment,
        threads,
        sendMessage,
        receiveReply,
        markThreadRead,
        notifications,
        markNotificationRead,
        markAllNotificationsRead,
        dismissNotification,
        unreadNotifications,
        unreadMessages,
        isSignedIn,
        isDemoMode,
        authLoading,
        setIsSignedIn,
        loginPatient,
        registerPatient,
        launchDemoPortal,
        logoutPatient,
      }}
    >
      {children}
    </PortalContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function usePortal() {
  const ctx = useContext(PortalContext);
  if (!ctx) throw new Error('usePortal must be used inside PortalProvider');
  return ctx;
}
