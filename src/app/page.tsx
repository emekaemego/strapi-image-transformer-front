"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { fetchAPI } from "@/app/lib/api";
import strapiLoader from "@/app/lib/strapiImageLoader";

interface GalleryImage {
  url: string;
  alternativeText?: string;
}

interface GalleryItem {
  id: number;
  documentId: string;
  title: string;
  image: GalleryImage;
}

interface ApiResponse {
  data: GalleryItem[];
}

const LoadingSpinner = () => (
  <svg
    className="animate-spin h-8 w-8 text-gray-500"
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    aria-label="Loading"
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

const EmptyIcon = () => (
  <svg
    className="h-16 w-16 text-gray-400 mb-4"
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
    />
  </svg>
);

export default function GalleryPage() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadGalleryData = async () => {
      try {
        setLoading(true);
        const response: ApiResponse = await fetchAPI("/galleries");
        setItems(response.data || []);
      } catch (err) {
        console.error("Failed to load gallery:", err);
      } finally {
        setLoading(false);
      }
    };

    loadGalleryData();
  }, []);

  if (loading) {
    return (
      <main className="p-8">
        <h1 className="text-3xl font-bold mb-8">Gallery</h1>
        <div className="flex justify-center items-center h-64">
          <LoadingSpinner />
        </div>
      </main>
    );
  }

  if (items.length === 0) {
    return (
      <main className="p-8">
        <h1 className="text-3xl font-bold mb-8">Gallery</h1>
        <div className="flex flex-col items-center justify-center h-64 text-center">
          <EmptyIcon />
          <h2 className="text-xl font-semibold text-gray-700 mb-2">
            No gallery items found
          </h2>
          <p className="text-gray-500">Check back later for new content.</p>
        </div>
      </main>
    );
  }

  return (
    <main className="p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Gallery</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {items.map((item) => (
            <Link
              href={`/gallery/${item.documentId}`}
              key={item.id}
              className="group block bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden"
            >
              <div className="aspect-square relative overflow-hidden">
                <Image
                  src={item.image.url}
                  alt={item.image.alternativeText || item.title}
                  loader={({ src }) =>
                    strapiLoader({
                      src,
                      profile: "thumbnail",
                    })
                  }
                  width={300}
                  height={240}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                  priority={false}
                />
              </div>
              <div className="p-4">
                <h3 className="font-medium text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-2">
                  {item.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
