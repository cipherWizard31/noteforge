"use server";

import { auth } from "@/lib/auth";

export const SignInUser = async (email: string, password: string) => {
  try {
    await auth.api.signInEmail({
      body: {
        email,
        password,
      },
      asResponse: true, // returns a response object instead of data
    });

    return { success: true, message: "User signed in successfully" };
  } catch (error) {
    const e = error as Error;
    return { success: false, message: e.message || "Error signing in user" };
  }
};

export const signUpUser = async (
  name: string,
  email: string,
  password: string
) => {
  try {
    await auth.api.signUpEmail({
      body: {
        name,
        email,
        password,
      },
      asResponse: true, // returns a response object instead of data
    });
    return { success: true, message: "User signed up successfully" };
  } catch (error) {
    const e = error as Error;
    return { success: false, message: e.message || "Error signing up user" };
  }
};
