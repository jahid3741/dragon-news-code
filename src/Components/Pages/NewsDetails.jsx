import React from "react";
import { useLoaderData, useParams } from "react-router";
import RightAside from "../HomeLayout/RightAside";
import NewsDetailsCard from "../NewsDetailsCard";
import Header from "../../Components/Header";

const NewsDetails = () => {

  const data = useLoaderData();
  const { id } = useParams();

  // find the selected news
  const news = data.find((singleNews) => singleNews.id === id);

  // prevent crash if news not found
  if (!news) {
    return <p className="text-center mt-10">Loading...</p>;
  }

  return (
    <div>

      <header className="py-3">
        <Header />
      </header>

      <main className="w-11/12 mx-auto grid grid-cols-12 gap-6 py-10">

        {/* Left side */}
        <section className="col-span-9">

          <h1 className="text-3xl font-bold mb-6">
            News Details
          </h1>

          <NewsDetailsCard news={news} />

        </section>

        {/* Right side */}
        <aside className="col-span-3">
          <RightAside />
        </aside>

      </main>

    </div>
  );
};

export default NewsDetails;