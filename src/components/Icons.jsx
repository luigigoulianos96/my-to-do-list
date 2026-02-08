const Icon = ({ name, title }) => {
  switch (name) {
    case "like":
      return (
        <svg viewBox="0 0 24 24" aria-hidden={!title} className="ig-like-icon">
          {title ? <title>{title}</title> : null}
          <path d="M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z"></path>
        </svg>
      );
    case "comment":
      return (
        <svg viewBox="0 0 24 24" aria-hidden={!title}>
          {title ? <title>{title}</title> : null}
          <path d="M21 12c0 4.4-3.9 8-9 8-1.5 0-3-.3-4.2-.9L3 20l1.1-3.2C3.4 15.5 3 13.8 3 12c0-4.4 3.9-8 9-8s9 3.6 9 8z"></path>
        </svg>
      );
    case "share":
      return (
        <svg viewBox="0 0 24 24" aria-hidden={!title}>
          {title ? <title>{title}</title> : null}
          <path d="M21 3L3.5 10.5l6.7 2.1L12.3 20l2.4-6.6L21 3z"></path>
        </svg>
      );
    case "save":
      return (
        <svg viewBox="0 0 24 24" aria-hidden={!title}>
          {title ? <title>{title}</title> : null}
          <path d="M6 3h12a1 1 0 011 1v17l-7-4-7 4V4a1 1 0 011-1z"></path>
        </svg>
      );
    default:
      return null;
  }
};

export default Icon;
