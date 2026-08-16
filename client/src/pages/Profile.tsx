import { useNavigate } from "react-router-dom";
import { useCurrentUser } from "../hooks/useCurrentUser";
import { useAuth } from "../context/AuthContext";
import { Heading } from "../components/ui/Heading";
import { Text } from "../components/ui/Text";
import { Card } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Skeleton } from "../components/ui/Skeleton";

export function Profile() {
  const { data: user, isLoading, isError } = useCurrentUser();
  const { logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <div className="max-w-sm mx-auto">
      <Heading level={1} className="mb-4">Your Profile</Heading>

      {isLoading && (
        <div className="space-y-3">
          <Skeleton className="h-6 w-3/4" />
          <Skeleton className="h-6 w-1/2" />
        </div>
      )}

      {!isLoading && (isError || !user) && (
        <Text className="text-error">Could not load profile.</Text>
      )}

      {!isLoading && user && (
        <>
          <Card className="space-y-1">
            <Text><span className="font-medium">Name:</span> {user.name}</Text>
            <Text><span className="font-medium">Email:</span> {user.email}</Text>
          </Card>
          <Button variant="secondary" onClick={handleLogout} className="mt-4">
            Log Out
          </Button>
        </>
      )}
    </div>
  );
}
