export default function Container({ className = "", children }) {
  const classes = `mx-auto w-full max-w-6xl px-6 md:px-8 ${className}`.trim();
  return <div className={classes}>{children}</div>;
}
