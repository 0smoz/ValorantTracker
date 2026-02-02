import { describe, it, expect, vi, beforeEach } from 'vitest';
import { valorantService } from '../../../services/valorantService';
import api from '../../../services/api';

vi.mock('../../../services/api');

describe('ValorantService', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('getPlayerStats', () => {
    it('devrait récupérer les stats du joueur', async () => {
      const mockStats = {
        data: {
          data: {
            account: { name: 'Player1', tag: 'TAG' },
            mmr: { currentRank: 'Gold' }
          }
        }
      };

      vi.mocked(api.get).mockResolvedValue(mockStats);

      const result = await valorantService.getPlayerStats();

      expect(api.get).toHaveBeenCalledWith('/valorant/stats');
      expect(result.account).toBeDefined();
    });

    it('devrait gérer les erreurs d\'authentification', async () => {
      vi.mocked(api.get).mockRejectedValue(new Error('Unauthorized'));

      await expect(valorantService.getPlayerStats()).rejects.toThrow();
    });
  });

  describe('getMatchHistory', () => {
    it('devrait récupérer l\'historique des matchs', async () => {
      const mockMatches = {
        data: {
          data: {
            matches: [
              { matchId: 'match-1', gameMode: 'competitive' },
              { matchId: 'match-2', gameMode: 'competitive' }
            ]
          }
        }
      };

      vi.mocked(api.get).mockResolvedValue(mockMatches);

      const result = await valorantService.getMatchHistory('competitive', 10);

      expect(api.get).toHaveBeenCalledWith('/valorant/matches', {
        params: { mode: 'competitive', size: 10 }
      });
      expect(result).toBeDefined();
    });
  });
});
