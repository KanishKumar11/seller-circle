"use client";
import React from "react";
import { motion } from "framer-motion";

const formatDate = (d) => {
  const t = new Date(d);
  return isNaN(t)
    ? ""
    : t.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        timeZone: "UTC",
      });
};

// Plain <a> (not next/link): /blog is served by Superblog through a rewrite.
const PostCard = ({ post }) => (
  <article className="group flex h-full flex-col bg-white border border-gray-200 transition hover:shadow-xl">
    <a href={post.href} className="flex flex-1 flex-col">
      {post.image && (
        <div className="aspect-[16/10] overflow-hidden bg-gray-100">
          <img
            src={post.image}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-3 text-xs text-gray-500">
          {post.category && (
            <span className="bg-gray-100 px-2.5 py-1 text-gray-700">
              {post.category}
            </span>
          )}
          {post.date && <time>{formatDate(post.date)}</time>}
        </div>
        <h3 className="mt-3 font-bold uppercase text-gray-900 text-base leading-snug">
          {post.title}
        </h3>
        {post.description && (
          <p className="mt-2 line-clamp-3 text-sm/relaxed text-gray-700">
            {post.description}
          </p>
        )}
      </div>
    </a>
    <div className="flex justify-end">
      <a
        href={post.href}
        className="block bg-background px-5 py-3 text-center text-xs font-bold uppercase text-white transition hover:bg-[#0762c8]"
      >
        Read Blog
      </a>
    </div>
  </article>
);

const LatestBlogs = ({ posts = [] }) => {
  if (!posts.length) return null;
  return (
    <section className="mx-auto max-w-7xl lg:px-20 px-8 my-20">
      <motion.h2
        initial={{ y: 100, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        className="nunito font-extrabold text-4xl lg:text-6xl text-center my-14"
      >
        Check Our <span className="text-[#039BE4]">Blogs</span>
      </motion.h2>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <PostCard key={post.href} post={post} />
        ))}
      </div>
      <div className="mt-10 flex justify-center">
        <a
          href="/blog"
          className="bg-background px-10 py-3 text-sm font-bold uppercase text-white transition hover:bg-[#0762c8]"
        >
          View all posts
        </a>
      </div>
    </section>
  );
};

export default LatestBlogs;
