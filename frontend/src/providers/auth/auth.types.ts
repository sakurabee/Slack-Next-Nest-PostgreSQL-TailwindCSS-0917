export type User = {
    id: string | number;
    email: string;
    name?: string;
    display_name?: string | null;
    avatar?: string | null;
    status?: string | null;
    is_admin?: boolean;
};

export type AuthContextType = {
    user: User | null;
    loading: boolean;
    login: (token: string) => Promise<void>;
    logout: () => void;
    setSessionUser: (partial: Partial<User>) => void;
};
