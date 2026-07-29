/**
 * Wordmark. The tubelight nav is center-anchored with no slot for a brand,
 * so the logo lives on its own in the top-left corner.
 */
export function Logo() {
  return (
    <a
      href="#top"
      aria-label="Back to top"
      // Offset past the hero frame's 2rem corner radius so it sits inside the
      // frame padding rather than straddling the curved edge.
      className="fixed top-8 left-[calc(5%_+_1.75rem)] z-150 font-mono text-xl font-bold tracking-tight text-foreground transition-opacity hover:opacity-80"
    >
      &lt;Arshman<span className="text-gradient">.</span>&gt;
    </a>
  )
}
