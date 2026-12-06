import { VendorDTO } from "./vendor.dto";
import { vendorModel } from "./vendor.model";

export const vendorCreateProfile = async (
  userId: string,
  vendorData: VendorDTO,
) => {
  const existingVendor = await vendorModel.findOne({ userId });
  if (existingVendor)
    throw new Error("Vendor profile already exists for this user.");

  const payload = {
    userId,
    vandorName: vendorData.vandorName,
    vandorMobileNumber: vendorData.vandorMobileNumber,
    vandorAddress: vendorData.vandorAddress,
  };

  const vendor = await vendorModel.create(payload);
  return vendor;
};

export const getVendorProfile = async (userId: string) => {
  const vendorProfile = await vendorModel
    .findOne({ userId })
    .populate("userId", "fullname email role");

  if (!vendorProfile) throw new Error("Vendor profile not found.");

  return vendorProfile;
};

export const updateVendorProfile = async (
  userId: string,
  vendorData: VendorDTO,
) => {
  const existingVendor = await vendorModel.findOne({ userId });
  if (!existingVendor) throw new Error("Vendor profile not found.");

  const payload = {
    vandorName: vendorData.vandorName,
    vandorMobileNumber: vendorData.vandorMobileNumber,
    vandorAddress: vendorData.vandorAddress,
  };
  const updatedVendorProfile = await vendorModel.findOneAndUpdate(
    { userId },
    payload,
    { new: true },
  );
  return updatedVendorProfile;
};

export const deleteVendorProfile = async (userId: string) => {
  const existingVendor = await vendorModel.findOne({ userId });
  if (!existingVendor) throw new Error("Vendor profile not found.");
  const vendor = await vendorModel.findOneAndDelete({ userId });
  return vendor;
};
