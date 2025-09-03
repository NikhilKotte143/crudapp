import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createCustomer } from "../api";

function CustomerForm() {
  const [form, setForm] = useState({
    first_name: "",
    last_name: "",
    email: ""
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await createCustomer(form);
    navigate("/"); // go back to customer list
  };

  return (
    <div>
      <h2>Add Customer</h2>
      <form onSubmit={handleSubmit}>
        <input
          name="first_name"
          placeholder="First Name"
          value={form.first_name}
          onChange={handleChange}
          required
        />
        <br />
        <input
          name="last_name"
          placeholder="Last Name"
          value={form.last_name}
          onChange={handleChange}
          required
        />
        <br />
        <input
          name="email"
          placeholder="Email"
          type="email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <br />
        <button type="submit">Save</button>
      </form>
    </div>
  );
}
