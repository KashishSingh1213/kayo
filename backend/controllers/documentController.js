import Document from '../models/Document.js';
import { successResponse, errorResponse } from '../utils/apiResponse.js';
import { isLocalStore, makeId, readStore, writeStore } from '../utils/localStore.js';

export async function getDocuments(req, res, next) {
  try {
    if (isLocalStore()) {
      const store = readStore();
      const docs =
        req.user.role === 'patient'
          ? store.documents.filter((d) => d.patient === req.user._id)
          : store.documents;
      return successResponse(res, { data: docs });
    }

    const filter = req.user.role === 'patient' ? { patient: req.user._id } : {};
    const docs = await Document.find(filter).sort({ createdAt: -1 });
    return successResponse(res, { data: docs });
  } catch (err) {
    return next(err);
  }
}

export async function uploadDocument(req, res, next) {
  try {
    if (isLocalStore()) {
      const store = readStore();
      const doc = {
        _id: makeId(),
        ...req.body,
        patient: req.user._id,
        createdAt: new Date().toISOString(),
      };
      store.documents.unshift(doc);
      store.notifications.unshift({
        _id: makeId(),
        user: req.user._id,
        title: 'Document Uploaded',
        message: `${doc.title || 'File'} added to your encrypted vault.`,
        type: 'document',
        isRead: false,
        actionUrl: '/patient/documents',
        createdAt: new Date().toISOString(),
      });
      writeStore(store);
      return successResponse(res, { statusCode: 201, message: 'Document saved', data: doc });
    }

    const doc = await Document.create({
      ...req.body,
      patient: req.user._id,
    });
    return successResponse(res, { statusCode: 201, message: 'Document saved', data: doc });
  } catch (err) {
    return next(err);
  }
}

export async function deleteDocument(req, res, next) {
  try {
    if (isLocalStore()) {
      const store = readStore();
      const idx = store.documents.findIndex(
        (d) => d._id === req.params.id && (req.user.role !== 'patient' || d.patient === req.user._id)
      );
      if (idx === -1) return errorResponse(res, { statusCode: 404, message: 'Document not found' });
      store.documents.splice(idx, 1);
      writeStore(store);
      return successResponse(res, { message: 'Document deleted' });
    }

    const doc = await Document.findOneAndDelete({
      _id: req.params.id,
      ...(req.user.role === 'patient' ? { patient: req.user._id } : {}),
    });
    if (!doc) {
      return errorResponse(res, { statusCode: 404, message: 'Document not found' });
    }
    return successResponse(res, { message: 'Document deleted' });
  } catch (err) {
    return next(err);
  }
}
