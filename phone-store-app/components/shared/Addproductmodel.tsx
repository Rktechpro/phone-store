"use client";

import { useState } from "react";
import { Button, Input, InputNumber, Select, Upload } from "antd";
import { UploadOutlined, DeleteOutlined } from "@ant-design/icons";
import { ProductFormData } from "../types/product.types";

const { TextArea } = Input;

interface ProductFormProps {
  initialValues?: Partial<ProductFormData>;
  loading?: boolean;
  onSubmit: (data: ProductFormData) => void;
}

const defaultValues: ProductFormData = {
  productName: "",
  productDescription: "",
  productPrice: 0,
  productImage: null,
  discount: 0,
  productCategory: "",
  productBrand: "",
  productStock: 0,
  productRating: 0,
  productReviews: 0,
};

export default function ProductForm({
  initialValues,
  loading = false,
  onSubmit,
}: ProductFormProps) {
  const [formData, setFormData] = useState<ProductFormData>({
    ...defaultValues,
    ...initialValues,
  });

  const [preview, setPreview] = useState<string>("");

  const handleChange = (name: string, value: any) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImageChange = (file: File) => {
    setFormData((prev) => ({
      ...prev,
      productImage: file,
    }));

    setPreview(URL.createObjectURL(file));

    return false;
  };

  const removeImage = () => {
    setFormData((prev) => ({
      ...prev,
      productImage: null,
    }));
    setPreview("");
  };

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!formData.productImage) {
      return;
    }

    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="block mb-2 font-medium">Product Name</label>
          <Input
            size="large"
            placeholder="Enter product name"
            value={formData.productName}
            onChange={(e) => handleChange("productName", e.target.value)}
            required
          />
        </div>

        <div>
          <label className="block mb-2 font-medium">Product Brand</label>
          <Input
            size="large"
            placeholder="Enter brand"
            value={formData.productBrand}
            onChange={(e) => handleChange("productBrand", e.target.value)}
            required
          />
        </div>

        <div>
          <label className="block mb-2 font-medium">Product Category</label>
          <Select
            size="large"
            className="w-full"
            placeholder="Select category"
            value={formData.productCategory || undefined}
            options={[
              { label: "Smartphone", value: "Smartphone" },
              { label: "Tablet", value: "Tablet" },
              { label: "Laptop", value: "Laptop" },
              { label: "Accessories", value: "Accessories" },
            ]}
            onChange={(value) => handleChange("productCategory", value)}
          />
        </div>

        <div>
          <label className="block mb-2 font-medium">Product Price (₹)</label>
          <InputNumber
            size="large"
            className="w-full"
            min={0}
            value={formData.productPrice}
            onChange={(value) => handleChange("productPrice", value ?? 0)}
          />
        </div>

        <div>
          <label className="block mb-2 font-medium">Discount (%)</label>
          <InputNumber
            size="large"
            className="w-full"
            min={0}
            max={100}
            value={formData.discount}
            onChange={(value) => handleChange("discount", value ?? 0)}
          />
        </div>

        <div>
          <label className="block mb-2 font-medium">Product Stock</label>
          <InputNumber
            size="large"
            className="w-full"
            min={0}
            value={formData.productStock}
            onChange={(value) => handleChange("productStock", value ?? 0)}
          />
        </div>

        <div>
          <label className="block mb-2 font-medium">Product Rating</label>
          <InputNumber
            size="large"
            className="w-full"
            min={0}
            max={5}
            step={0.1}
            value={formData.productRating}
            onChange={(value) => handleChange("productRating", value ?? 0)}
          />
        </div>

        <div>
          <label className="block mb-2 font-medium">Product Reviews</label>
          <InputNumber
            size="large"
            className="w-full"
            min={0}
            value={formData.productReviews}
            onChange={(value) => handleChange("productReviews", value ?? 0)}
          />
        </div>
      </div>

      <div>
        <label className="block mb-2 font-medium">Product Description</label>
        <TextArea
          rows={4}
          placeholder="Enter product description"
          value={formData.productDescription}
          onChange={(e) => handleChange("productDescription", e.target.value)}
        />
      </div>

      <div>
        <label className="block mb-2 font-medium">Product Image</label>

        <Upload
          accept="image/png,image/jpeg,image/webp"
          maxCount={1}
          showUploadList={false}
          beforeUpload={(file) => {
            if (file.size > 5 * 1024 * 1024) {
              return Upload.LIST_IGNORE;
            }

            handleImageChange(file);
            return false;
          }}
        >
          <Button icon={<UploadOutlined />} size="large">
            Choose Product Image
          </Button>
        </Upload>

        {preview && (
          <div className="mt-4 relative w-40">
            <img
              src={preview}
              alt="Product Preview"
              className="w-40 h-40 object-contain rounded-xl border p-2"
            />

            <Button
              danger
              size="small"
              icon={<DeleteOutlined />}
              onClick={removeImage}
              className="mt-2"
            >
              Remove Image
            </Button>
          </div>
        )}

        <p className="text-xs text-gray-500 mt-2">
          PNG, JPG, WEBP (Maximum 5MB)
        </p>
      </div>

      <Button
        type="primary"
        danger
        htmlType="submit"
        size="large"
        loading={loading}
        disabled={!formData.productImage}
        block
      >
        Save Product
      </Button>
    </form>
  );
}
