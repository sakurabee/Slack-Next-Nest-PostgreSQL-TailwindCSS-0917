type User = {
  id?: string;
  displayName: string;
  fullName: string;
  username: string;
  avatar?: string;
  status: "normal" | "idle" | "offline";
  role: "admin" | "user"
}

export default User