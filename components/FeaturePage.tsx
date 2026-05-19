"use client";

interface FeaturePageProps {
  title: string;
  description: string;
  image: string;
}

export default function FeaturePage({
  title,
  description,
  image,
}: FeaturePageProps) {
  return (
    <div className="min-h-screen bg-black text-white pt-32 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        
        <div>
          <h1 className="text-5xl font-bold mb-6">
            {title}
          </h1>

          <p className="text-gray-300 text-lg leading-relaxed">
            {description}
          </p>

          <button className="mt-8 bg-white text-black px-6 py-3 rounded-2xl font-semibold hover:scale-105 transition">
            Khám phá ngay
          </button>
        </div>

        <img
          src={image}
          alt={title}
          className="rounded-3xl shadow-2xl"
        />
      </div>
    </div>
  );
}