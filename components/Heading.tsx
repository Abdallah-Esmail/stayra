interface HeadingProps {
  heading: string;
  text?: string;
}
const Heading = ({ heading, text }: HeadingProps) => {
  return (
    <div className="mb-8">
      <h1 className="text-heading text-3xl font-semibold text-center mx-auto">
        {heading}
      </h1>
      {text && (
        <p className="text-paragraph text-sm text-center max-w-lg max-auto mx-auto">
          {text}
        </p>
      )}
    </div>
  );
};

export default Heading;
