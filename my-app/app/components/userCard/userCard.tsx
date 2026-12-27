/* eslint-disable @next/next/no-img-element */
import { UserDetailProps } from "@/app/utils/useUserDetails";
import React from "react";

interface UserCardProps {
  user: UserDetailProps;
}

const UserCard = ({ user }: UserCardProps) => {
  const fullName = `${user?.firstName} ${user?.lastName}`;

  return (
    <div className="w-64 m-2 overflow-hidden rounded-xl bg-white shadow-md transition-all duration-300 hover:shadow-lg border border-gray-100 hover:scale-105">
      <div className="relative h-40 w-full overflow-hidden bg-gray-100 flex items-center justify-center">
        <img
          src={user?.image}
          alt={fullName}
          className="h-full w-full object-contain p-3 transition-transform duration-300 hover:scale-105"
        />
        <span className="absolute top-2 right-2 rounded-full bg-indigo-100 px-2.5 py-0.5 text-xs font-medium text-indigo-700 capitalize">
          {user?.role}
        </span>
      </div>

      <div className="p-4 space-y-1">
        <h3 className="truncate text-base font-semibold text-gray-800">
          {fullName}
        </h3>
        <p className="truncate text-xs font-medium text-indigo-600">
          {user?.company?.title} • {user?.company?.department}
        </p>
        <p className="truncate text-xs text-gray-500">{user?.email}</p>
        <p className="truncate text-xs text-gray-400">
          {user?.address?.city}, {user?.address?.stateCode}
        </p>
      </div>
    </div>
  );
};

export default UserCard;
