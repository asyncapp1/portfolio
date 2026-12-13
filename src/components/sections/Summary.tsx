import React from 'react';
import styled from 'styled-components';
import { colors, type, spacing } from '../../styles/theme';
import { profileData } from '../../data/profileData';
import Section from '../common/Section';

const Text = styled.div`
  display: grid;
  gap: ${spacing.s05};
  max-width: 70ch;

  p {
    ${type.body02}
    color: ${colors.textPrimary};
  }
`;

const Summary: React.FC = () => (
  <Section id="summary" title="Summary">
    <Text>
      {profileData.about.map((para, i) => (
        <p key={i}>{para}</p>
      ))}
    </Text>
  </Section>
);

export default Summary;
