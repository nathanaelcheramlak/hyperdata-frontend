import React, { memo } from "react";
import { Session } from "next-auth";

interface UserProfileProps {
  session: Session | null;
  isSidebarOpen: boolean;
}

/**
 * UserProfile component displays the logged-in user profile info in the sidebar footer.
 * Wrapped with React.memo to prevent unnecessary re-renders of the user profile panel
 * during sidebar slide/toggle events or general layout state transitions, unless
 * the authentication session or sidebar visibility changes.
 * Estimated Performance Impact: Avoids redundant render cycle calculations on sidebar state updates.
 */
const UserProfile: React.FC<UserProfileProps> = memo(({
  session,
  isSidebarOpen,
}) => {
  if (!session?.user) {
    return isSidebarOpen ? (
      <p className="text-gray-600">Not signed in</p>
    ) : null;
  }

  const { user } = session;

  return (
    <div className="flex items-center space-x-2">
      {isSidebarOpen && (
        <>
          <img
            src={user.profile_picture || "/default-avatar.png"}
            alt="Profile"
            className="h-8 w-8 rounded-full"
          />
          <div>
            <p className="text-gray-700">{user.name || user.username}</p>
            <p className="text-sm text-gray-500">{user.role || " "}</p>
          </div>
        </>
      )}
    </div>
  );
});

UserProfile.displayName = "UserProfile";

export default UserProfile;
