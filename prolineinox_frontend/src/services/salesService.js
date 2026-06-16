import api from "./api";

// 📄 GET DOCUMENTS
export const getDocuments = (params) => {
  return api.get("/documents", { params });
};

// ➕ CREATE / UPDATE (اختياري)
export const createDocument = (data) => {
  return api.post("/documents", data);
};

export const updateDocument = (id, data) => {
  return api.put(`/documents/${id}`, data);
};

export const convertDocument = (id, targetType) => {
  return api.post(`/documents/${id}/convert/${targetType}`);
};

// 🗑 DELETE (IMPORTANT)
export const deleteDocument = (id) => {
  return api.delete(`/documents/${id}`);
};

// 📄 PDF DOWNLOAD
export const getDocumentPDF = (id, type) => {
  return api.get(`/documents/${id}/pdf`, {
    params: { type, _: Date.now() },
    responseType: "blob",
  });
};
