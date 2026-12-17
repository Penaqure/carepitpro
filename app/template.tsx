/** Re-mounts on every navigation, so the blue bar wipes the new page in. */
export default function Template({ children }: { children: React.ReactNode }) {
  return <><span className="wipe" aria-hidden="true" /><main id="main" className="page">{children}</main></>;
}
