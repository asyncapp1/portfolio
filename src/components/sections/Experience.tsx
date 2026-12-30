import React, { useState } from 'react';
import styled, { css } from 'styled-components';
import { colors, fonts, type, spacing, media } from '../../styles/theme';
import { profileData } from '../../data/profileData';
import { Experience as Job } from '../../data/types';
import { formatDates } from '../../utils/text';
import Section from '../common/Section';
import Logo from '../common/Logo';
import Wordmark from '../common/Wordmark';
import { BulletList, StackTags } from '../common/Entry';
import ShowMore, { collapsedOnScreen } from '../common/ShowMore';
import { isYouTubeRole } from './YouTube';

/** Companies shown in full, before "Show earlier companies". */
const VISIBLE_COMPANIES = 1;
/** Bullets shown per role before "Show more". */
const VISIBLE_BULLETS = 4;

interface CompanyGroup {
  company: string;
  link?: string;
  logo?: string[];
  wordmark?: Job['wordmark'];
  location: string;
  remote?: boolean;
  roles: Job[];
}

/** Consecutive roles at the same company become one group, like a LinkedIn profile. */
const groupByCompany = (jobs: Job[]): CompanyGroup[] =>
  jobs.reduce<CompanyGroup[]>((groups, job) => {
    const last = groups[groups.length - 1];
    if (last && last.company === job.company) last.roles.push(job);
    else
      groups.push({ company: job.company, link: job.link, logo: job.logo, wordmark: job.wordmark, location: job.location, remote: job.remote, roles: [job] });
    return groups;
  }, []);

/** "Feb 2024 - Present" + "Apr 2026 - Present" → overall span of the group. */
const groupSpan = (roles: Job[]) => {
  const first = roles[roles.length - 1].duration.split(/\s*-{1,2}\s*/)[0];
  const last = roles[0].duration.split(/\s*-{1,2}\s*/).pop();
  return formatDates(`${first} - ${last}`);
};

const Groups = styled.ol`
  display: grid;
  gap: ${spacing.s09};

  ${media.print} { gap: 10pt; }
`;

const Group = styled.li`
  ${collapsedOnScreen}
  display: grid;
  grid-template-columns: 40px 1fr;
  gap: ${spacing.s05};

  ${media.print} { display: block; break-inside: avoid; }
`;

/** Company content beside the logo tile; a wordmark has no tile, so its heading starts at the left edge. */
const Content = styled.div<{ $wordmark: boolean }>`
  grid-column: 2;
  min-width: 0;

  > :first-child { margin-left: ${p => (p.$wordmark ? '-56px' : 0)}; }

  ${media.print} { > :first-child { margin-left: 0; } }
`;

const CompanyHead = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: ${spacing.s05};
  min-height: 40px;

  h3 {
    ${type.heading02}
    color: ${colors.textPrimary};
    a { color: inherit; display: inline-block; }
    img { margin-bottom: ${spacing.s02}; }
    a:hover { color: ${colors.linkPrimary}; }
  }

  p {
    ${type.body01}
    color: ${colors.textSecondary};
  }

  ${media.belowMd} { flex-direction: column; gap: 0; }
`;

const Span = styled.span`
  font-family: ${fonts.mono};
  ${type.code01}
  color: ${colors.textHelper};
  white-space: nowrap;
`;

const Roles = styled.ol<{ $multi: boolean }>`
  margin-top: ${spacing.s05};
  display: grid;
  gap: ${spacing.s07};

  ${p =>
    p.$multi &&
    css`
      position: relative;
      padding-left: ${spacing.s06};

      &::before {
        content: '';
        position: absolute;
        left: 4px;
        top: 8px;
        bottom: 8px;
        width: 1px;
        background: ${colors.borderSubtle};
      }

      ${media.print} { padding-left: 0; &::before { display: none; } }
    `}

  ${media.print} { gap: 6pt; margin-top: 4pt; }
`;

const Role = styled.li<{ $multi: boolean; $current: boolean }>`
  position: relative;

  ${p =>
    p.$multi &&
    css`
      &::before {
        content: '';
        position: absolute;
        left: calc(-${spacing.s06} + 0px);
        top: 7px;
        width: 9px;
        height: 9px;
        border-radius: 50%;
        background: ${p.$current ? colors.interactive : colors.background};
        border: 1px solid ${p.$current ? colors.interactive : colors.borderStrong};
      }
      ${media.print} { &::before { display: none; } }
    `}
`;

const RoleHead = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: ${spacing.s05};

  h4 {
    ${type.headingCompact01}
    font-size: 0.9375rem;
    color: ${colors.textPrimary};
  }

  ${media.belowMd} { flex-direction: column; gap: ${spacing.s01}; }
`;

const Current = styled.span`
  margin-left: ${spacing.s03};
  padding: 1px ${spacing.s03};
  border-radius: 24px;
  ${type.label01}
  font-weight: 400;
  background: ${colors.tagBlueBg};
  color: ${colors.tagBlue};

  ${media.print} { display: none; }
`;

const Experience: React.FC = () => {
  const [showAll, setShowAll] = useState(false);
  const groups = groupByCompany(profileData.experiences.filter(e => !isYouTubeRole(e.link)));
  const hiddenCount = showAll ? 0 : Math.max(0, groups.length - VISIBLE_COMPANIES);

  return (
    <Section id="experience" title="Experience">
      <Groups>
        {groups.map((g, gi) => {
          const multi = g.roles.length > 1;
          const name = g.wordmark ? <Wordmark name={g.company} sources={g.wordmark} height={44} /> : g.company;
          return (
            <Group key={g.company + gi} data-collapsed={hiddenCount > 0 && gi >= VISIBLE_COMPANIES}>
              {!g.wordmark && <Logo name={g.company} sources={g.logo} />}
              <Content $wordmark={!!g.wordmark}>
                <CompanyHead>
                  <div>
                    <h3>
                      {g.link ? (
                        <a href={g.link} target="_blank" rel="noopener noreferrer">
                          {name}
                        </a>
                      ) : (
                        name
                      )}
                    </h3>
                    <p>
                      {multi ? `${g.roles.length} roles · ` : ''}
                      {g.location}
                      {g.remote ? ' · Remote' : ''}
                    </p>
                  </div>
                  {multi && <Span>{groupSpan(g.roles)}</Span>}
                </CompanyHead>

                <Roles $multi={multi}>
                  {g.roles.map(r => {
                    const current = /present/i.test(r.duration);
                    return (
                      <Role key={r.position + r.duration} $multi={multi} $current={current}>
                        <RoleHead>
                          <h4>
                            {r.position}
                            {current && <Current>Current</Current>}
                          </h4>
                          <Span>{formatDates(r.duration)}</Span>
                        </RoleHead>
                        <BulletList bullets={r.description} limit={gi < VISIBLE_COMPANIES ? undefined : VISIBLE_BULLETS} />
                        <StackTags stack={r.technologies} />
                      </Role>
                    );
                  })}
                </Roles>
              </Content>
            </Group>
          );
        })}
      </Groups>
      {hiddenCount > 0 && (
        <ShowMore onClick={() => setShowAll(true)} style={{ marginTop: spacing.s07, marginLeft: 56 }}>
          Show {hiddenCount} earlier {hiddenCount === 1 ? 'company' : 'companies'}
        </ShowMore>
      )}
    </Section>
  );
};

export default Experience;
