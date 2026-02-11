import { useState } from "react";
import type { Medicine, UpdateMedicineDto } from "../types/medicine";
import {
  useUpdateMutation,
} from "../hooks/mutation/medicineMutations";

interface Props {
  medicine: Medicine;
  isEditing: boolean;
  onEdit: () => void;
  onCancel: () => void;
}

interface FormErrors {
  name?: string;
  price?: string;
  stock?: string;
}

export function EditableMedicineRow({
  medicine,
  isEditing,
  onEdit,
  onCancel,
}: Readonly<Props>) {
  const updateMutation = useUpdateMutation();

  const [values, setValues] = useState({
    id: medicine.id,
    name: medicine.name,
    price: String(medicine.price),
    stock: String(medicine.stock),
  });

  const [errors, setErrors] = useState<FormErrors>({});

  // Reset si on change de ligne
  function resetValues() {
    setValues({
      id: medicine.id,
      name: medicine.name,
      price: String(medicine.price),
      stock: String(medicine.stock),
    });
  }

  const handleChange = (field: string, value: string) => {
    setValues((prev) => ({
      ...prev,
      [field]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [field]: undefined,
    }));
  };

  const validate = () => {
    const newErrors: FormErrors = {};

    if (!values.name.trim()) newErrors.name = "Name required";
    if (Number(values.price) <= 0) newErrors.price = "Price must be > 0";
    if (Number(values.stock) < 0) newErrors.stock = "Stock cannot be negative";

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    if (!validate()) return;

    const dto: UpdateMedicineDto = {
      id: Number(values.id),
      name: values.name,
      price: Number(values.price),
      stock: Number(values.stock),
    };

    updateMutation.mutate(dto);
    onCancel();
  };


  if (!isEditing) {
    return (
      <li>
        {medicine.name} – {medicine.price} € – Stock: {medicine.stock}
        <button onClick={onEdit}>Edit</button>
      </li>
    );
  }

  return (
      <li>
        <input
          value={values.name}
          onChange={(e) => handleChange("name", e.target.value)}
        />
        {errors.name && <span>{errors.name}</span>}

        <input
          type="number"
          value={values.price}
          onChange={(e) => handleChange("price", e.target.value)}
        />
        {errors.price && <span>{errors.price}</span>}

        <input
          type="number"
          value={values.stock}
          onChange={(e) => handleChange("stock", e.target.value)}
        />
        
        {errors.stock && <span>{errors.stock}</span>}
        
        <button onClick={handleSave}>Save</button>
        <button
          onClick={() => {
            resetValues();
            setErrors({});
            onCancel();
          }}
        >
          Cancel
        </button>
      </li>
  );
}
