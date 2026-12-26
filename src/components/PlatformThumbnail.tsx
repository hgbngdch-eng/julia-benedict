import React from 'react';
import { ExternalLink, Play, Youtube, Image as ImageIcon } from 'lucide-react';
import { Platform, VideoLink } from '../types';
import { getCategoryAsset } from './virtMediaAssets';
import { getVirtualizationMedia } from '../virtualizationMedia';
import { getDistroMedia } from '../distroMedia';
import { getAppHostMedia } from '../appHostsData';
import { getAiOsMedia } from '../aiOsData';

function resolveMedia(platform: Platform) {
  const isOsVisual = platform.visualCategory?.startsWith('os-');
  const fallback = isOsVisual
    ? (getAiOsMedia(platform.id) ?? getAppHostMedia(platform.id) ?? getDistroMedia(platform.id) ?? getVirtualizationMedia(platform.id))
    : (getVirtualizationMedia(platform.id) ?? getAiOsMedia(platform.id) ?? getAppHostMedia(platform.id) ?? getDistroMedia(platform.id));
  const visualCategory = platform.visualCategory ?? fallback?.visualCategory;
  const brandCode = platform.brandCode ?? fallback?.brandCode ?? platform.name.slice(0, 3).toUpperCase();
  const accentHex = platform.accentHex ?? fallback?.accentHex;
  const imageCaption = platform.imageCaption ?? fallback?.imageCaption;
  const officialVideoChannelUrl = platform.officialVideoChannelUrl ?? fallback?.officialVideoChannelUrl;
  const videos: VideoLink[] = (platform.videos && platform.videos.length > 0)
    ? platform.videos
    : (fallback?.videos ?? []);
  const categoryAsset = getCategoryAsset(visualCategory);

  return {
    visualCategory,
    brandCode,
    accentHex: accentHex ?? categoryAsset.defaultAccent,
    imageCaption: imageCaption ?? platform.focus,
    officialVideoChannelUrl,
    videos,
    imageSrc: platform.heroImageUrl ?? platform.thumbnailUrl ?? categoryAsset.image,
    categoryLabel: categoryAsset.label,
    categoryShortLabel: categoryAsset.shortLabel,
  };
}

export function hasPlatformMedia(platform: Platform): boolean {
  return Boolean(
    platform.visualCategory ||
      platform.thumbnailUrl ||
      platform.heroImageUrl ||
      getVirtualizationMedia(platform.id) ||
      getAiOsMedia(platform.id) ||
      getAppHostMedia(platform.id) ||
      getDistroMedia(platform.id)
  );
}

export function getPlatformVideos(platform: Platform): VideoLink[] {
  return resolveMedia(platform).videos;
}

interface PlatformThumbnailProps {
  platform: Platform;
}

export const PlatformThumbnail: React.FC<PlatformThumbnailProps> = ({ platform }) => {
  if (!hasPlatformMedia(platform)) return null;
  const media = resolveMedia(platform);

  return (
    <div
      className="relative w-14 h-9 rounded-lg overflow-hidden shrink-0 border border-zinc-800/90 bg-zinc-900 group-hover:border-zinc-700 transition-all shadow-inner"
      title={`${media.categoryShortLabel} · ${platform.name}`}
    >
      <img
        src={media.imageSrc}
        alt={`Thumbnail de ${platform.name}`}
        referrerPolicy="no-referrer"
        loading="lazy"
        className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-300"
      />
      <div
        className="absolute inset-0 bg-gradient-to-tr from-black/85 via-black/40 to-transparent"
      />
      <span
        className="absolute bottom-0.5 right-1 font-mono text-[9px] font-black tracking-tight text-white drop-shadow"
      >
        {media.brandCode}
      </span>
      <span
        className="absolute top-1 left-1 w-1.5 h-1.5 rounded-full"
        style={{ backgroundColor: media.accentHex }}
      />
    </div>
  );
};

interface PlatformHeroBannerProps {
  platform: Platform;
  onJumpToVideos?: () => void;
}

export const PlatformHeroBanner: React.FC<PlatformHeroBannerProps> = ({ platform, onJumpToVideos }) => {
  if (!hasPlatformMedia(platform)) return null;
  const media = resolveMedia(platform);

  return (
    <div className="relative w-full rounded-3xl overflow-hidden border border-zinc-800/80 bg-zinc-950 shadow-2xl">
      <div className="relative aspect-[21/9] min-h-[200px] max-h-[340px] w-full">
        <img
          src={media.imageSrc}
          alt={`Imagem ilustrativa da arquitetura de ${platform.name}`}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/45 to-black/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050505]/85 via-transparent to-transparent" />

        {/* Subtle corner monogram */}
        <div className="absolute top-5 right-5 flex items-center gap-2 px-3 py-1.5 rounded-xl bg-black/65 backdrop-blur-md border border-white/10">
          <span
            className="w-2 h-2 rounded-full shrink-0"
            style={{ backgroundColor: media.accentHex }}
          />
          <span className="font-mono text-xs font-black tracking-widest text-zinc-100">
            {media.brandCode}
          </span>
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.22em] text-zinc-300">
              <ImageIcon className="w-3.5 h-3.5" style={{ color: media.accentHex }} />
              <span>{media.categoryLabel}</span>
            </div>
            <p className="text-sm md:text-base text-zinc-200 font-medium leading-snug">
              {media.imageCaption}
            </p>
          </div>

          {media.videos.length > 0 && onJumpToVideos && (
            <button
              onClick={onJumpToVideos}
              className="shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-red-500/90 hover:bg-red-500 text-white text-xs font-black uppercase tracking-widest transition-all shadow-lg shadow-red-950/40 cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-white" /> Ver {media.videos.length} Vídeos
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

interface PlatformVideoGalleryProps {
  platform: Platform;
}

const KIND_LABELS: Record<VideoLink['kind'], string> = {
  official: 'Canal Oficial',
  tutorial: 'Tutorial 2026',
  'deep-dive': 'Deep Dive',
  comparison: 'Comparativo',
};

export const PlatformVideoGallery: React.FC<PlatformVideoGalleryProps> = ({ platform }) => {
  const media = resolveMedia(platform);
  if (media.videos.length === 0) return null;

  return (
    <section id="videos-section" className="space-y-6 mt-12 scroll-mt-24">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h3 className="text-[11px] font-black uppercase tracking-[0.3em] text-zinc-500 flex items-center gap-2">
          <Youtube className="w-4 h-4 text-red-500" /> Vídeos, Demos & Tutoriais Atualizados
        </h3>
        {media.officialVideoChannelUrl && (
          <a
            href={media.officialVideoChannelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 bg-red-500/10 hover:bg-red-500/20 border border-red-500/25 text-red-400 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all w-fit"
          >
            <Youtube className="w-3.5 h-3.5" /> Abrir Canal Oficial <ExternalLink className="w-3 h-3" />
          </a>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {media.videos.map((video, idx) => (
          <a
            key={idx}
            href={video.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-2xl overflow-hidden bg-zinc-950 border border-zinc-800/80 hover:border-red-500/50 transition-all flex flex-col shadow-xl"
          >
            {/* 16:9 Video Thumbnail Preview */}
            <div className="relative aspect-video w-full overflow-hidden bg-zinc-900">
              <img
                src={video.thumbnailUrl || media.imageSrc}
                alt={`Prévia de vídeo: ${video.title}`}
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full h-full object-cover opacity-75 group-hover:opacity-95 group-hover:scale-105 transition-all duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/20" />

              {/* Top metadata */}
              <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                <span className="px-2 py-0.5 rounded-md bg-black/75 backdrop-blur-sm text-[9px] font-black uppercase tracking-widest text-zinc-200 border border-white/10">
                  {KIND_LABELS[video.kind]}
                </span>
                {video.year && (
                  <span className="px-2 py-0.5 rounded-md bg-black/75 backdrop-blur-sm font-mono text-[9px] font-bold text-zinc-300 border border-white/10">
                    {video.year}
                  </span>
                )}
              </div>

              {/* Center Play Button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-12 h-12 rounded-full bg-red-600/90 group-hover:bg-red-500 group-hover:scale-110 transition-all flex items-center justify-center shadow-2xl shadow-black/60 border border-white/20">
                  <Play className="w-5 h-5 text-white fill-white ml-0.5" />
                </div>
              </div>

              {/* Bottom Brand Code */}
              <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between">
                <span className="font-mono text-[10px] font-black tracking-widest text-zinc-200/90">
                  {media.brandCode} · {media.categoryShortLabel}
                </span>
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: media.accentHex }}
                />
              </div>
            </div>

            {/* Card Body */}
            <div className="p-4 flex-1 flex flex-col justify-between gap-3">
              <h4 className="text-sm font-bold text-zinc-100 group-hover:text-white leading-snug line-clamp-2">
                {video.title}
              </h4>
              <div className="flex items-center justify-between text-[10px] font-bold text-zinc-500 pt-2 border-t border-zinc-800/70">
                <span className="uppercase tracking-wider truncate">{video.channel || 'YouTube'}</span>
                <span className="inline-flex items-center gap-1 text-red-400 group-hover:text-red-300 shrink-0 uppercase tracking-widest">
                  Assistir <ExternalLink className="w-3 h-3" />
                </span>
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};
