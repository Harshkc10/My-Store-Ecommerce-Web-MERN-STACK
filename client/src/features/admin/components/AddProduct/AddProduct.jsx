import React, { useRef, useState } from "react";
import axios from "axios";
import "./addproduct.css";

const AddProduct = () => {
  const [formData, setFormData] = useState({
    Name: "",
    LongDescription: "",
    ShortDescription: "",
    Price: "",
    DiscountPrice: "",
    Stock: "",
    Brand: "",
    Category: "",
  });

  const [imageFile, setImageFile] = useState(null);
  const [errors, setErrors] = useState({});
  const fileInputRef = useRef(null);

  const categories = [
    "Laptop",
    "Mobile",
    "Headphones",
    "Smartwatch",
    "Earpod",
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    let newErrors = { ...errors };

    
    if (name === "Name") {
      const wordCount = value.trim().split(/\s+/).length;
      if (wordCount > 10) {
        newErrors.Name = "Name cannot exceed 10 words.";
      } else {
        delete newErrors.Name;
      }
    }

    if (name === "Price" || name === "DiscountPrice") {
      let numericValue = value === "" ? "" : Number(value);

      
      if (numericValue > 1000000) {
        newErrors[name] = `${
          name === "Price" ? "Price" : "Discount price"
        } cannot exceed ₹10,00,000.`;
      }

      
      if (numericValue < 0) {
        newErrors[name] = `${
          name === "Price" ? "Price" : "Discount price"
        } cannot be negative.`;
        return;
      } else {
        delete newErrors[name];
      }

      
      if (
        name === "Price" &&
        formData.DiscountPrice &&
        numericValue < Number(formData.DiscountPrice)
      ) {
        newErrors.DiscountPrice =
          "Discount price cannot be greater than original price.";
      } else if (
        name === "DiscountPrice" &&
        numericValue > Number(formData.Price)
      ) {
        newErrors.DiscountPrice =
          "Discount price cannot be greater than original price.";
      } else {
        delete newErrors.DiscountPrice;
      }
    }

    setFormData({ ...formData, [name]: value });
    setErrors(newErrors);
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    let newErrors = { ...errors };

    if (file) {
      if (!file.type.startsWith("image/")) {
        newErrors.imageFile = "Only image files are allowed.";
        setImageFile(null);
      } else {
        delete newErrors.imageFile;
        setImageFile(file);
      }
    }

    setErrors(newErrors);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (Object.keys(errors).length > 0) {
      alert("❌ Please fix all input errors before submitting.");
      return;
    }

    try {
      const data = new FormData();
      Object.keys(formData).forEach((key) => data.append(key, formData[key]));
      if (imageFile) data.append("imageFile", imageFile);

      const token = localStorage.getItem("token");

      const res = await axios.post(
        "http://localhost:5000/api/product/add_product",
        data,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      alert("✅ Product added successfully!");
      console.log(res.data);

      setFormData({
        Name: "",
        LongDescription: "",
        ShortDescription: "",
        Price: "",
        DiscountPrice: "",
        Stock: "",
        Brand: "",
        Category: "",
      });
      setImageFile(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
      setErrors({});
    } catch (err) {
      console.error("Add product error:", err);
      const errData = err.response?.data ?? { message: err.message };
      alert("❌ Failed to add product: " + JSON.stringify(errData));
    }
  };

  return (
    <form className="addProduct_form" onSubmit={handleSubmit}>
      <input
        type="text"
        name="Name"
        placeholder="Name"
        value={formData.Name}
        onChange={handleChange}
        required
        className="form_input"
      />
      {errors.Name && <p className="error">{errors.Name}</p>}

      <textarea
        name="LongDescription"
        placeholder="Long Description"
        value={formData.LongDescription}
        onChange={handleChange}
        className="form_textarea"
      ></textarea>

      <input
        type="text"
        name="ShortDescription"
        placeholder="Short Description"
        value={formData.ShortDescription}
        onChange={handleChange}
        className="form_input"
      />

      <input
        type="number"
        step="0.01"
        name="Price"
        placeholder="Price"
        value={formData.Price}
        onChange={handleChange}
        required
        className="form_input"
        max="1000000"
      />
      {errors.Price && <p className="error">{errors.Price}</p>}

      <input
        type="number"
        step="0.01"
        name="DiscountPrice"
        placeholder="Discount Price"
        value={formData.DiscountPrice}
        onChange={handleChange}
        className="form_input"
        max="1000000"
      />
      {errors.DiscountPrice && <p className="error">{errors.DiscountPrice}</p>}

      <input
        type="number"
        name="Stock"
        placeholder="Stock"
        value={formData.Stock}
        onChange={handleChange}
        required
        className="form_input"
      />

      <input
        type="text"
        name="Brand"
        placeholder="Brand"
        value={formData.Brand}
        onChange={handleChange}
        className="form_input"
      />

      <select
        name="Category"
        value={formData.Category}
        onChange={handleChange}
        required
        className="form_select"
      >
        <option value="">Select Category</option>
        {categories.map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>

      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        placeholder="Insert Image"
        accept="image/*"
        className="form_file"
      />
      {errors.imageFile && <p className="error">{errors.imageFile}</p>}

      <button type="submit" className="form_button">
        Add Product
      </button>
    </form>
  );
};

export default AddProduct;
