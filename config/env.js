import dotenv from "dotenv";
dotenv.config();

const { BASE_URL, USER_NAME, USER_PASSWORD } = process.env;

if (!USER_NAME || !USER_PASSWORD) {
  throw new Error("Wrong Email or Password");
}

export const appConfig = {
  baseURL: BASE_URL || "https://www.google.com",
};

export const testUsers = {
  username: USER_NAME,
  password: USER_PASSWORD,
};
