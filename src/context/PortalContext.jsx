import { createContext, useContext, useState } from 'react';
import {
  INITIAL_PATIENT,
  INITIAL_ENQUIRIES,
  INITIAL_DOCUMENTS,
  INITIAL_APPOINTMENTS,
  INITIAL_THREADS,
  INITIAL_NOTIFICATIONS,
} from '../data/portalData';

const PortalContext = createContext(null);

export function PortalProvider({ children }) {
  const [patient, setPatient] = useState(INITIAL_PATIENT);
  const [enquiries] = useState(INITIAL_ENQUIRIES);
  const [documents, setDocuments] = useState(INITIAL_DOCUMENTS);
  const [appointments, setAppointments] = useState(INITIAL_APPOINTMENTS);
  const [threads, setThreads] = useState(INITIAL_THREADS);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [isSignedIn, setIsSignedIn] = useState(true);

  const unreadNotifications = notifications.filter((n) => !n.read).length;
  const unreadMessages = threads.reduce((acc, th) => acc + th.unread, 0);

  const addDocument = (doc) => {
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

  const deleteDocument = (id) => {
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

  const markNotificationRead = (id) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const dismissNotification = (id) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const updatePatient = (patch) => {
    setPatient((prev) => ({ ...prev, ...patch }));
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
        setIsSignedIn,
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
