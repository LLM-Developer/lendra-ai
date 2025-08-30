const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

interface ApiResponse<T = any> {
  data?: T;
  message?: string;
  error?: string;
}

class ApiClient {
  private baseURL: string;
  private token: string | null = null;

  constructor(baseURL: string = API_BASE_URL) {
    this.baseURL = baseURL;
    
    // Get token from localStorage if available
    if (typeof window !== 'undefined') {
      this.token = localStorage.getItem('authToken');
    }
  }

  setToken(token: string) {
    this.token = token;
    if (typeof window !== 'undefined') {
      localStorage.setItem('authToken', token);
    }
  }

  clearToken() {
    this.token = null;
    if (typeof window !== 'undefined') {
      localStorage.removeItem('authToken');
    }
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    const url = `${this.baseURL}${endpoint}`;
    
    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...(this.token && { Authorization: `Bearer ${this.token}` }),
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'API request failed');
      }

      return { data };
    } catch (error) {
      console.error('API request error:', error);
      return { error: error instanceof Error ? error.message : 'Unknown error' };
    }
  }

  // Authentication methods
  async login(email: string, password: string) {
    return this.request<{ token: string; user: any }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  }

  async register(userData: {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    phone: string;
  }) {
    return this.request<{ token: string; user: any }>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  }

  async getProfile() {
    return this.request<{ user: any }>('/auth/profile');
  }

  // Loan application methods
  async createLoanApplication(applicationData: any) {
    return this.request<{ application: any }>('/loans/apply', {
      method: 'POST',
      body: JSON.stringify(applicationData),
    });
  }

  async getUserApplications() {
    return this.request<{ applications: any[] }>('/loans/my-applications');
  }

  async getApplication(applicationId: string) {
    return this.request<{ application: any }>(`/loans/${applicationId}`);
  }

  // Document methods
  async uploadDocuments(applicationId: string, files: File[]) {
    const formData = new FormData();
    files.forEach(file => {
      formData.append('documents', file);
    });

    return this.request<{ documents: any[] }>(`/documents/upload/${applicationId}`, {
      method: 'POST',
      headers: {
        ...(this.token && { Authorization: `Bearer ${this.token}` }),
      },
      body: formData,
    });
  }

  async getDocuments(applicationId: string) {
    return this.request<{ documents: any[] }>(`/documents/${applicationId}`);
  }

  // AI methods
  async requestAIReview(applicationId: string) {
    return this.request<{ review: any; application: any }>(`/ai/review/${applicationId}`, {
      method: 'POST',
    });
  }

  async generateLoanPackage(applicationId: string) {
    return this.request<{ package: any }>(`/ai/generate-package/${applicationId}`, {
      method: 'POST',
    });
  }

  async matchAffiliate(applicationId: string) {
    return this.request<{ affiliate: any; matchScore: number }>(`/ai/match-affiliate/${applicationId}`, {
      method: 'POST',
    });
  }

  async enhancedMatch(applicationId: string) {
    return this.request<{ affiliate: any; matchScore: number }>(`/ai/enhanced-match/${applicationId}`, {
      method: 'POST',
    });
  }

  // Affiliate methods
  async getAffiliates() {
    return this.request<{ affiliates: any[] }>('/affiliates');
  }

  async getAffiliatePerformance(affiliateId: string) {
    return this.request<{ performance: any }>(`/affiliates/${affiliateId}/performance`);
  }
}

export const apiClient = new ApiClient();
export default apiClient;
