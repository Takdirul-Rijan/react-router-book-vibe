import React from "react";
import { useLoaderData, useParams } from "react-router";
import { addToStoreDB } from "../../utility/addToDB";

import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// const MySwal = withReactContent(Swal);

const BookDetails = () => {
  const { id } = useParams();
  //   console.log(id);

  const bookId = parseInt(id);

  const data = useLoaderData();
  //   console.log(data);

  const singleBook = data.find((book) => book.bookId === bookId);
  //   console.log(singleBook);

  const { bookName, image } = singleBook || {};

  const handleMarkAsRead = (id) => {
    // store with id
    // where to store
    // array or collection
    // if book already exist then show a alert
    // if book not exist then push in the collection or array

    // sweet alert

    // MySwal.fire({
    //   title: <p>Hello World</p>,
    //   didOpen: () => {
    //     // `MySwal` is a subclass of `Swal` with all the same instance & static methods
    //     MySwal.showLoading();
    //   },
    // }).then(() => {
    //   return MySwal.fire(<p>Shorthand works too</p>);
    // });

    toast("Wow so easy!");
    addToStoreDB(id);
  };

  return (
    <div className="w-2/3 mx-auto">
      <img className="w-48" src={image} alt="" />
      <h5>{bookName}</h5>
      <ToastContainer></ToastContainer>
      <button
        onClick={() => handleMarkAsRead(id)}
        className="btn btn-accent m-2"
      >
        Mark as Read
      </button>
      <button className="btn btn-info m-2">Add to WishList</button>
    </div>
  );
};

export default BookDetails;
