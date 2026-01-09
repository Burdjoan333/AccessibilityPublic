import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 60000, // 60 seconds timeout
});

class ApiService {
  /**
   * Test a URL for accessibility issues
   */
  async testUrl(url, options = {}) {
    try {
      const response = await apiClient.post('/test/url', {
        url,
        ...options,
      });
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Test HTML content for accessibility issues
   */
  async testHtmlContent(htmlContent, options = {}) {
    try {
      const response = await apiClient.post('/test/html', {
        htmlContent,
        ...options,
      });
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Upload HTML file for accessibility testing
   */
  async testHtmlFile(file, options = {}) {
    try {
      const formData = new FormData();
      formData.append('htmlFile', file);
      formData.append('wcagLevel', options.wcagLevel || 'AA');
      formData.append('standard', options.standard || 'WCAG2AA');

      const response = await axios.post(`${API_BASE_URL}/test/html`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        timeout: 60000,
      });
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Generate PDF report
   */
  async generatePdfReport(results) {
    try {
      const response = await apiClient.post('/report/pdf', 
        { results },
        { 
          responseType: 'blob',
          timeout: 120000, // 2 minutes for report generation
        }
      );
      
      // Create download link
      const blob = new Blob([response.data], { type: 'application/pdf' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `accessibility-report-${Date.now()}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      
      return true;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Generate HTML report
   */
  async generateHtmlReport(results) {
    try {
      const response = await apiClient.post('/report/html',
        { results },
        { 
          responseType: 'blob',
          timeout: 60000,
        }
      );
      
      // Create download link
      const blob = new Blob([response.data], { type: 'text/html' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `accessibility-report-${Date.now()}.html`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      
      return true;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Get available WCAG standards
   */
  async getStandards() {
    try {
      const response = await apiClient.get('/test/standards');
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Handle API errors
   */
  handleError(error) {
    if (error.response) {
      // Server responded with error
      const message = error.response.data?.error || error.response.data?.message || 'Server error occurred';
      return new Error(message);
    } else if (error.request) {
      // Request made but no response
      return new Error('No response from server. Please check your connection.');
    } else {
      // Error setting up request
      return new Error(error.message || 'An unexpected error occurred');
    }
  }
}

export default new ApiService();
