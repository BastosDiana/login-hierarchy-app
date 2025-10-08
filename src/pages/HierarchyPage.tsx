import { useEffect, useState } from "react";
import { useUsers } from "../hooks/useUsers";
import { useNavigate } from "react-router-dom";
import type { User } from "../types/user";
import {
  PageContainer,
  TopBar,
  UserInfo,
  LogoutButton,
  TreeContainer,
  UserNode,
  UserBadge,
  ToggleIcon,
  UserDetails,
  PageTitle,
  SpinnerContainer,
  Spinner,
} from "./HierarchyPage.styles";

interface UserTreeNode extends User {
  reports: UserTreeNode[];
  expanded: boolean;
}

const HierarchyPage = () => {
  const { users, currentUser, loading } = useUsers();
  const [userTree, setUserTree] = useState<UserTreeNode[]>([]);
  const [failedImages, setFailedImages] = useState<Set<number>>(new Set());
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && users.length > 0 && userTree.length === 0) {
      const lut: Record<number, UserTreeNode> = {};
      const roots: UserTreeNode[] = [];

      // create look up table with all users
      users.forEach((user) => {
        lut[user.id] = { ...user, reports: [], expanded: false };
      });

      Object.values(lut).forEach((userNode) => {
        if (userNode.managerId) {
          const manager = lut[userNode.managerId];
          if (manager) {
            manager.reports.push(userNode);
          }
        } else {
          roots.push(userNode);
        }
      });

      setUserTree(roots);
    }
  }, [loading, users, userTree.length]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  const getInitials = (firstName: string, lastName: string) => {
    return `${firstName[0]}${lastName[0]}`.toUpperCase();
  };

  const toggleNodeById = (tree: UserTreeNode[], id: number): UserTreeNode[] => {
    return tree.map((node) => {
      if (node.id === id) {
        return { ...node, expanded: !node.expanded };
      }
      return {
        ...node,
        reports: toggleNodeById(node.reports, id),
      };
    });
  };

  const handleToggle = (id: number) => {
    setUserTree((prevTree) => toggleNodeById(prevTree, id));
  };

  const renderUser = (user: UserTreeNode) => {
    const isManager = user.reports.length > 0;

    return (
      <UserNode key={user.id}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <ToggleIcon onClick={() => isManager && handleToggle(user.id)}>
            {isManager ? "+" : "–"}
          </ToggleIcon>
          <UserBadge>
            {user.photo && !failedImages.has(user.id) ? (
              <img
                src={user.photo}
                alt={`Avatar-${user.firstName}`}
                onError={() =>
                  setFailedImages((prev) => new Set(prev).add(user.id))
                }
              />
            ) : (
              getInitials(user.firstName, user.lastName)
            )}
          </UserBadge>
          <UserDetails>
            <div>
              {user.firstName} {user.lastName}
            </div>
            <small>{user.email}</small>
          </UserDetails>
        </div>

        {user.expanded && (
          <div style={{ marginLeft: "24px", marginTop: "8px" }}>
            {user.reports.map((report) => renderUser(report))}
          </div>
        )}
      </UserNode>
    );
  };

  if (!currentUser) {
    return null;
  }

  return (
    <PageContainer>
      <TopBar>
        <UserInfo>
          {currentUser.firstName} {currentUser.lastName}
        </UserInfo>
        <LogoutButton onClick={handleLogout}>Logout</LogoutButton>
      </TopBar>
      <PageTitle>Hierarchy Tree</PageTitle>

      {loading ? (
        <SpinnerContainer>
          <Spinner />
          <p>Loading hierarchy...</p>
        </SpinnerContainer>
      ) : (
        <TreeContainer>
          {userTree.map((user) => renderUser(user))}
        </TreeContainer>
      )}
    </PageContainer>
  );
};

export default HierarchyPage;
