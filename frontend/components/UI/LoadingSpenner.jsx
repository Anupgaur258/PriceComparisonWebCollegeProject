export default function LoadingSpinner({ size = 'md', color = 'primary' }) {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16'
  };

  const colorClasses = {
    primary: 'border-primary-500',
    white: 'border-white',
    gray: 'border-gray-400'
  };

  return (
    <div className={`inline-block ${sizeClasses[size]}`}>
      <div className={`w-full h-full border-2 ${colorClasses[color]} border-t-transparent rounded-full animate-spin`} />
    </div>
  );
}