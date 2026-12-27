"use client";

import DashboardPage from "./dashboard/dashboard";


export default function Home() {
  return (
    <section className="flex flex-col flex-1  bg-zinc-50 font-sans   text-black">
      <main className="flex flex-1 w-full py-5 px-20 ">
        <DashboardPage />
      </main>
    </section>
  );
}
