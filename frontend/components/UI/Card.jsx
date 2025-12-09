import { motion } from 'framer-motion';
import { forwardRef } from 'react';

const Card = forwardRef(({
  children,
  className = '',
  hoverable = false,
  glass = false,
  padding = 'md',
  shadow = 'lg',
  border = true,
  gradient = false,
  onClick,
  ...props
}, ref) => {
  const paddingClasses = {
    none: 'p-0',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
    xl: 'p-10',
  };

  const shadowClasses = {
    none: '',
    sm: 'shadow-sm',
    md: 'shadow-md',
    lg: 'shadow-lg',
    xl: 'shadow-xl',
    '2xl': 'shadow-2xl',
  };

  const glassClass = glass ? 'backdrop-blur-xs bg-glass' : 'bg-white dark:bg-gray-800';
  const borderClass = border ? 'border border-white/20 dark:border-gray-700' : '';
  const gradientClass = gradient ? 'bg-gradient-to-br from-primary-50 to-secondary-50 dark:from-gray-800 dark:to-gray-900' : '';
  const hoverClass = hoverable ? 'transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl cursor-pointer' : '';

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={hoverable ? { y: -5 } : {}}
      className={`
        rounded-2xl
        ${glassClass}
        ${gradientClass}
        ${borderClass}
        ${shadowClasses[shadow]}
        ${paddingClasses[padding]}
        ${hoverClass}
        ${className}
      `}
      onClick={onClick}
      {...props}
    >
      {children}
    </motion.div>
  );
});

Card.displayName = 'Card';

export default Card;

export const CardHeader = ({ children, className = '' }) => (
  <div className={`mb-6 ${className}`}>
    {children}
  </div>
);

export const CardTitle = ({ children, className = '' }) => (
  <h3 className={`text-2xl font-bold mb-2 ${className}`}>
    {children}
  </h3>
);

export const CardDescription = ({ children, className = '' }) => (
  <p className={`text-gray-600 dark:text-gray-300 ${className}`}>
    {children}
  </p>
);

export const CardContent = ({ children, className = '' }) => (
  <div className={className}>
    {children}
  </div>
);

export const CardFooter = ({ children, className = '' }) => (
  <div className={`mt-6 pt-6 border-t border-gray-200 dark:border-gray-700 ${className}`}>
    {children}
  </div>
);