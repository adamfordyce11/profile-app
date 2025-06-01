// Get SERVER_URL from environment variables or default to localhost
const API_SERVER_URL = process.env.API_SERVER_URL || "http://profile-api:8080";

export const API_URL = API_SERVER_URL.endsWith('/')
  ? SERVER_URL.slice(0, -1)
  : SERVER_URL;
export const API_BASE_URL = `${API_URL}/api/v1`;

function getHeaders() {
  const token = window.localStorage.getItem("token");
  return {
    "Authorization": `Bearer ${token}`,
    "Content-Type": "application/json",
  };
}

// Check if user is authenticated
export function isAuthenticated() {
  const token = window.localStorage.getItem("token");
  return token !== null;
}

export async function register(name, email, password) {
  const response = await fetch(`${API_BASE_URL}/auth/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ name, email, password }),
  });
  const data = await response.json();
  return data;
}

export async function login(email, password) {
  const response = await fetch(`${API_BASE_URL}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  });
  const data = await response.json();
  if (data.token) {
    window.localStorage.setItem("token", data.token);
  }
  return data;
}

export async function logout() {
  const response = await fetch(`${API_BASE_URL}/auth/logout`, {
    method: "POST",
    headers: getHeaders(),
  });
  const data = await response.json();
  window.localStorage.removeItem("token");
  return data;
}

export async function getProfile(userId) {
  const response = await fetch(`${API_BASE_URL}/profile/${userId}`, {
    headers: getHeaders(),
  });
  const data = await response.json();
  return data;
}

export async function updateImage(userId, profileImage) {
  const formData = new FormData();
  formData.append("profileImage", profileImage);
  const response = await fetch(`${API_BASE_URL}/profile/${userId}/image`, {
    method: "PUT",
    headers: { "Authorization": `Bearer ${getHeaders().Authorization.split(" ")[1]}` },
    body: formData,
  });
  const data = await response.json();
  return data;
}

export async function updateProfile(userId, profileData) {


  const response = await fetch(`${API_BASE_URL}/profile/${userId}`, {
    method: "PUT",
    headers: getHeaders(),
    body: JSON.stringify(profileData),
  });
  const data = await response.json();
  return data;
}

// Qualifications

export async function getQualifications(userId) {
  const response = await fetch(`${API_BASE_URL}/qualifications/${userId}`, {
    headers: getHeaders(),
  });
  const data = await response.json();
  return data;
}

export async function getQualification(userId, qualificationId) {
  const response = await fetch(`${API_BASE_URL}/qualifications/${userId}/${qualificationId}`, {
    headers: getHeaders(),
  });
  const data = await response.json();
  return data;
}

export async function createQualification(userId, title, institution, start, end, description) {
  const response = await fetch(`${API_BASE_URL}/qualifications/${userId}`, {
    method: "POST",
    headers: getHeaders(),
    body: JSON.stringify({ title, institution, start, end, description }),
  });
  const data = await response.json();
  return data;
}

export async function updateQualification(userId, qualificationId, title, institution, start, end, description) {
  const response = await fetch(`${API_BASE_URL}/qualifications/${userId}/${qualificationId}`, {
    method: "PUT",
    headers: getHeaders(),
    body: JSON.stringify({ title, institution, start, end, description }),
  });
  const data = await response.json();
  return data;
}

export async function deleteQualification(userId, qualificationId) {
  const response = await fetch(`${API_BASE_URL}/qualifications/${userId}/${qualificationId}`, {
    method:
      "DELETE",
    headers: getHeaders(),
  });
  const data = await response.json();
  return data;
}

// End Qualifications

// Certifications

export async function getCertificates(userId) {
  const response = await fetch(`${API_BASE_URL}/certificates/${userId}`, {
    headers: getHeaders(),
  });
  const data = await response.json();
  return data;
}

export async function getCertificate(userId, certificateId) {
  const response = await fetch(`${API_BASE_URL}/certificates/${userId}/${certificateId}`, {
    headers: getHeaders(),
  });
  const data = await response.json();
  return data;
}

export async function createCertificate(userId, title, institution, start, end, description) {
  const response = await fetch(`${API_BASE_URL}/certificates/${userId}`, {
    method: "POST",
    headers: getHeaders(),
    body: JSON.stringify({ title, institution, start, end, description }),
  });
  const data = await response.json();
  return data;
}

export async function updateCertificate(userId, certificateId, title, institution, start, end, description) {
  const response = await fetch(`${API_BASE_URL}/certificates/${userId}/${certificateId}`, {
    method: "PUT",
    headers: getHeaders(),
    body: JSON.stringify({ title, institution, start, end, description }),
  });
  const data = await response.json();
  return data;
}

export async function deleteCertificate(userId, certificateId) {
  const response = await fetch(`${API_BASE_URL}/certificates/${userId}/${certificateId}`, {
    method: "DELETE",
    headers: getHeaders(),
  });
  const data = await response.json();
  return data;
}

// End Certifications

export async function getExperience(userId) {
  const response = await fetch(`${API_BASE_URL}/experience/${userId}`, {
    headers: getHeaders(),
  });
  const data = await response.json();
  return data;
}

export async function getExperienceItem(userId, experienceId) {
  const response = await fetch(`${API_BASE_URL}/experience/${userId}/${experienceId}`, {
    headers: getHeaders(),
  });
  const data = await response.json();
  return data;
}

export async function createExperience(userId, company, position, start, end, description, notes) {
  const response = await fetch(`${API_BASE_URL}/experience/${userId}`, {
    method: "POST",
    headers: getHeaders(),
    body: JSON.stringify({ company, position, start, end, description, notes }),
  });
  const data = await response.json();
  return data;
}

export async function updateExperience(userId, experienceId, company, position, start, end, description, notes) {
  const response = await fetch(`${API_BASE_URL}/experience/${userId}/${experienceId}`, {
    method: "PUT",
    headers: getHeaders(),
    body: JSON.stringify({ company, position, start, end, description, notes  }),
  });
  const data = await response.json();
  return data;
}

export async function deleteExperience(userId, experienceId) {
  const response = await fetch(`${API_BASE_URL}/experience/${userId}/${experienceId}`, {
    method: "DELETE",
    headers: getHeaders(),
  });
  const data = await response.json();
  return data;
}

export async function getSkills(userId) {
  const response = await fetch(`${API_BASE_URL}/skills/${userId}`, {
    headers: getHeaders(),
  });
  const data = await response.json();
  return data;
}

export async function getSkill(userId, skillId) {
  const response = await fetch(`${API_BASE_URL}/skills/${userId}/${skillId}`, {
    headers: getHeaders(),
  });
  const data = await response.json();
  return data;
}

export async function createSkill(userId, skill) {
  const response = await fetch(`${API_BASE_URL}/skills/${userId}`, {
    method: "POST",
    headers: getHeaders(),
    body: JSON.stringify(skill), // <-- should be the skill object, not { name: skill }
  });
  const data = await response.json();
  return data;
}

export async function updateSkill(userId, skillId, skill) {
  const response = await fetch(`${API_BASE_URL}/skills/${userId}/${skillId}`, {
    method: "PUT",
    headers: getHeaders(),
    body: JSON.stringify(skill),
  });
  const data = await response.json();
  return data;
}

export async function deleteSkill(userId, skillId) {
  const response = await fetch(`${API_BASE_URL}/skills/${userId}/${skillId}`, {
    method: "DELETE",
    headers: getHeaders(),
  });
  const data = await response.json();
  return data;
}

// Journal Endpoints

export async function getPublicJournals(filters = {}) {
  const query = new URLSearchParams(filters).toString();
  const response = await fetch(`${API_BASE_URL}/journal?${query}`, {
    headers: getHeaders(),
  });
  const data = await response.json();
  return data;
}

export async function getUserJournals(userId) {
  const response = await fetch(`${API_BASE_URL}/journal/u/${userId}`, {
    headers: getHeaders(),
  });
  const data = await response.json();
  return data;
}

export async function getJournal(journalId) {
  const response = await fetch(`${API_BASE_URL}/journal/${journalId}`, {
    headers: getHeaders(),
  });
  const data = await response.json();
  return data;
}

export async function createJournalEntry(entry) {
  const response = await fetch(`${API_BASE_URL}/journal`, {
    method: "POST",
    headers: getHeaders(),
    body: JSON.stringify(entry),
  });
  const data = await response.json();
  return data;
}

export async function updateJournalEntry(journalId, entry) {
  const response = await fetch(`${API_BASE_URL}/journal/${journalId}`, {
    method: "PUT",
    headers: getHeaders(),
    body: JSON.stringify(entry),
  });
  const data = await response.json();
  return data;
}

export async function deleteJournalEntry(journalId) {
  const response = await fetch(`${API_BASE_URL}/journal/${journalId}`, {
    method: "DELETE",
    headers: getHeaders(),
  });
  const data = await response.json();
  return data;
}

export async function getJournalMeta(journalId) {
  const response = await fetch(`${API_BASE_URL}/journal/${journalId}/meta`, {
    headers: getHeaders(),
  });
  const data = await response.json();
  return data;
}

export async function getJournalVersions(journalId) {
  const response = await fetch(`${API_BASE_URL}/journal/${journalId}/versions`, {
    headers: getHeaders(),
  });
  const data = await response.json();
  return data;
}

export async function setJournalVersion(journalId, version) {
  const response = await fetch(`${API_BASE_URL}/journal/${journalId}/version`, {
    method: "PUT",
    headers: getHeaders(),
    body: JSON.stringify({ version }),
  });
  const data = await response.json();
  return data;
}

export async function setJournalStatus(journalId, status) {
  const response = await fetch(`${API_BASE_URL}/journal/${journalId}/status`, {
    method: "PUT",
    headers: getHeaders(),
    body: JSON.stringify({ status }),
  });
  const data = await response.json();
  return data;
}

export async function processJournalEntry(journalId) {
  const response = await fetch(`${API_BASE_URL}/journal/${journalId}/process`, {
    method: "PUT",
    headers: getHeaders(),
  });
  const data = await response.json();
  return data;
}

// Add the new upload function
export async function uploadFile(file) {
  const formData = new FormData();
  formData.append('file', file);
  const response = await fetch(`${API_BASE_URL}/upload`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${getHeaders().Authorization.split(' ')[1]}`,
    },
    body: formData,
  });
  const data = await response.json();
  return data;
}
