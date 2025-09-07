import { useAuth0 } from "@auth0/auth0-react";
import { useEffect } from "react";

export default function SyncUser() {
  const { isAuthenticated, getAccessTokenSilently } = useAuth0();

  useEffect(() => {
    if (isAuthenticated) {
      getAccessTokenSilently().then(token => {
        fetch("/api/auth/sync", {
          method: "POST",
          headers: { Authorization: `Bearer ${token}` }
        });
      });
    }
  }, [isAuthenticated, getAccessTokenSilently]);

  return null;
}