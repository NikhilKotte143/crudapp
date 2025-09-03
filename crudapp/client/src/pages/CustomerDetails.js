import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getCustomer, getAddresses, createAddress } from "../api";

function CustomerDetails() {
  const { id } = useParams();
  const [customer, setCustomer] = useState(null);
  const [addresses, setAddresses] = useState([]);
  const [newAddress, setNewAddress] = useState({
    customer_id: id,
    street: "",
    city: "",
    state: "",
    zip: ""
  });

  // fetch customer + their addresses
  useEffect(() => {
    getCustomer(id).then((res) => setCustomer(res.data));
    getAddresses().then((res) =>
      setAddresses(res.data.filter((a) => a.customer_id === Number(id)))
    );
  }, [id]);

  const handleAddressChange = (e) => {
    setNewAddress({ ...newAddress, [e.target.name]: e.target.value });
  };

  const handleAddAddress = async (e) => {
    e.preventDefault();
    await createAddress(newAddress);
    const res = await getAddresses();
    setAddresses(res.data.filter((a) => a.customer_id === Number(id)));
    setNewAddress({
      customer_id: id,
      street: "",
      city: "",
      state: "",
      zip: ""
    });
  };

  if (!customer) return <div>Loading...</div>;

  return (
    <div>
      <h2>
        {customer.first_name} {customer.last_name}
      </h2>
      <p>Email: {customer.email}</p>

      <h3>Addresses</h3>
      <ul>
        {addresses.map((a) => (
          <li key={a.id}>
            {a.street}, {a.city}, {a.state}, {a.zip}
          </li>
        ))}
      </ul>

      <h4>Add New Address</h4>
      <form onSubmit={handleAddAddress}>
        <input
          name="street"
          placeholder="Street"
          value={newAddress.street}
          onChange={handleAddressChange}
          required
        />
        <br />
        <input
          name="city"
          placeholder="City"
          value={newAddress.city}
          onChange={handleAddressChange}
          required
        />
        <br />
        <input
          name="state"
          placeholder="State"
          value={newAddress.state}
          onChange={handleAddressChange}
          required
        />
        <br />
        <input
          name="zip"
          placeholder="ZIP"
          value={newAddress.zip}
          onChange={handleAddressChange}
          required
        />
        <br />
        <button type="submit">Add Address</button>
      </form>
    </div>
  );
}

export default CustomerDetails;