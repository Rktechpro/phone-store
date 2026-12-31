"use client";

import React, { useEffect, useState } from "react";
import { Input, Button } from "antd";
import { MapPin, Phone, MapPinned, Home } from "lucide-react";

const { TextArea } = Input;

export interface CustomerProfileForm {
  address: string;
  mobileNumber: string;
  pincode: string;
  currentLocation: string;
}

interface CreateProfileProps {
  open: boolean;
  loading?: boolean;
  mode: "create" | "edit";
  initialValues?: Partial<CustomerProfileForm>;
  onCancel: () => void;
  onSubmit: (data: CustomerProfileForm) => void;
}

const defaultValues: CustomerProfileForm = {
  address: "",
  mobileNumber: "",
  pincode: "",
  currentLocation: "",
};

export default function CreateProfile({
  open,
  loading = false,
  mode,
  initialValues,
  onCancel,
  onSubmit,
}: CreateProfileProps) {
  const [formData, setFormData] = useState<CustomerProfileForm>({
    ...defaultValues,
    ...initialValues,
  });

  useEffect(() => {
    if (open) {
      setFormData({
        ...defaultValues,
        ...initialValues,
      });
    }
  }, [open, initialValues]);

  const handleChange = (name: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSubmit(formData);
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3">
      <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-5 shadow-2xl sm:p-7">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-800">
              {mode === "create"
                ? "Create Customer Profile"
                : "Edit Customer Profile"}
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Manage your personal and delivery information.
            </p>
          </div>

          <button
            type="button"
            onClick={onCancel}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-xl text-slate-600 hover:bg-red-50 hover:text-red-600"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="mb-2 flex items-center gap-2 font-medium text-slate-700">
              <Home size={17} className="text-red-600" />
              Full Address
            </label>

            <TextArea
              rows={3}
              size="large"
              placeholder="Enter your full address"
              value={formData.address}
              onChange={(e) => handleChange("address", e.target.value)}
              required
            />
          </div>

          <div>
            <label className="mb-2 flex items-center gap-2 font-medium text-slate-700">
              <Phone size={17} className="text-red-600" />
              Mobile Number
            </label>

            <Input
              size="large"
              maxLength={10}
              placeholder="Enter 10 digit mobile number"
              value={formData.mobileNumber}
              onChange={(e) =>
                handleChange("mobileNumber", e.target.value.replace(/\D/g, ""))
              }
              required
            />
          </div>

          <div>
            <label className="mb-2 flex items-center gap-2 font-medium text-slate-700">
              <MapPinned size={17} className="text-red-600" />
              Pincode
            </label>

            <Input
              size="large"
              maxLength={6}
              placeholder="Enter 6 digit pincode"
              value={formData.pincode}
              onChange={(e) =>
                handleChange("pincode", e.target.value.replace(/\D/g, ""))
              }
              required
            />
          </div>

          <div>
            <label className="mb-2 flex items-center gap-2 font-medium text-slate-700">
              <MapPin size={17} className="text-red-600" />
              Current Location
            </label>

            <Input
              size="large"
              placeholder="Enter city or location"
              value={formData.currentLocation}
              onChange={(e) => handleChange("currentLocation", e.target.value)}
              required
            />
          </div>

          <div className="flex flex-col gap-3 pt-3 sm:flex-row">
            <Button
              size="large"
              className="h-11 flex-1 rounded-xl!"
              onClick={onCancel}
              disabled={loading}
            >
              Cancel
            </Button>

            <Button
              type="primary"
              danger
              htmlType="submit"
              size="large"
              loading={loading}
              className="h-11 flex-1 rounded-xl!"
              block
            >
              {mode === "create" ? "Create Profile" : "Update Profile"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
