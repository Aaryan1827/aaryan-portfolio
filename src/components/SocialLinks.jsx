import { Github, Linkedin, Mail } from 'lucide-react';
import { content } from '../data/content';

export function SocialLinks({ className = '', buttonSize = 'md' }) {
  const { github, linkedin, email } = content.contact;

  const sizeClasses =
    buttonSize === 'lg' ? 'h-11 w-11 rounded-[13px]' : 'h-10 w-10 rounded-[12px]';

  const items = [
    {
      key: 'github',
      href: github?.trim(),
      label: 'GitHub profile',
      Icon: Github,
    },
    {
      key: 'linkedin',
      href: linkedin?.trim(),
      label: 'LinkedIn profile',
      Icon: Linkedin,
    },
    {
      key: 'email',
      href: email?.trim()
        ? email.trim().startsWith('mailto:')
          ? email.trim()
          : `mailto:${email.trim()}`
        : '',
      label: 'Send email',
      Icon: Mail,
    },
  ].filter((item) => Boolean(item.href));

  if (items.length === 0) {
    return null;
  }

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {items.map(({ key, href, label, Icon }) => (
        <a
          key={key}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          className={`glass-surface glass-surface-interactive inline-flex items-center justify-center text-text-muted hover:text-accent ${sizeClasses}`}
        >
          <Icon className="h-[19px] w-[19px]" strokeWidth={1.75} aria-hidden="true" />
        </a>
      ))}
    </div>
  );
}
