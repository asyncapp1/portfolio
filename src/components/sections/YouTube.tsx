import React from 'react';
import styled from 'styled-components';
import { colors, fonts, type, spacing, media, motion } from '../../styles/theme';
import { profileData } from '../../data/profileData';
import { YouTubeVideo } from '../../data/types';
import { formatDates, displayUrl } from '../../utils/text';
import Section from '../common/Section';
import Entry, { EntryList } from '../common/Entry';

/** Accepts a bare id or any YouTube URL (watch?v=, youtu.be/, shorts/, embed/, live/). */
export const videoId = (idOrUrl: string): string => {
  const m = idOrUrl.match(/(?:v=|youtu\.be\/|shorts\/|embed\/|live\/)([\w-]{11})/);
  return m ? m[1] : idOrUrl.trim();
};

/** The YouTube role in the experience list; shown here instead of under Experience. */
export const isYouTubeRole = (link?: string) => !!link && /youtube\.com/.test(link);

const Videos = styled.ul`
  margin-top: ${spacing.s06};
  border-top: 1px solid ${colors.borderSubtle};
`;

const VideoRow = styled.li`
  border-bottom: 1px solid ${colors.borderSubtle};

  a {
    display: grid;
    grid-template-columns: 128px 1fr;
    gap: ${spacing.s05};
    align-items: center;
    padding: ${spacing.s04} ${spacing.s03};
    margin: 0 -${spacing.s03};
    text-decoration: none;
    transition: background-color ${motion.fast};

    &:hover { background: ${colors.layerHover}; }
  }

  img {
    width: 128px;
    aspect-ratio: 16 / 9;
    object-fit: cover;
    background: ${colors.layer};
  }

  strong {
    display: block;
    ${type.headingCompact01}
    color: ${colors.textPrimary};
  }

  span {
    display: block;
    margin-top: ${spacing.s02};
    font-family: ${fonts.mono};
    ${type.code01}
    color: ${colors.textHelper};
  }

  ${media.belowMd} {
    a { grid-template-columns: 96px 1fr; }
    img { width: 96px; }
  }

  ${media.print} {
    a { grid-template-columns: 1fr; padding: 2pt 0; }
    img { display: none; }
  }
`;

const VideoItem: React.FC<{ video: YouTubeVideo }> = ({ video }) => {
  const id = videoId(video.id);
  const meta = [video.published, video.views].filter(Boolean).join(' · ');
  return (
    <VideoRow>
      <a href={`https://www.youtube.com/watch?v=${id}`} target="_blank" rel="noopener noreferrer">
        <img src={`https://i.ytimg.com/vi/${id}/mqdefault.jpg`} alt="" loading="lazy" />
        <div>
          <strong>{video.title}</strong>
          {meta && <span>{meta}</span>}
        </div>
      </a>
    </VideoRow>
  );
};

const YouTube: React.FC = () => {
  const ch = profileData.youtubeChannel;
  const role = profileData.experiences.find(e => isYouTubeRole(e.link));

  return (
    <Section id="youtube" title="YouTube">
      <EntryList $variant="tile">
        <Entry
          variant="tile"
          title={
            <a href={ch.url} target="_blank" rel="noopener noreferrer">
              {ch.name}, {role?.position ?? 'Creator'}
            </a>
          }
          dates={role ? formatDates(role.duration) : undefined}
          subtitle={
            <>
              <a href={ch.url} target="_blank" rel="noopener noreferrer">
                {displayUrl(ch.url)}
              </a>
              {ch.subscribers ? ` · ${ch.subscribers}` : ''}
            </>
          }
          bullets={role?.description ?? [ch.description]}
          stack={ch.topics.join(', ')}
        >
          {ch.videos.length > 0 && (
            <Videos aria-label="Selected videos">
              {ch.videos.map(v => (
                <VideoItem key={v.id} video={v} />
              ))}
            </Videos>
          )}
        </Entry>
      </EntryList>
    </Section>
  );
};

export default YouTube;
