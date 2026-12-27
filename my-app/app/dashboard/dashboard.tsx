"use client";
import useUserDetails, { UserDetailProps } from "../utils/userDetails";
import UserCard from "../components/userCard/userCard";
import {  useState } from "react";
import SearchBar from "../components/searchBar/searchBar";
import Link from "next/link";
import Loader from "../components/loader/loader";
import ErrorBoundary from "../components/errorBoundary/errorBoundary";

const DashboardPage = () => {
  const [searchText, setSearchText] = useState("");

  const API_URL = searchText
    ? `${process.env.NEXT_PUBLIC_API_URL}/users?q=${searchText}`
    : `${process.env.NEXT_PUBLIC_API_URL}/users`;
  const { users, loading, error } = useUserDetails(API_URL);

  const filteredUsers =
    Array.isArray(users) &&
    users.filter((user: UserDetailProps) =>
      `${user.firstName} ${user.lastName}`
        .toLowerCase()
        .includes(searchText.toLowerCase()),
    );

  if (loading) return <Loader />;
  if (error) return <ErrorBoundary error={error} />;

  return (
    <div>
      <SearchBar setSearchText={setSearchText} />
      <section className="flex flex-wrap justify-between">
        {Array.isArray(filteredUsers) &&
          filteredUsers?.map((item: UserDetailProps) => {
            return (
              <Link key={item._id} href={`/users/${item?._id}`}>
                <UserCard user={item} />
              </Link>
            );
          })}
      </section>
    </div>
  );
};

export default DashboardPage;
