import express from 'express';
import axios from 'axios';

const router = express.Router();

// Cache simples em memória para evitar rate limits excessivos
const cache: Record<string, { data: any, timestamp: number }> = {};
const CACHE_TTL = 1000 * 60 * 60; // 1 hora

router.post('/update-metrics', async (req, res) => {
  const { platforms } = req.body;

  if (!platforms || !Array.isArray(platforms)) {
    return res.status(400).json({ error: 'Lista de plataformas inválida' });
  }

  const updatedPlatforms = await Promise.all(platforms.map(async (platform) => {
    // Se for uma plataforma com repoUrl do GitHub, podemos buscar estrelas e última atualização
    if (platform.repoUrl && platform.repoUrl.includes('github.com')) {
      const cleanUrl = platform.repoUrl.replace(/\/$/, '');
      const parts = cleanUrl.split('github.com/')[1]?.split('/').filter(Boolean);
      if (!parts || parts.length < 2) {
        return platform;
      }
      const repoPath = `${parts[0]}/${parts[1]}`;
      const cacheKey = `github_${repoPath}`;

      if (cache[cacheKey] && (Date.now() - cache[cacheKey].timestamp < CACHE_TTL)) {
        return { ...platform, ...cache[cacheKey].data };
      }

      try {
        const response = await axios.get(`https://api.github.com/repos/${repoPath}`, {
          headers: {
            'Accept': 'application/vnd.github.v3+json',
          }
        });

        const data = response.data;
        const metricsUpdate = {
          githubStars: data.stargazers_count,
          lastUpdate: data.pushed_at,
        };

        if (platform.metrics && typeof platform.metrics === 'object') {
          if (platform.metrics.scores) {
            platform.metrics.scores['Popularidade'] = Math.min(10, Math.floor(data.stargazers_count / 1000));
          }
        }

        cache[cacheKey] = { data: metricsUpdate, timestamp: Date.now() };
        return { ...platform, ...metricsUpdate };
      } catch (error: any) {
        // Silenciosamente ignora 404 ou erros de rede sem poluir logs
        return platform;
      }
    }
    return platform;
  }));

  res.json({ platforms: updatedPlatforms });
});

export default router;
