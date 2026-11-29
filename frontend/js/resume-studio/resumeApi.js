/**
 * Placeonix Resume Studio — API Client
 */
(function () {
  const getAuthToken = () => {
    return (window.Auth && Auth.getToken()) || localStorage.getItem('token') || '';
  };

  const getApiUrl = (endpoint) => {
    const base = (window.CONFIG && CONFIG.API_BASE_URL) || 'http://localhost:5000/api';
    return `${base}${endpoint}`;
  };

  const request = async (endpoint, options = {}) => {
    const token = getAuthToken();
    const headers = {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {}),
    };

    const res = await fetch(getApiUrl(endpoint), {
      ...options,
      headers,
    });

    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.message || `Request failed (${res.status})`);
    }
    return data;
  };

  window.ResumeApi = {
    // List all resumes for student
    getAllResumes: async () => {
      return request('/resumes', { method: 'GET' });
    },

    // Get single resume
    getResume: async (id) => {
      return request(`/resumes/${id}`, { method: 'GET' });
    },

    // Create resume
    createResume: async (payload) => {
      return request('/resumes', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
    },

    // Update resume
    updateResume: async (id, payload) => {
      return request(`/resumes/${id}`, {
        method: 'PUT',
        body: JSON.stringify(payload),
      });
    },

    // Delete resume
    deleteResume: async (id) => {
      return request(`/resumes/${id}`, { method: 'DELETE' });
    },

    // Duplicate resume
    duplicateResume: async (id, title, targetRole, jobId = '') => {
      return request(`/resumes/${id}/duplicate`, {
        method: 'POST',
        body: JSON.stringify({ title, targetRole, jobId }),
      });
    },

    createEditableCopy: async (id, title, targetRole) => {
      return request(`/resumes/${id}/editable-copy`, {
        method: 'POST',
        body: JSON.stringify({ title, targetRole }),
      });
    },

    setPrimary: async (id) => {
      return request(`/resumes/${id}/set-primary`, { method: 'POST' });
    },

    // AI Bullet Enhancer (Fact-Grounded)
    enhanceBullet: async (rawInput, context = {}) => {
      return request('/resumes/enhance-bullet', {
        method: 'POST',
        body: JSON.stringify({ rawInput, context }),
      });
    },

    // Import master data directly from Student Profile
    importFromProfile: async () => {
      return request('/resumes/import-from-profile', { method: 'GET' });
    },

    // Target Job Optimizer (Campus Postings)
    optimizeForJob: async (resumeId, jobId) => {
      return request(`/resumes/${resumeId}/optimize/${jobId}`, {
        method: 'POST',
      });
    },

    // Tailor Resume for Custom Job Title / Role
    tailorForRole: async (resumeId, payload) => {
      return request(`/resumes/${resumeId}/tailor-for-role`, {
        method: 'POST',
        body: JSON.stringify(payload),
      });
    },

    // Sync and Upload resume directly into Master Profile
    syncToProfile: async (id) => {
      return request(`/resumes/${id}/sync-to-profile`, {
        method: 'POST',
      });
    },
  };
})();
