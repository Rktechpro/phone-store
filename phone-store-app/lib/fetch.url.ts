import { isAxiosError } from "axios";
import { httpRequest } from "./httpRequest";

export const Fetcher = async (url: string) => {
  try {
    const { data } = await httpRequest.get(url);
    return data;
  } catch (err) {
    if (isAxiosError(err))
      throw new Error(err.response?.data || "something went wrong!");
    if (err instanceof Error) throw new Error(err.message);
  }
};
