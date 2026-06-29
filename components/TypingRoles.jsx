'use client';

import { useEffect, useState } from 'react';

/**
 * Types out each role one-by-one (type -> pause -> delete -> next role),
 * looping forever, with a blinking caret. Subtle and accessible.
 */
export default function TypingRoles({ roles, className = '' }) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[index % roles.length];

    // pause when a full word is shown before deleting
    if (!deleting && text === current) {
      const hold = setTimeout(() => setDeleting(true), 1400);
      return () => clearTimeout(hold);
    }

    // brief pause on empty before typing the next role
    if (deleting && text === '') {
      setDeleting(false);
      setIndex((i) => (i + 1) % roles.length);
      return;
    }

    const speed = deleting ? 45 : 85;
    const tick = setTimeout(() => {
      setText((prev) =>
        deleting ? current.slice(0, prev.length - 1) : current.slice(0, prev.length + 1)
      );
    }, speed);

    return () => clearTimeout(tick);
  }, [text, deleting, index, roles]);

  return (
    <span className={className} aria-label={roles.join(', ')}>
      <span aria-hidden="true">{text}</span>
      <span className="typing-caret" aria-hidden="true">|</span>
    </span>
  );
}
