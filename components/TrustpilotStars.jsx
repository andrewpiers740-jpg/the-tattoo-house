export default function TrustpilotStars({ rating = 5, size = "md", className = "" }) {
  const boxSizes = {
    sm: "w-4 h-4 p-0.5",
    md: "w-5 h-5 p-0.5",
    lg: "w-6 h-6 p-1"
  };

  const starSizes = {
    sm: "w-3 h-3",
    md: "w-3.5 h-3.5",
    lg: "w-4 h-4"
  };

  return (
    <div className={`inline-flex items-center gap-1 ${className}`} aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((starIndex) => {
        const isFilled = starIndex <= rating;
        return (
          <div
            key={starIndex}
            className={`${boxSizes[size] || boxSizes.md} rounded-[2px] flex items-center justify-center transition-colors ${
              isFilled ? "bg-[#00B67A]" : "bg-zinc-700"
            }`}
          >
            {/* Crisp white star cutout */}
            <svg
              viewBox="0 0 24 24"
              className={`${starSizes[size] || starSizes.md} fill-white text-white`}
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
            </svg>
          </div>
        );
      })}
    </div>
  );
}

export function TrustpilotLogoMark({ className = "w-5 h-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2L14.7 8.3L21.6 8.9L16.4 13.5L17.9 20.3L12 16.7L6.1 20.3L7.6 13.5L2.4 8.9L9.3 8.3L12 2Z" fill="#00B67A" />
      <path d="M12 16.7L17.9 20.3L16.4 13.5L21.6 8.9L14.7 8.3L12 16.7Z" fill="#008055" />
    </svg>
  );
}
