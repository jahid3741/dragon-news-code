import React from "react";
import { FaStar, FaEye, FaShareAlt, FaBookmark } from "react-icons/fa";
import { Link } from "react-router";

const NewsCard = ({ news = {} }) => {

  const {
    id,
    title,
    author = {},
    image_url,
    details = "",
    rating = {},
    total_view
  } = news;

  const formattedDate = author?.published_date
    ? new Date(author.published_date).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "";

  return (
    <div className="card bg-base-100 shadow-md border">

      {/* header */}
      <div className="flex justify-between items-center bg-base-200 p-4 rounded-t-xl">
        <div className="flex items-center gap-3">
          <img
            src={author?.img}
            className="w-10 h-10 rounded-full"
            alt="author"
          />

          <div>
            <h2 className="font-semibold">{author?.name}</h2>
            <p className="text-sm text-gray-500">{formattedDate}</p>
          </div>
        </div>

        <div className="flex gap-4 text-gray-500 text-lg">
          <FaBookmark className="cursor-pointer" />
          <FaShareAlt className="cursor-pointer" />
        </div>
      </div>

      {/* body */}
      <div className="card-body">

        <h2 className="card-title text-lg font-bold">
          {title}
        </h2>

        <img
          src={image_url}
          className="rounded-lg"
          alt={title}
        />

        <p className="text-gray-600">
          {details.length > 200 ? (
            <>
              {details.slice(0, 200)}...
              <Link
                to={`/news-details/${id}`}
                className="text-orange-500 font-semibold ml-1"
              >
                Read More
              </Link>
            </>
          ) : (
            details
          )}
        </p>

        <div className="divider my-1"></div>

        {/* footer */}
        <div className="flex justify-between items-center">

          {/* rating */}
          <div className="flex items-center gap-2">
            <div className="flex text-orange-400">
              {[...Array(Math.round(rating?.number || 0))].map((_, i) => (
                <FaStar key={i} />
              ))}
            </div>

            <span className="text-gray-600">
              {rating?.number}
            </span>
          </div>

          {/* views */}
          <div className="flex items-center gap-2 text-gray-500">
            <FaEye />
            {total_view}
          </div>

        </div>

      </div>
    </div>
  );
};

export default NewsCard;