import React, { use } from "react";
import { FaStarHalfAlt } from "react-icons/fa";
import { Link } from "react-router";

const Book = ({ singleBook }) => {
  //   console.log(singleBook);

  //   const data = use(bookPromise);
  //   console.log(data);

  const {
    bookId,
    bookName,
    image,
    rating,
    category,
    tags,
    yearOfPublishing,
    publisher,
  } = singleBook;

  return (
    <Link to={`/bookDetails/${bookId}`}>
      <div className="card bg-base-100 w-96 shadow-sm border p-6">
        <figure className="p-3 bg-gray-200 w-2/3 mx-auto">
          <img className="h-[166px]" src={image} alt="Shoes" />
        </figure>

        <div className="flex justify-around ">
          {tags.map((tag) => (
            <button className="bg-gray-100 mt-3 rounded-xl p-1">{tag}</button>
          ))}
        </div>

        <div className="card-body">
          <h2 className="card-title">
            {bookName}
            <div className="badge badge-secondary">{yearOfPublishing}</div>
          </h2>
          <p>{publisher}</p>

          <div className="border-t-2 border-dashed my-2"></div>
          <div className="card-actions flex justify-around">
            <div className="badge badge-outline">{category}</div>
            <div className="badge badge-outline">
              {rating}
              <FaStarHalfAlt />
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default Book;
