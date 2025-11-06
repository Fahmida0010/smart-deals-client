import React from 'react';
import useAuth from '../Hooks/useAuth';
import useAxiosSecure from '../Hooks/useAxiosSecure';
import Swal from 'sweetalert2';

const CreateAProduct = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();

  const handleCreateAProduct = (e) => {
    e.preventDefault();

    const title = e.target.title.value;
    const image = e.target.image.value;
    const price_min = e.target.price_min.value;
    const price_max = e.target.price_max.value;

    const newProduct = {
      title,
      image,
      price_min,
      price_max,
      email: user.email,
      seller_name: user.displayName,
    };

    axiosSecure.post('/products', newProduct).then((data) => {
      console.log('after secure call', data.data);
      if (data.data.insertedId) {
        Swal.fire({
          position: 'top-end',
          icon: 'success',
          title: 'Your product has been created.',
          showConfirmButton: false,
          timer: 1500,
        });
        e.target.reset(); // ✅ form clear
      }
    });
  };

  return (
    <div className="lg:w-1/2 mx-auto">
      <form onSubmit={handleCreateAProduct}>
        <fieldset className="fieldset">
          <label className="label">Name</label>
          <input
            type="text"
            name="title"
            className="input"
            readOnly
            defaultValue={user?.displayName}
          />

          <label className="label">Image Url</label>
          <input type="text" className="input" name="image" />

          <label className="label">Min Price</label>
          <input
            type="text"
            name="price_min"
            className="input"
            placeholder="Minimum Price"
          />

          <label className="label">Max Price</label>
          <input
            type="text"
            name="price_max"
            className="input"
            placeholder="Maximum Price"
          />

          <button className="btn btn-neutral mt-4">Add a Product</button>
        </fieldset>
      </form>
    </div>
  );
};

export default CreateAProduct; // ✅ must be the very last line
