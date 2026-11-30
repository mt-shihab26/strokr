import { useRouteContext } from "@tanstack/react-router";

export const useUser = () => {
    const { user, access } = useRouteContext({ from: "__root__" });

    if (access == "private") {
        return { user: user! };
    }

    if (access == "guest") {
        return null;
    }

    if (access == "protected") {
        return { user };
    }
};
