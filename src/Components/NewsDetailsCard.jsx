import React from "react";
import { Link } from "react-router";

const NewsDetailsCard = ({ news = {} }) => {

  const {
    title,
    image_url,
    details,
    category_id,
    author
  } = news;

  return (
    <div className="card bg-base-100 shadow-xl">

      {/* Image */}
      <figure className="px-6 pt-6">
        <img
          src={image_url}
          alt={title}
          className="rounded-xl w-full"
        />
      </figure>

      {/* Content */}
      <div className="card-body">

        <h2 className="card-title text-2xl font-bold">
          {title}
        </h2>

        <p className="text-sm text-gray-500">
          {author?.name} • {author?.published_date && new Date(author.published_date).toDateString()}
        </p>

        <p className="text-gray-700 mt-4">
          {details}
        </p>

        <div className="card-actions mt-6">
          <Link
            to={`/category/${category_id}`}
            className="btn btn-secondary"
          >
            ← All news in this category
          </Link>
        </div>

      </div>
    </div>
  );
};

export default NewsDetailsCard;