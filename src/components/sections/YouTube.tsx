import React from 'react';
import styled from 'styled-components';
import { FaYoutube, FaPlay } from 'react-icons/fa6';
import { FiArrowUpRight } from 'react-icons/fi';
import { colors, fonts, spacing, radius, media } from '../../styles/theme';
import { profileData } from '../../data/profileData';
import { YouTubeVideo } from '../../data/types';
import Section from '../common/Section';
import Reveal from '../common/Reveal';
import Button from '../common/Button';
import Icon from '../common/Icon';
import { Tags, Tag } from '../common/Tags';

/** Accepts a bare id or any YouTube URL (watch?v=, youtu.be/, shorts/, embed/). */
export const videoId = (idOrUrl: string): string => {
  const m = idOrUrl.match(/(?:v=|youtu\.be\/|shorts\/|embed\/|live\/)([\w-]{11})/);
  return m ? m[1] : idOrUrl.trim();
};

const Grid = styled.div<{ $hasVideos: boolean }>`
  display: grid;
  grid-template-columns: ${p => (p.$hasVideos ? '0.8fr 1.2fr' : '1fr')};
  gap: clamp(1.5rem, 4vw, 3rem);
  align-items: start;

  ${media.lg} { grid-template-columns: 1fr; }
`;

const Channel = styled.div`
  padding: ${spacing.xl};
  background: ${colors.surface};
  border: 1px solid ${colors.border};
  border-radius: ${radius.lg};
`;

const ChannelHead = styled.div`
  display: flex;
  align-items: center;
  gap: ${spacing.md};
  margin-bottom: ${spacing.lg};
`;

const Logo = styled.span`
  width: 52px;
  height: 52px;
  flex-shrink: 0;
  display: grid;
  place-items: center;
  border-radius: ${radius.md};
  background: #ff0033;
  color: #fff;
  font-size: 1.6rem;
`;

const ChannelName = styled.h3`
  font-family: ${fonts.display};
  font-weight: 400;
  font-size: 2rem;
  line-height: 1;
  color: ${colors.text};

  small {
    display: block;
    font-family: ${fonts.mono};
    font-size: 0.75rem;
    color: ${colors.subtle};
    margin-top: 0.35rem;
  }
`;

const ChannelText = styled.p`
  color: ${colors.muted};
  margin-bottom: ${spacing.lg};
`;

const Videos = styled.ul`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${spacing.lg};

  li:first-child { grid-column: 1 / -1; }

  ${media.sm} { grid-template-columns: 1fr; }
`;

const VideoLink = styled.a`
  display: block;

  &:hover img { transform: scale(1.03); }
  &:hover h4 { color: ${colors.accent}; }
`;

const Thumb = styled.div`
  position: relative;
  aspect-ratio: 16 / 9;
  border-radius: ${radius.md};
  overflow: hidden;
  background: ${colors.surface};
  border: 1px solid ${colors.border};

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.4s ease;
  }

  span {
    position: absolute;
    right: 0.75rem;
    bottom: 0.75rem;
    width: 40px;
    height: 40px;
    display: grid;
    place-items: center;
    border-radius: 50%;
    background: rgba(0, 0, 0, 0.7);
    color: #fff;
    font-size: 0.8rem;
  }
`;

const VideoTitle = styled.h4`
  font-size: 1rem;
  font-weight: 600;
  margin-top: ${spacing.md};
  color: ${colors.text};
  transition: color 0.2s ease;
`;

const VideoMeta = styled.p`
  font-family: ${fonts.mono};
  font-size: 0.75rem;
  color: ${colors.subtle};
  margin-top: 0.3rem;
`;

const VideoDesc = styled.p`
  font-size: 0.9rem;
  color: ${colors.muted};
  margin-top: 0.35rem;
`;

const VideoCard: React.FC<{ video: YouTubeVideo; large?: boolean }> = ({ video, large }) => {
  const id = videoId(video.id);
  const meta = [video.published, video.views].filter(Boolean).join(' · ');
  return (
    <VideoLink href={`https://www.youtube.com/watch?v=${id}`} target="_blank" rel="noopener noreferrer">
      <Thumb>
        <img
          src={`https://i.ytimg.com/vi/${id}/${large ? 'maxresdefault' : 'hqdefault'}.jpg`}
          onError={e => {
            // maxresdefault is missing for some videos; fall back to the smaller thumbnail.
            const img = e.currentTarget;
            if (!img.src.includes('hqdefault')) img.src = `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
          }}
          alt=""
          loading="lazy"
        />
        <span>
          <Icon icon={FaPlay} />
        </span>
      </Thumb>
      <VideoTitle>{video.title}</VideoTitle>
      {meta && <VideoMeta>{meta}</VideoMeta>}
      {video.description && <VideoDesc>{video.description}</VideoDesc>}
    </VideoLink>
  );
};

const YouTube: React.FC = () => {
  const ch = profileData.youtubeChannel;
  const hasVideos = ch.videos.length > 0;

  return (
    <Section
      id="youtube"
      eyebrow="04 · YouTube"
      title={<>I also <em>teach</em> it.</>}
      intro={`On ${ch.name} I share what I learn building production Flutter and full-stack apps.`}
    >
      <Grid $hasVideos={hasVideos}>
        <Reveal>
          <Channel>
            <ChannelHead>
              <Logo>
                <Icon icon={FaYoutube} />
              </Logo>
              <ChannelName>
                {ch.name}
                <small>
                  {ch.handle}
                  {ch.subscribers ? ` · ${ch.subscribers}` : ''}
                </small>
              </ChannelName>
            </ChannelHead>
            <ChannelText>{ch.description}</ChannelText>
            <Tags style={{ marginBottom: spacing.xl }}>
              {ch.topics.map(t => (
                <Tag key={t}>{t}</Tag>
              ))}
            </Tags>
            <Button as="a" href={`${ch.url}?sub_confirmation=1`} target="_blank" rel="noopener noreferrer">
              <Icon icon={FaYoutube} /> Subscribe
            </Button>{' '}
            <Button as="a" href={`${ch.url}/videos`} target="_blank" rel="noopener noreferrer" $variant="ghost">
              All videos <Icon icon={FiArrowUpRight} size={12} />
            </Button>
          </Channel>
        </Reveal>

        {hasVideos && (
          <Reveal delay={0.1}>
            <Videos>
              {ch.videos.map((v, i) => (
                <li key={v.id}>
                  <VideoCard video={v} large={i === 0} />
                </li>
              ))}
            </Videos>
          </Reveal>
        )}
      </Grid>
    </Section>
  );
};

export default YouTube;
