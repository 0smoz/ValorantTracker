import { describe, it, expect, vi, beforeEach } from 'vitest';
import { gdprService } from '../../../services/gdprService';
import axios from 'axios';

vi.mock('axios');

describe('GDPRService', () => {
  const mockToken = 'test-token-123';

  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('exportData', () => {
    it('devrait exporter les données utilisateur', async () => {
      const mockData = {
        data: {
          data: {
            user: { id: 'user-123', email: 'test@example.com' },
            favorites: [],
            shops: []
          }
        }
      };

      vi.mocked(axios.get).mockResolvedValue(mockData);

      const result = await gdprService.exportData(mockToken);

      expect(axios.get).toHaveBeenCalled();
      expect(result.user.id).toBe('user-123');
    });
  });

  describe('requestDelete', () => {
    it('devrait demander la suppression des données', async () => {
      const mockResponse = {
        data: { data: { message: 'Deletion requested' } }
      };

      vi.mocked(axios.post).mockResolvedValue(mockResponse);

      const result = await gdprService.requestDelete(mockToken);

      expect(axios.post).toHaveBeenCalled();
      expect(result.message).toBe('Deletion requested');
    });
  });

  describe('getConsent', () => {
    it('devrait récupérer les consentements', async () => {
      const mockConsent = {
        data: {
          data: {
            consentGiven: true,
            dataProcessingConsent: true,
            marketingConsent: false
          }
        }
      };

      vi.mocked(axios.get).mockResolvedValue(mockConsent);

      const result = await gdprService.getConsent(mockToken);

      expect(axios.get).toHaveBeenCalled();
      expect(result.consentGiven).toBe(true);
    });
  });
});
