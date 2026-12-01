/**
 * Contaier - Component
 * Handles horizontal spacing allowing full width images
 * Sets max-width
 */

type ContainerProps = {
  children: React.ReactNode;
  className?: string;
};

export default function Container({
  children,
  className = "",
}: ContainerProps) {
  return (
    /** Centers content and sets the site's max width + side padding. */
    <div className={`mx-auto max-w-site px-5 md:px-8 ${className}`}>
      {children}
    </div>
  );
}
