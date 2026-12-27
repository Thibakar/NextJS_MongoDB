/* eslint-disable @next/next/no-img-element */
"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import useUserDetails from "@/app/utils/useUserDetails";
import Loader from "@/app/components/loader/loader";
import { ErrorBoundary } from "next/dist/client/components/error-boundary";
import Image from "next/image";

export default function UserDetailsPage() {
  const params = useParams();
  const id = Array.isArray(params?.id) ? params.id[0] : params?.id;

  const baseUrl = process.env.NEXT_PUBLIC_API_URL;
  const API_URL = id ? `${baseUrl}/users/${id}` : "";

  const { users: item, loading, error } = useUserDetails(API_URL);

  if (loading) {
    return <Loader />;
  }

  // 3. Handle fetch errors cleanly
  if (error) {
    return <ErrorBoundary error={error} />;
  }

  // 4. Guard against null/array BEFORE reading `item.firstName`
  if (!item || Array.isArray(item)) {
    return <p className="p-6 text-center text-gray-500">User not found.</p>;
  }

  const fullName =
    `${item.firstName ?? ""} ${item.lastName ?? ""}`.trim() || "Unknown User";

  return (
    <div className="flex justify-center bg-gray-100 p-4 sm:p-8">
      <div className="w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-lg border border-gray-200">
        {/* Top Banner */}
        <div className="relative h-36 w-full bg-gradient-to-r from-blue-600 to-indigo-600">
          {item.role && (
            <span className="absolute top-3 right-3 rounded-full bg-black/40 px-3 py-1 text-xs font-medium capitalize text-white backdrop-blur-sm">
              {item.role}
            </span>
          )}
        </div>

        {/* Card Body */}
        <div className="p-6 sm:p-8">
          <div className=" flex flex-col sm:flex-row sm:items-end gap-4">
            <img
              src={item.image || "/placeholder-avatar.png"}
              alt={fullName}
              className="h-24 w-24 rounded-full border-4 border-white bg-gray-100 object-contain p-1 shadow-md"
            />

            <div className="pt-1">
              <span className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                User ID: #{item.id ?? "N/A"} • @{item.username ?? "unknown"}
              </span>
              <h2 className="text-2xl font-bold text-gray-800 leading-snug">
                {fullName}
              </h2>
              {item.maidenName && (
                <p className="text-xs text-gray-500">
                  Maiden Name: {item.maidenName}
                </p>
              )}
            </div>
          </div>

          {/* Contact & Personal Info Grid */}
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div className="rounded-lg bg-gray-50 p-3.5 border border-gray-100">
              <p className="text-xs font-medium text-gray-400">Email</p>
              <p className="mt-0.5 font-medium text-gray-800 break-all">
                {item.email ?? "N/A"}
              </p>
            </div>

            <div className="rounded-lg bg-gray-50 p-3.5 border border-gray-100">
              <p className="text-xs font-medium text-gray-400">Phone</p>
              <p className="mt-0.5 font-medium text-gray-800">
                {item.phone ?? "N/A"}
              </p>
            </div>

            <div className="rounded-lg bg-gray-50 p-3.5 border border-gray-100">
              <p className="text-xs font-medium text-gray-400">
                Birth Date & Age
              </p>
              <p className="mt-0.5 font-medium text-gray-800 capitalize">
                {item.birthDate ?? "N/A"} ({item.age ?? "-"} yrs •{" "}
                {item.gender ?? "-"})
              </p>
            </div>

            <div className="rounded-lg bg-gray-50 p-3.5 border border-gray-100">
              <p className="text-xs font-medium text-gray-400">Physical</p>
              <p className="mt-0.5 font-medium text-gray-800">
                {item.bloodGroup ?? "N/A"} • {item.height ?? "-"} cm •{" "}
                {item.weight ?? "-"} kg
              </p>
              {item.hair && (
                <p className="text-xs text-gray-500">
                  {item.eyeColor ?? "-"} eyes • {item.hair.color ?? "-"} (
                  {item.hair.type ?? "-"}) hair
                </p>
              )}
            </div>
          </div>

          {/* Address Section */}
          {item.address && (
            <div className="mt-4 rounded-lg bg-gray-50 p-3.5 text-sm border border-gray-100">
              <p className="text-xs font-medium text-gray-400">Address</p>
              <p className="mt-0.5 font-medium text-gray-800">
                {[
                  item.address.address,
                  item.address.city,
                  item.address.stateCode,
                  item.address.postalCode,
                ]
                  .filter(Boolean)
                  .join(", ")}
              </p>
              <p className="text-xs text-gray-500">
                {item.address.country ?? ""}
              </p>
            </div>
          )}

          {/* MongoDB Metadata */}
          <div className="mt-4 rounded-lg bg-gray-50 p-3.5 text-xs text-gray-500 border border-gray-100">
            <span className="font-semibold text-gray-700">Database ID: </span>
            <code className="break-all font-mono text-gray-600">
              {item._id ?? "N/A"}
            </code>
          </div>

          {/* Back Button */}
          <div className="mt-6">
            <Link
              href="/"
              className="block w-full rounded-lg bg-blue-600 px-4 py-3 text-center text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              ← Back to List
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
