import { Response, Router } from "express";
import { authMiddleware } from "../auth/auth.middleware";
import { AuthRequest } from "../auth/auth.interface";
import * as vendorService from "./vendor.service";
import { VendorDTOFile } from "./vendor.dto";

export const vendorController = Router();

vendorController.post(
  "/create-vendor",
  authMiddleware,
  async (req: AuthRequest, res: Response) => {
    try {
      const userId = req.user?.id;
      const body = req.body;
      if (!userId) return res.status(401).json({ message: "Unauthorized" });

      const result = VendorDTOFile.safeParse(body);
      if (!result.success)
        return res.status(400).json({ error: result.error.issues });

      const vendor = await vendorService.vendorCreateProfile(
        userId,
        result.data,
      );
      res
        .status(201)
        .json({ message: "Vendor created profile successfully", vendor });
    } catch (err) {
      if (err instanceof Error)
        return res.status(500).json({ message: err.message });
    }
  },
);

vendorController.get(
  "/",
  authMiddleware,
  async (req: AuthRequest, res: Response) => {
    try {
      const userId = req.user?.id;
      if (!userId) return res.status(401).json({ message: "Unauthorized" });

      const vendorProfile = await vendorService.getVendorProfile(userId);
      res.status(200).json({
        message: "Vendor profile retrieved successfully",
        vendorProfile,
      });
    } catch (err) {
      if (err instanceof Error)
        return res.status(500).json({ message: err.message });
    }
  },
);

vendorController.patch(
  "/update-vendor",
  authMiddleware,
  async (req: AuthRequest, res: Response) => {
    try {
      const userId = req.user?.id;
      const body = req.body;
      if (!userId) return res.status(401).json({ message: "Unauthorized" });

      const result = VendorDTOFile.safeParse(body);
      if (!result.success)
        return res.status(400).json({ error: result.error.issues });

      const updatedVendorProfile = await vendorService.updateVendorProfile(
        userId,
        result.data,
      );
      res.status(200).json({
        message: "Vendor profile updated successfully",
        vendorProfile: updatedVendorProfile,
      });
    } catch (err) {
      if (err instanceof Error)
        return res.status(500).json({ message: err.message });
    }
  },
);

vendorController.delete(
  "/delete-vendor",
  authMiddleware,
  async (req: AuthRequest, res: Response) => {
    try {
      const userId = req.user?.id;
      if (!userId) return res.status(401).json({ message: "Unauthorized" });
      const deletedVendor = await vendorService.deleteVendorProfile(userId);
      res.status(200).json({
        message: "Vendor profile deleted successfully",
        deletedVendor,
      });
    } catch (err) {
      if (err instanceof Error)
        return res.status(500).json({ message: err.message });
    }
  },
);
