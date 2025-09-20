"use client";

import { use, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { fetchAPI } from "@/app/lib/api";
import strapiLoader from "@/app/lib/strapiImageLoader";

interface GalleryItemPageProps {
  params: Promise<{
    id: string;
  }>;
}

const LoadingSpinner = () => (
  <svg
    className="animate-spin h-8 w-8 text-gray-600"
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
  >
    <circle
      className="opacity-25"
      cx="12"
      cy="12"
      r="10"
      stroke="currentColor"
      strokeWidth="4"
    />
    <path
      className="opacity-75"
      fill="currentColor"
      d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
    />
  </svg>
);

const BackIcon = () => (
  <svg
    className="w-5 h-5 mr-2"
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M10 19l-7-7m0 0l7-7m-7 7h18"
    />
  </svg>
);

export default function GalleryItemPage({ params }: GalleryItemPageProps) {
  const { id } = use(params);
  const [item, setItem] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadGalleryItem = async () => {
      const response = await fetchAPI(`/galleries/${id}`);
      setItem(response.data);
      setLoading(false);
    };
    loadGalleryItem();
  }, [id]);

  if (loading) {
    return (
      <main className="min-h-screen flex justify-center items-center">
        <LoadingSpinner />
      </main>
    );
  }

  const image = item.image;

  return (
    <main className="p-8 bg-gray-50 min-h-screen">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center text-blue-600 hover:text-blue-800 transition-colors mb-4"
          >
            <BackIcon />
            Back to Gallery
          </Link>
          <h1 className="text-4xl font-bold text-gray-900">{item.title}</h1>
        </div>

        <div className="space-y-8">
          <div className="bg-white rounded-xl shadow-sm border p-6">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              Hero Banner
            </h2>
            <div className="relative w-full h-96 bg-gray-100 rounded-lg overflow-hidden">
              <Image
                src={image.url}
                alt={`${item.title} - Hero Banner`}
                loader={({ src }) =>
                  strapiLoader({ src, profile: "hero-banner" })
                }
                fill
                className="object-cover"
              />
            </div>
            <p className="text-sm text-gray-500 mt-3">
              Optimized for hero sections
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl shadow-sm border p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                Resized
              </h3>
              <div className="relative w-full aspect-[5/4] bg-gray-100 rounded-lg overflow-hidden">
                <Image
                  src={image.url}
                  alt={`${item.title} - Resized`}
                  loader={({ src }) =>
                    strapiLoader({ src, width: 300, height: 240 })
                  }
                  fill
                  className="object-cover"
                />
              </div>
              <p className="text-sm text-gray-500 mt-3">300×240px</p>
            </div>

            <div className="bg-white rounded-xl shadow-sm border p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                Grayscale
              </h3>
              <div className="relative w-full aspect-[5/4] bg-gray-100 rounded-lg overflow-hidden">
                <Image
                  src={image.url}
                  alt={`${item.title} - Grayscale`}
                  loader={({ src }) =>
                    strapiLoader({
                      src,
                      width: 300,
                      height: 240,
                      filters: { grayscale: true },
                    })
                  }
                  fill
                  className="object-cover"
                />
              </div>
              <p className="text-sm text-gray-500 mt-3">
                300×240px + grayscale filter
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-sm border p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                Blurred + Brightness
              </h3>
              <div className="relative w-full aspect-[5/4] bg-gray-100 rounded-lg overflow-hidden">
                <Image
                  src={image.url}
                  alt={`${item.title} - Blurred`}
                  loader={({ src }) =>
                    strapiLoader({
                      src,
                      width: 300,
                      height: 240,
                      filters: { blur: 4, brightness: 0.5 },
                    })
                  }
                  fill
                  className="object-cover"
                />
              </div>
              <p className="text-sm text-gray-500 mt-3">
                300×240px + blur + brightness filter
              </p>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border p-6">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              Original
            </h2>
            <div className="relative w-full h-[500px] bg-gray-100 rounded-lg overflow-hidden">
              <Image
                src={image.url}
                alt={`${item.title} - Original`}
                loader={({ src }) => strapiLoader({ src })}
                fill
                className="object-contain"
              />
            </div>
            <p className="text-sm text-gray-500 mt-3">
              Full resolution, original aspect ratio
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
