import React from 'react';
import styled from 'styled-components';
import { colors, type, spacing, media } from '../../styles/theme';
import { profileData } from '../../data/profileData';
import { Container } from './Section';

const Wrapper = styled.footer`
  border-top: 1px solid ${colors.borderSubtle};
  padding: ${spacing.s07} 0 ${spacing.s09};
  ${type.helperText01}
  color: ${colors.textHelper};
`;

const Row = styled.div`
  display: flex;
  justify-content: space-between;
  gap: ${spacing.s05};
  flex-wrap: wrap;

  ${media.belowMd} { flex-direction: column; }
`;

const Footer: React.FC = () => (
  <Wrapper className="no-print">
    <Container>
      <Row>
        <span>
          © {new Date().getFullYear()} {profileData.name}
        </span>
        <span>
          <a href={`mailto:${profileData.email}`}>{profileData.email}</a>
        </span>
      </Row>
    </Container>
  </Wrapper>
);

export default Footer;
