import { createContext, useCallback, useEffect, useState } from "react";

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem("user");
      return savedUser ? JSON.parse(savedUser) : {};
    } catch (error) {
      console.error("Failed to parse user from localStorage", error);
      return {};
    }
  });

  const [profileData, setProfileData] = useState({});
  const [resumeData, setResumeData] = useState({});

  const fetchProfile = useCallback(async (email) => {
    if (!email) return;

    try {
      const res = await fetch(`/api/auth/profile/${email}`);
      const data = await res.json();
      if (data.user) {
        // ✅ Ensure education is always an array
        const normalizedUser = { ...data.user };
        if (typeof normalizedUser.education === "string" || !normalizedUser.education) {
          normalizedUser.education = [];
        }
        setProfileData(normalizedUser);
        setUser((prev) => ({ ...prev, ...normalizedUser })); // Sync user state with full profile
      } else {
        setProfileData({ email, _notFound: true });
      }
    } catch (err) {
      console.error("Profile fetch failed", err);
      setProfileData({ email, _error: true });
    }
  }, []);

  useEffect(() => {
    if (user && Object.keys(user).length > 0) {
      localStorage.setItem("user", JSON.stringify(user));
      if (user.email && !profileData.email && !profileData._notFound && !profileData._error) {
        fetchProfile(user.email);
      }
    } else {
      localStorage.removeItem("user");
    }
  }, [user, profileData.email, fetchProfile]);

  const logout = useCallback(() => {
    setUser({});
    setProfileData({});
    setResumeData({});
    localStorage.removeItem("user");
  }, []);

  return (
    <UserContext.Provider
      value={{
        user,
        setUser,
        logout,
        profileData,
        setProfileData,
        resumeData,
        setResumeData,
        fetchProfile,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};
