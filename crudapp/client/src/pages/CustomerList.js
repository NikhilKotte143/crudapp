import { useEffect, useState } from "react";
import { getCustomers, deleteCustomer } from "../api";
import { Link } from "react-router-dom";

function CustomerList() {
  const [customers, setCustomers] = useState([]);

  useEffect(() => {
    getCustomers().then(res => setCustomers(res.data));
  }, []);

  const handleDelete = async (id) => {
    await deleteCustomer(id);
    setCustomers(customers.filter(c => c.id !== id));
  };

  return (
    <div>
      <h2>Customer List</h2>
      <ul>
        {customers.map(c => (
          <li key={c.id}>
            {c.first_name} {c.last_name} ({c.email})
            <Link to={`/customers/${c.id}`}> View </Link>
            <button onClick={() => handleDelete(c.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default CustomerList;