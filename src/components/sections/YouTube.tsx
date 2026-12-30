import React, { useRef, useState } from 'react';
import styled from 'styled-components';
import { FaPlay } from 'react-icons/fa6';
import { FiArrowUpRight, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { colors, fonts, type, spacing, radius, media, motion } from '../../styles/theme';
import { profileData } from '../../data/profileData';
import { YouTubeChannel, YouTubeVideo } from '../../data/types';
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

const ChannelTitle = styled.a`
  display: inline-flex;
  align-items: center;
  gap: ${spacing.s03};

  img { width: 36px; height: 36px; flex-shrink: 0; }
`;

const RowHead = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: ${spacing.s06};
  padding-top: ${spacing.s05};
  border-top: 1px solid ${colors.borderSubtle};

  h4 { ${type.headingCompact01} color: ${colors.textPrimary}; }
  div { display: flex; gap: ${spacing.s02}; }
`;

const ArrowButton = styled.button`
  width: 40px;
  height: 40px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  color: ${colors.textPrimary};
  transition: background-color ${motion.fast};

  &:hover:not(:disabled) { background: ${colors.borderSubtle}; }
  &:disabled { opacity: 0.3; cursor: default; }
`;

/** Equal cards in one row that scrolls left and right. */
const Videos = styled.ul`
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: 264px;
  gap: ${spacing.s05};
  margin-top: ${spacing.s04};
  padding-bottom: ${spacing.s04};
  overflow-x: auto;
  scroll-snap-type: x proximity;
  scrollbar-width: thin;

  li { scroll-snap-align: start; }

  ${media.belowMd} { grid-auto-columns: 240px; }
  ${media.print} { display: block; }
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

const VideoLink = styled.a`
  display: grid;
  gap: ${spacing.s04};
  /* Keeps the focus ring inside the scrolling row. */
  outline-offset: -2px;
  text-decoration: none;

  strong {
    display: block;
    ${type.headingCompact01}
    color: ${colors.textPrimary};
  }
  &:hover strong { color: ${colors.linkPrimary}; text-decoration: underline; }

  small {
    display: block;
    margin-top: ${spacing.s02};
    font-family: ${fonts.mono};
    ${type.code01}
    color: ${colors.textHelper};
  }

  ${media.print} { display: block; padding: 2pt 0; }
`;

/** Last card in the row. Dark in both themes so the pastel logo stands out. */
const MoreCard = styled.a`
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: ${spacing.s02};
  padding: ${spacing.s05};
  border-radius: ${radius.tile};
  background: #161616;
  color: #ffffff !important;
  text-align: center;
  text-decoration: none !important;
  outline-offset: -2px;

  img { width: 72px; height: 72px; margin-bottom: ${spacing.s03}; }
  strong { ${type.heading02} }
  span {
    display: inline-flex;
    align-items: center;
    gap: ${spacing.s02};
    ${type.body01}
    color: #c6c6c6;
  }
  &:hover strong { text-decoration: underline; }

  ${media.print} { display: none; }
`;

const VideoItem: React.FC<{ video: YouTubeVideo }> = ({ video }) => {
  const id = videoId(video.id);
  const meta = [video.published, video.views].filter(Boolean).join(' · ');
  return (
    <li>
      <VideoLink href={`https://www.youtube.com/watch?v=${id}`} target="_blank" rel="noopener noreferrer">
        <Thumb>
          <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" />
          <Icon icon={FaPlay} size={12} />
        </Thumb>
        <div>
          <strong>{video.title}</strong>
          {meta && <small>{meta}</small>}
        </div>
      </VideoLink>
    </li>
  );
};

const VideoCarousel: React.FC<{ channel: YouTubeChannel }> = ({ channel }) => {
  const row = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const updateEdge = () => {
    const el = row.current;
    if (el) setEdge({ start: el.scrollLeft < 2, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 2 });
  };
  const scroll = (direction: 1 | -1) => {
    const el = row.current;
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollBy({ left: direction * el.clientWidth * 0.8, behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <>
      <RowHead>
        <h4>Latest videos</h4>
        <div className="no-print">
          <ArrowButton type="button" onClick={() => scroll(-1)} disabled={edge.start} aria-label="Scroll videos left">
            <Icon icon={FiChevronLeft} size={20} />
          </ArrowButton>
          <ArrowButton type="button" onClick={() => scroll(1)} disabled={edge.end} aria-label="Scroll videos right">
            <Icon icon={FiChevronRight} size={20} />
          </ArrowButton>
        </div>
      </RowHead>
      <Videos ref={row} onScroll={updateEdge} aria-label="Latest videos">
        {channel.videos.map(v => (
          <VideoItem key={v.id} video={v} />
        ))}
        <li>
          <MoreCard href={`${channel.url}/videos`} target="_blank" rel="noopener noreferrer">
            <img src={channel.logo} alt="" />
            <strong>Watch more videos</strong>
            <span>
              {channel.name} on YouTube <Icon icon={FiArrowUpRight} size={14} />
            </span>
          </MoreCard>
        </li>
      </Videos>
    </>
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
            <ChannelTitle href={ch.url} target="_blank" rel="noopener noreferrer">
              <img src={ch.logo} alt="" />
              <span>
                {ch.name}, {role?.position ?? 'Creator'}
              </span>
            </ChannelTitle>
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
          {ch.videos.length > 0 && <VideoCarousel channel={ch} />}
        </Entry>
      </EntryList>
    </Section>
  );
};

export default YouTube;
