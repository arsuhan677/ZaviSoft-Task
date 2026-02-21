"use client";

import Image from "next/image";

interface ReviewCardProps {
  title: string;
  description: string;
  rating?: number;
  avatar: string;
  image: string;
  borderColor?: string;
}

const ReviewCard: React.FC<ReviewCardProps> = ({
  title,
  description,
  rating = 0,
  avatar,
  image,
  borderColor = "border-transparent",
}) => {
  return (
    <div className="bg-white rounded-[20px] overflow-hidden shadow-sm hover:shadow-lg hover:scale-[1.02] transition-transform duration-300">
      <div className="p-6">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="font-semibold text-lg">{title}</h3>
            <p className="text-sm text-gray-500 mt-1">{description}</p>

            <div className="flex items-center mt-3">
              {[1, 2, 3, 4, 5].map((star) => (
                <span
                  key={star}
                  className={`text-sm ${
                    star <= rating ? "text-orange-400" : "text-gray-300"
                  }`}
                >
                  ★
                </span>
              ))}
              <span className="text-sm text-gray-600 ml-2">{rating}.0</span>
            </div>
          </div>

          <div
            className={`w-10 h-10 rounded-full overflow-hidden border-2 ${borderColor}`}
          >
            <Image
              src={avatar}
              alt={`Avatar of reviewer`}
              width={40}
              height={40}
            />
          </div>
        </div>
      </div>

      <div className="relative h-[260px] w-full">
        <Image src={image} alt={`Review image`} fill className="object-cover" />
      </div>
    </div>
  );
};

interface ReviewsSectionProps {
  reviews?: ReviewCardProps[];
}

export default function ReviewsSection({
  reviews = [
    {
      title: "Good Quality",
      description: "I highly recommend shopping from kicks",
      rating: 5,
      avatar: "/images/avatar1.png",
      image: "/images/review1.png",
      borderColor: "border-teal-500",
    },
    {
      title: "Good Quality",
      description: "I highly recommend shopping from kicks",
      rating: 5,
      avatar: "/images/avatar2.png",
      image: "/images/review2.png",
    },
    {
      title: "Good Quality",
      description: "I highly recommend shopping from kicks",
      rating: 5,
      avatar: "/images/avatar2.jpg",
      image: "/images/review.png",
    },
  ],
}: ReviewsSectionProps) {
  return (
    <section className="py-16">
      <div className="max-w-[1320px] mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-center justify-between mb-10 gap-4 md:gap-0">
          <h2 className="text-[74px] font-bold tracking-wide">REVIEWS</h2>
          <button className="bg-blue-600 text-white text-sm px-6 py-2 rounded-md hover:bg-blue-700 transition-colors">
            SEE ALL
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((review, idx) => (
            <ReviewCard key={idx} {...review} />
          ))}
        </div>
      </div>
    </section>
  );
}
