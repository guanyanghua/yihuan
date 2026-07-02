import { request } from "./api.js";

export function listAnomalies(token) {
  return request("/api/anomalies", { token });
}

export function createAnomaly(token, payload) {
  return request("/api/anomalies", {
    method: "POST",
    body: JSON.stringify(payload),
    token,
  });
}

export function updateAnomaly(token, id, payload) {
  return request(`/api/anomalies/${id}`, {
    method: "PUT",
    body: JSON.stringify(payload),
    token,
  });
}

export function deleteAnomaly(token, id) {
  return request(`/api/anomalies/${id}`, {
    method: "DELETE",
    token,
  });
}
