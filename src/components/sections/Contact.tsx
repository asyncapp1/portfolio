import React, { useState } from 'react';
import styled from 'styled-components';
import { FaCopy, FaCheck, FaLinkedin, FaGithub, FaYoutube, FaPhone, FaLocationDot, FaArrowRight } from 'react-icons/fa6';
import { colors, fonts, spacing, radius, media } from '../../styles/theme';
import { profileData } from '../../data/profileData';
import Section from '../common/Section';
import Reveal from '../common/Reveal';
import Button from '../common/Button';
import Icon from '../common/Icon';

const Grid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: clamp(2rem, 6vw, 5rem);

  ${media.lg} { grid-template-columns: 1fr; }
`;

const Email = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: ${spacing.sm};
  margin-bottom: ${spacing.xl};

  a {
    font-family: ${fonts.display};
    font-size: clamp(1.5rem, 3.6vw, 2.4rem);
    line-height: 1.2;
    color: ${colors.text};
    border-bottom: 1px solid ${colors.border};
    transition: border-color 0.2s ease, color 0.2s ease;
    word-break: break-all;

    &:hover { color: ${colors.accent}; border-color: ${colors.accent}; }
  }
`;

const CopyButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-family: ${fonts.mono};
  font-size: 0.75rem;
  color: ${colors.muted};
  padding: 0.4rem 0.7rem;
  border: 1px solid ${colors.border};
  border-radius: ${radius.full};

  &:hover { color: ${colors.text}; border-color: ${colors.text}; }
`;

const Details = styled.ul`
  display: grid;
  gap: ${spacing.md};
  color: ${colors.muted};
  margin-bottom: ${spacing.xl};

  li { display: flex; align-items: center; gap: 0.75rem; }
  a:hover { color: ${colors.text}; }
`;

const Socials = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${spacing.sm};
`;

const Form = styled.form`
  display: grid;
  gap: ${spacing.md};
  padding: ${spacing.xl};
  background: ${colors.surface};
  border: 1px solid ${colors.border};
  border-radius: ${radius.lg};

  ${media.sm} { padding: ${spacing.lg}; }
`;

const Field = styled.label`
  display: grid;
  gap: 0.4rem;
  font-size: 0.85rem;
  color: ${colors.muted};

  input, textarea {
    width: 100%;
    padding: 0.8rem 0.95rem;
    font-size: 0.95rem;
    color: ${colors.text};
    background: ${colors.bg};
    border: 1px solid ${colors.border};
    border-radius: ${radius.md};
    transition: border-color 0.2s ease;

    &::placeholder { color: ${colors.subtle}; }
    &:focus { outline: none; border-color: ${colors.accent}; }
  }

  textarea { min-height: 140px; resize: vertical; }
`;

const Note = styled.p`
  font-size: 0.8rem;
  color: ${colors.subtle};
`;

const Contact: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: '', subject: '', message: '' });

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profileData.email}`;
    }
  };

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  // No backend: the form opens the visitor's email app with everything filled in.
  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = form.subject || `Hello from ${form.name || 'your portfolio'}`;
    const body = `${form.message}\n\n${form.name}`;
    window.location.href = `mailto:${profileData.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <Section
      id="contact"
      eyebrow="05 · Contact"
      title={<>Let's build <em>something</em>.</>}
      intro="Hiring, freelance work, or a question about one of my videos: my inbox is open."
    >
      <Grid>
        <Reveal>
          <Email>
            <a href={`mailto:${profileData.email}`}>{profileData.email}</a>
            <CopyButton onClick={copy} aria-live="polite">
              <Icon icon={copied ? FaCheck : FaCopy} size={11} /> {copied ? 'Copied' : 'Copy'}
            </CopyButton>
          </Email>
          <Details>
            <li>
              <Icon icon={FaPhone} size={14} />
              <a href={`tel:${profileData.phone.replace(/\s/g, '')}`}>{profileData.phone}</a>
            </li>
            <li>
              <Icon icon={FaLocationDot} size={14} />
              {profileData.location}
            </li>
          </Details>
          <Socials>
            <Button as="a" href={profileData.linkedin} target="_blank" rel="noopener noreferrer" $variant="ghost" $size="sm">
              <Icon icon={FaLinkedin} /> LinkedIn
            </Button>
            <Button as="a" href={profileData.github} target="_blank" rel="noopener noreferrer" $variant="ghost" $size="sm">
              <Icon icon={FaGithub} /> GitHub
            </Button>
            <Button as="a" href={profileData.youtube} target="_blank" rel="noopener noreferrer" $variant="ghost" $size="sm">
              <Icon icon={FaYoutube} /> YouTube
            </Button>
          </Socials>
        </Reveal>

        <Reveal delay={0.1}>
          <Form onSubmit={onSubmit}>
            <Field>
              Your name
              <input name="name" value={form.name} onChange={onChange} placeholder="Jane Doe" autoComplete="name" required />
            </Field>
            <Field>
              Subject
              <input name="subject" value={form.subject} onChange={onChange} placeholder="Flutter role at Acme" />
            </Field>
            <Field>
              Message
              <textarea name="message" value={form.message} onChange={onChange} placeholder="Tell me a bit about it…" required />
            </Field>
            <Button type="submit">
              Write the email <Icon icon={FaArrowRight} size={12} />
            </Button>
            <Note>Opens your email app with this message filled in.</Note>
          </Form>
        </Reveal>
      </Grid>
    </Section>
  );
};

export default Contact;
