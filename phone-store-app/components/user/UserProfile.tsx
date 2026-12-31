"use client";

import { useRef, useState, type ChangeEvent } from "react";
import useSWR, { mutate } from "swr";
import moment from "moment";

import {
  Mail,
  Phone,
  MapPin,
  Camera,
  CheckCircle,
  Edit,
  Home,
  User,
  CalendarDays,
  MapPinned,
  Plus,
  UserRound,
} from "lucide-react";

import { Avatar, Button, Card, Spin, message } from "antd";

import { httpRequest } from "@/lib/httpRequest";
import { useAuthStore } from "../store/auth.store";
import { Fetcher } from "@/lib/fetch.url";

import CreateProfile, {
  type CustomerProfileForm,
} from "../shared/CreateCustomerProfile";
import { CustomerProfileData } from "@/interface/CustomerProfile.inteface";
import { catchError } from "@/lib/catch.error";

const CustomerProfile = () => {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [modalMode, setModalMode] = useState<"create" | "edit">("create");

  const fileInputRef = useRef<HTMLInputElement>(null);

  const { user } = useAuthStore();

  const { data, isLoading, error } = useSWR("/userProfile", Fetcher, {
    shouldRetryOnError: false,
    revalidateOnFocus: true,
  });

  const customer: CustomerProfileData = data?.profile;

  const handleCreateProfile = async (values: CustomerProfileForm) => {
    try {
      setLoading(true);
      const res = await httpRequest.post("/userProfile/create-profile", values);
      message.success(res.data.message);
      setOpen(false);
      await mutate("/userProfile");
    } catch (err: any) {
      catchError(err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateProfile = async (values: CustomerProfileForm) => {
    try {
      setLoading(true);
      const res = await httpRequest.put("/userProfile/update-profile", values);
      message.success(res.data.message);
      setOpen(false);
      await mutate("/userProfile");
    } catch (err: any) {
      catchError(err);
    } finally {
      setLoading(false);
    }
  };

  const handleImageUpload = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      message.error("Please select a valid image");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      message.error("Image size must be less than 5 MB");
      event.target.value = "";
      return;
    }

    const formData = new FormData();
    formData.append("profileImage", file);

    try {
      setLoading(true);
      await httpRequest.patch("/userProfile/image-update", formData);
      message.success("Profile image updated successfully");
      await mutate("/userProfile");
    } catch (err: any) {
      catchError(err);
    } finally {
      setLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex min-h-100 items-center justify-center">
        <Spin size="large" />
      </div>
    );
  }
  if (error) {
    return (
      <div className="flex min-h-100 items-center justify-center">{error}</div>
    );
  }

  // PROFILE NOT FOUND
  if (!customer?._id) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center p-4">
        <Card className="w-full max-w-md rounded-2xl! border-0! text-center shadow-lg">
          <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-red-50 text-red-600">
            <UserRound size={38} />
          </div>

          <h2 className="text-2xl font-bold text-slate-800">
            Customer Profile
          </h2>

          <p className="mt-3 text-sm leading-6 text-slate-500">
            Your customer profile is not available. Create your profile to
            manage your personal details and delivery address.
          </p>

          <div className="mt-6 flex flex-col gap-3">
            <Button
              type="primary"
              size="large"
              icon={<Plus size={18} />}
              className="h-12 rounded-xl! bg-red-600! hover:bg-red-700!"
              onClick={() => {
                setModalMode("create");
                setOpen(true);
              }}
            >
              Create Profile
            </Button>
          </div>

          <CreateProfile
            open={open}
            loading={loading}
            mode="create"
            onCancel={() => setOpen(false)}
            onSubmit={handleCreateProfile}
          />
        </Card>
      </div>
    );
  }

  // PROFILE IMAGE
  const imageUrl = customer.image
    ? customer.image.startsWith("http")
      ? customer.image
      : `${process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") || ""}${customer.image}`
    : undefined;

  return (
    <div className="mx-auto max-w-7xl space-y-6 p-3 sm:p-6">
      <Card className="overflow-hidden rounded-3xl! border-0! shadow-sm">
        <div className="h-36 bg-linear-to-r from-red-600 via-rose-600 to-orange-500 sm:h-44" />

        <div className="px-4 pb-6 sm:px-8">
          <div className="-mt-14 flex flex-col gap-5 sm:-mt-16 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex items-end gap-4 sm:gap-5">
              <div className="relative shrink-0">
                <Avatar
                  size={112}
                  src={imageUrl}
                  icon={
                    !imageUrl && (
                      <span className="text-3xl font-bold uppercase">
                        {customer.userId?.fullname
                          ?.trim()
                          .split(/\s+/)
                          .map((name) => name.charAt(0))
                          .join("")}
                      </span>
                    )
                  }
                  className="border-4! border-white! bg-red-100! text-red-600! shadow-lg sm:size-30!"
                />

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleImageUpload}
                />

                <button
                  type="button"
                  disabled={loading}
                  onClick={() => fileInputRef.current?.click()}
                  className="absolute bottom-1 right-1 flex h-9 w-9 items-center justify-center rounded-full bg-white text-red-600 shadow-md hover:bg-red-50 disabled:opacity-50"
                >
                  <Camera size={18} />
                </button>
              </div>

              <div className="min-w-0 pb-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-xl font-bold capitalize text-slate-200 sm:text-2xl">
                    {customer.userId?.fullname}
                  </h1>

                  <CheckCircle size={19} className="text-green-700" />
                </div>

                <p className="mt-1 text-sm text-slate-500">
                  {customer.userId?.role || "Customer"}
                </p>

                <p className="mt-2 flex items-center gap-2 text-sm text-slate-500">
                  <MapPin size={16} />
                  <span className="truncate">
                    {customer.currentLocation || "Location not provided"}
                  </span>
                </p>
                <div className="mt-2 flex items-center gap-2 text-red-800">
                  <CalendarDays size={16} />
                  <p className="text-xs">
                    Joined{" "}
                    {customer.createdAt
                      ? moment(customer.createdAt).format("MMMM Do YYYY")
                      : "Date not available"}
                  </p>
                </div>
              </div>
            </div>

            <Button
              type="primary"
              size="large"
              icon={<Edit size={16} />}
              className="rounded-xl! bg-red-600! hover:bg-red-700!"
              onClick={() => {
                setModalMode("edit");
                setOpen(true);
              }}
            >
              Edit Profile
            </Button>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 my-3">
        <div className="space-y-6 lg:col-span-2">
          <Card
            title={
              <span className="text-lg font-semibold">Address Information</span>
            }
            className="rounded-2xl! border-0! shadow-sm"
          >
            <div className="space-y-5">
              <div className="rounded-xl bg-slate-50 p-5">
                <div className="flex gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600">
                    <Home size={20} />
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs text-slate-400">Full Address</p>
                    <p className="mt-1 text-sm font-medium leading-6 text-slate-700">
                      {customer.address || "Address not provided"}
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-xl bg-slate-50 p-4">
                  <div className="flex items-center gap-3">
                    <MapPin className="text-red-600" size={20} />
                    <div>
                      <p className="text-xs text-slate-400">Current Location</p>
                      <p className="mt-1 text-sm font-semibold text-slate-700">
                        {customer.currentLocation || "Not provided"}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-xl bg-slate-50 p-4">
                  <div className="flex items-center gap-3">
                    <MapPinned className="text-red-600" size={20} />
                    <div>
                      <p className="text-xs text-slate-400">Pincode</p>
                      <p className="mt-1 text-sm font-semibold text-slate-700">
                        {customer.pincode || "Not provided"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>

        <div className="space-y-6">
          <Card
            title={
              <span className="text-lg font-semibold">Contact Information</span>
            }
            className="rounded-2xl! border-0! shadow-sm"
          >
            <div className="space-y-5">
              <div className="flex gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600">
                  <Mail size={20} />
                </div>

                <div className="min-w-0">
                  <p className="text-xs text-slate-400">Email Address</p>
                  <p className="mt-1 break-all text-sm font-medium text-slate-700">
                    {customer.userId?.email}
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600">
                  <Phone size={20} />
                </div>

                <div>
                  <p className="text-xs text-slate-400">Mobile Number</p>
                  <p className="mt-1 text-sm font-medium text-slate-700">
                    {customer.mobileNumber || "Phone not provided"}
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600">
                  <MapPin size={20} />
                </div>

                <div>
                  <p className="text-xs text-slate-400">Location</p>
                  <p className="mt-1 text-sm font-medium text-slate-700">
                    {customer.currentLocation || "Not provided"}
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>

      <CreateProfile
        open={open}
        loading={loading}
        mode={modalMode}
        initialValues={{
          address: customer.address || "",
          mobileNumber: customer.mobileNumber || "",
          pincode: customer.pincode || "",
          currentLocation: customer.currentLocation || "",
        }}
        onCancel={() => setOpen(false)}
        onSubmit={
          modalMode === "create" ? handleCreateProfile : handleUpdateProfile
        }
      />
    </div>
  );
};

export default CustomerProfile;
