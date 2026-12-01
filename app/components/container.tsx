type ContainerProps = {
  children: React.ReactNode;
  className?: string;
};

/** Centers content and sets the site's max width + side padding. */
export default function Container({
  children,
  className = "",
}: ContainerProps) {
  return (
    <div className={`mx-auto max-w-site px-5 md:px-8 ${className}`}>
      {children}
    </div>
  );
}
