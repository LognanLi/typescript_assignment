// Problem 6
import { User } from "../types";

// Function that verifies if a user has all required attributes
export function verifyUser(user: User | null | undefined): User | string[] {
    const missing: string[] = [];

    if (!user) missing.push("userData");
    if (!user?.id) missing.push("id");
    if (!user?.name) missing.push("name");
    if (!user?.address) missing.push("address");
    if (!user?.address?.street) missing.push("street");
    if (!user?.address?.city) missing.push("city");

    return missing.length === 0 ? (user as User) : missing;
}

export default verifyUser;
