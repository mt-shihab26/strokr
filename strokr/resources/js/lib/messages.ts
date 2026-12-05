import { minPasswordLength } from "@/lib/password";

export const messages = {
    usernameFormat: "Use 3–20 letters, numbers, - or _.",
    usernameTaken: "This username is already taken.",
    emailTaken: "This email is already in use.",
    passwordTooShort: `Password must be at least ${minPasswordLength} characters.`,
    imageType: "Use a PNG, JPG or WebP image.",
    imageTooLarge: "Image must be 2 MB or smaller.",
    somethingWentWrong: "Something went wrong. Try again.",
};
