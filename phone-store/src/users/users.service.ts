import { userDtoFiles } from "./users.dto";
import { userModel } from "./users.model";

export const createUserProfile = async (userId: string, data: userDtoFiles) => {
  const user = await userModel.findOne({ userId });
  if (user) throw new Error("User Profile already exists");

  const payload = {
    userId,
    address: data.address,
    mobileNumber: data.mobileNumber,
    pincode: data.pincode,
    currentLocation: data.currentLocation,
  };

  const userProfile = await userModel.create(payload);
  return userProfile;
};

export const getUserProfile = async (userId: string) => {
  const userProfile = await userModel
    .findOne({ userId })
    .populate("userId", "fullname email role");
  if (!userProfile) throw new Error("User Profile not found");

  return userProfile;
};

export const updateUserProfile = async (userId: string, data: userDtoFiles) => {
  const user = await userModel.findOne({ userId });
  if (!user) throw new Error("User Profile not found");
  const payload = {
    address: data.address,
    mobileNumber: data.mobileNumber,
    pincode: data.pincode,
    currentLocation: data.currentLocation,
  };
  const updatedProfile = await userModel.findOneAndUpdate({ userId }, payload, {
    returnDocument: "after",
    runValidators: true,
  });
  return updatedProfile;
};

export const deleteUserProfile = async (userId: string) => {
  const user = await userModel.findOne({ userId });
  if (!user) throw new Error("User Profile not found");
  await userModel.findOneAndDelete({ userId });
  return { message: "User Profile deleted successfully" };
};
