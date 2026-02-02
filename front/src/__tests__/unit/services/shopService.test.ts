import { describe, it, expect, vi, beforeEach } from 'vitest';
import { shopService } from '../../../services/shopService';
import api from '../../../services/api';

vi.mock('../../../services/api');

describe('ShopService', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('getUserShop', () => {
    it('devrait récupérer la boutique utilisateur', async () => {
      const mockShop = {
        data: {
          data: {
            date: new Date().toISOString(),
            shops: [
              { id: 'shop-1', skinId: 'skin-1', userId: 'user-1' }
            ]
          }
        }
      };

      vi.mocked(api.get).mockResolvedValue(mockShop);

      const result = await shopService.getUserShop();

      expect(api.get).toHaveBeenCalledWith('/shop', { params: {} });
      expect(result.shops).toBeDefined();
    });

    it('devrait gérer l\'absence de boutique', async () => {
      vi.mocked(api.get).mockRejectedValue(new Error('No shop available'));

      await expect(shopService.getUserShop()).rejects.toThrow();
    });
  });

  describe('getShopHistory', () => {
    it('devrait récupérer l\'historique de la boutique', async () => {
      const mockHistory = {
        data: {
          data: {
            shops: [
              { id: 'shop-1', date: '2024-01-01' },
              { id: 'shop-2', date: '2024-01-02' }
            ],
            total: 2
          }
        }
      };

      vi.mocked(api.get).mockResolvedValue(mockHistory);

      const result = await shopService.getShopHistory(30, 0);

      expect(api.get).toHaveBeenCalledWith('/shop/history', {
        params: { limit: 30, offset: 0 }
      });
      expect(result.shops).toHaveLength(2);
    });

    it('devrait accepter les paramètres de pagination', async () => {
      const mockResponse = { data: { data: { shops: [], total: 0 } } };
      vi.mocked(api.get).mockResolvedValue(mockResponse);

      await shopService.getShopHistory(10, 20);

      expect(api.get).toHaveBeenCalledWith('/shop/history', {
        params: { limit: 10, offset: 20 }
      });
    });
  });
});
