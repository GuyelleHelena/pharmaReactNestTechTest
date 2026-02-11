import { useState } from "react";
import type { CreateMedicineDto } from "../types/medicine";

interface Props {
  onSubmit: (data: CreateMedicineDto) => void;
}

interface FormValues {
  name: string;
  price: string;
  stock: string;
}

interface FormErrors {
  name?: string;
  price?: string;
  stock?: string;
}

export function MedicineForm({ onSubmit }: Readonly<Props>) {
  const [values, setValues] = useState<FormValues>({
    name: "",
    price: "",
    stock: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({
      ...prev,
      [field]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [field]: undefined,
    }));
  };

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!values.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!values.price || Number(values.price) <= 0) {
      newErrors.price = "Price must be greater than 0";
    }

    if (!values.stock.trim()) {
      newErrors.stock = "Stock is required";
    }

    if (Number(values.stock) < 0) {
      newErrors.stock = "Stock cannot be negative";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    onSubmit({
      name: values.name.trim(),
      price: Number(values.price),
      stock: Number(values.stock),
    });

    setValues({
      name: "",
      price: "",
      stock: "",
    });

    setErrors({});
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Add medicine</h3>

      <div>
        <input
          placeholder="Name"
          value={values.name}
          onChange={(e) => handleChange("name", e.target.value)}
        />
        {errors.name && <p style={{ color: "red" }}>{errors.name}</p>}
      </div>

      <div>
        <input
          type="number"
          placeholder="Price"
          value={values.price}
          onChange={(e) => handleChange("price", e.target.value)}
        />
        {errors.price && <p style={{ color: "red" }}>{errors.price}</p>}
      </div>

      <div>
        <input
          type="number"
          placeholder="Stock"
          value={values.stock}
          onChange={(e) => handleChange("stock", e.target.value)}
        />
        {errors.stock && <p style={{ color: "red" }}>{errors.stock}</p>}
      </div>

      <button type="submit">Add</button>
    </form>
  );
}
