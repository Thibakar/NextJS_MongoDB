"use client";
import React, { useState } from "react";

interface PostFormData {
  name: string;
  username: string;
  email: string;
  post: string;
  comment: string;
}

const CreatePostForm = () => {
  const [formData, setFormData] = useState<PostFormData>({
    name: "",
    username: "",
    email: "",
    post: "",
    comment: "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);
    fetch(process.env.NEXT_PUBLIC_API_URL + "/post/", {
      method: "POST",
      body: JSON.stringify(formData),
    })
      .then((res) => res.json())
      .then((res) => {
        setStatus(res);
        setFormData({
          name: "",
          username: "",
          email: "",
          post: "",
          comment: "",
        });
        setTimeout(() => {
          setStatus(null);
        }, 2000);
        setLoading(false);
      });
  };

  return (
    <section className="flex flex-col flex-1  bg-zinc-50 font-sans   text-black">
      <main className="flex flex-1 w-full pl-10 pr-10 pt-5 justify-center ">
        <form
          onSubmit={handleSubmit}
          className="mx-auto max-w-lg space-y-4 rounded-2xl border border-slate-200 bg-white my-6 p-6 shadow-sm"
        >
          <h2 className="text-lg font-bold text-slate-900">Create a Post</h2>
          {/* Status Message */}
          {status && (
            <p
              className={`rounded-xl px-3.5 py-2 text-xs font-medium ${
                status.type === "success"
                  ? "bg-emerald-50 text-emerald-700"
                  : "bg-rose-50 text-rose-700"
              }`}
            >
              {status.message}
            </p>
          )}
          {/* Name & Username */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">
                Name
              </label>
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="Leanne Graham"
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-800 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">
                Username
              </label>
              <input
                type="text"
                name="username"
                required
                value={formData.username}
                onChange={handleChange}
                placeholder="bret_dev"
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-800 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700">
              Email
            </label>
            <input
              type="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="leanne@example.com"
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-800 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>

          {/* Post Content */}
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700">
              Post
            </label>
            <textarea
              name="post"
              rows={3}
              required
              value={formData.post}
              onChange={handleChange}
              placeholder="Write your post content..."
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-800 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>

          {/* Initial Comment */}
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700">
              Comment
            </label>
            <input
              type="text"
              name="comment"
              value={formData.comment}
              onChange={handleChange}
              placeholder="Add an initial comment (optional)..."
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-800 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:opacity-50"
          >
            {loading ? "Sending..." : "Submit Post"}
          </button>
        </form>
      </main>
    </section>
  );
};

export default CreatePostForm;
