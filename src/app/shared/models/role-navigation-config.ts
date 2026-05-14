export interface RoleNavigationConfig {
    [rank: string]: EntityRoleNavigationConfig;
}

export interface EntityRoleNavigationConfig {
    paths: string[];
    isDaughter: boolean;
    description: string;
}