/**
 * The Ranthambore Routes wordmark, drawn in the current text colour.
 * The PNG is used only as a mask, so the same file works dark on white and light on photos.
 */
export function Logo({ className = "h-9" }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={`block aspect-[545/112] bg-current [mask:url(/images/brand/logo-light.png)_center/contain_no-repeat] ${className}`}
    />
  );
}
