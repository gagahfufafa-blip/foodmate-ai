export default function BrandLogo({ size = 'md', className = '', hideTextOnMobile = false }) {
  const imageSize = {
    sm: 'h-10 w-10 sm:h-12 sm:w-12',
    md: 'h-11 w-11 sm:h-14 sm:w-14 lg:h-16 lg:w-16',
    lg: 'h-14 w-14 sm:h-16 sm:w-16 lg:h-20 lg:w-20',
  }[size];

  const textSize = {
    sm: 'text-lg sm:text-xl',
    md: 'text-xl sm:text-2xl lg:text-3xl',
    lg: 'text-2xl sm:text-3xl lg:text-4xl',
  }[size];

  return (
    <span className={`inline-flex min-w-0 items-center gap-2 sm:gap-3 ${className}`}>
      <img src="/foodmate-logo.png" alt="Logo FoodMate AI" className={`${imageSize} shrink-0 object-contain`} />
      <span className={`truncate font-display ${textSize} font-bold text-food-green ${hideTextOnMobile ? 'hidden xs:inline sm:inline' : ''}`}>
        FoodMate AI
      </span>
    </span>
  );
}
