import React from 'react';
import styled, { css } from 'styled-components';
import { FaPlay } from 'react-icons/fa6';
import { colors, fonts, type, spacing, radius, media, motion } from '../../styles/theme';
import { profileData } from '../../data/profileData';
import { YouTubeVideo } from '../../data/types';
import { formatDates, displayUrl } from '../../utils/text';
import Section from '../common/Section';
import Icon from '../common/Icon';
import Entry, { EntryList } from '../common/Entry';

/** Accepts a bare id or any YouTube URL (watch?v=, youtu.be/, shorts/, embed/, live/). */
export const videoId = (idOrUrl: string): string => {
  const m = idOrUrl.match(/(?:v=|youtu\.be\/|shorts\/|embed\/|live\/)([\w-]{11})/);
  return m ? m[1] : idOrUrl.trim();
};

/** The YouTube role in the experience list; shown here instead of under Experience. */
export const isYouTubeRole = (link?: string) => !!link && /youtube\.com/.test(link);

/** Latest video large on top, the rest as cards below it. */
const Videos = styled.ul`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: ${spacing.s06} ${spacing.s05};
  margin-top: ${spacing.s06};
  padding-top: ${spacing.s06};
  border-top: 1px solid ${colors.borderSubtle};

  ${media.belowMd} { grid-template-columns: minmax(0, 1fr); }
  ${media.print} { display: block; margin-top: 6pt; padding-top: 6pt; }
`;

const Thumb = styled.div`
  position: relative;
  aspect-ratio: 16 / 9;
  border-radius: ${radius.tile};
  overflow: hidden;
  background: ${colors.borderSubtle};

  img { width: 100%; height: 100%; object-fit: cover; }

  svg {
    position: absolute;
    left: ${spacing.s03};
    bottom: ${spacing.s03};
    width: 40px;
    height: 28px;
    padding: ${spacing.s03};
    border-radius: ${radius.tag};
    background: #161616;
    color: #ffffff;
  }

  ${media.print} { display: none; }
`;

const VideoCard = styled.li<{ $latest: boolean }>`
  a {
    display: grid;
    gap: ${spacing.s04};
    text-decoration: none;
  }

  strong {
    display: block;
    ${type.headingCompact01}
    color: ${colors.textPrimary};
    transition: color ${motion.fast};
  }
  a:hover strong { color: ${colors.linkPrimary}; text-decoration: underline; }

  small {
    display: block;
    margin-top: ${spacing.s02};
    font-family: ${fonts.mono};
    ${type.code01}
    color: ${colors.textHelper};
  }

  ${p =>
    p.$latest &&
    css`
      grid-column: 1 / -1;

      a { grid-template-columns: 1.25fr 1fr; gap: ${spacing.s06}; align-items: center; }
      strong { ${type.heading03} font-weight: 600; }

      ${media.belowMd} { a { grid-template-columns: minmax(0, 1fr); gap: ${spacing.s04}; } }
    `}

  ${media.print} { a { display: block; padding: 2pt 0; } }
`;

const VideoItem: React.FC<{ video: YouTubeVideo; latest: boolean }> = ({ video, latest }) => {
  const id = videoId(video.id);
  const meta = [latest && 'Latest video', video.published, video.views].filter(Boolean).join(' · ');
  return (
    <VideoCard $latest={latest}>
      <a href={`https://www.youtube.com/watch?v=${id}`} target="_blank" rel="noopener noreferrer">
        <Thumb>
          <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" />
          <Icon icon={FaPlay} size={12} />
        </Thumb>
        <div>
          <strong>{video.title}</strong>
          {meta && <small>{meta}</small>}
        </div>
      </a>
    </VideoCard>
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
              {ch.videos.map((v, i) => (
                <VideoItem key={v.id} video={v} latest={i === 0} />
              ))}
            </Videos>
          )}
        </Entry>
      </EntryList>
    </Section>
  );
};

export default YouTube;
