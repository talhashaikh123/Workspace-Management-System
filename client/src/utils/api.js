const API_BASE_URL = (process.env.REACT_APP_BASE_URL || "").replace(/\/$/, "");

export const apiUrl = (path) =>
  `${API_BASE_URL}${path.startsWith("/") ? path : `/${path}`}`;

export default API_BASE_URL;
