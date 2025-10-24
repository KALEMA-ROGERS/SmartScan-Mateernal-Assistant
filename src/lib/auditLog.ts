import { useEffect } from "react";

export const useAuditLog = (user: { id: string; username: string; role: string } | null, action: string) => {
  useEffect(() => {
    if (user) {
      const entry = {
        user: user.username,
        role: user.role,
        action,
        timestamp: new Date().toISOString(),
      };
      const logs = JSON.parse(localStorage.getItem("auditLog") || "[]");
      logs.push(entry);
      localStorage.setItem("auditLog", JSON.stringify(logs));
    }
  }, [user, action]);
};

export const getAuditLog = () => {
  return JSON.parse(localStorage.getItem("auditLog") || "[]");
};
