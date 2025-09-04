export default function getToken() {
  return localStorage.getItem('access_token');
}

export const isAuthenticated = (user: any) => !!user;

export const isAllowed = (permissions: any, rights: any) => {
  const permissions_list: string[] = [];
  permissions.forEach((element: any) => {
    permissions_list.push(element.name);
  });
  return rights.some((right: any) => permissions_list.includes(right));
};

export const hasRole = (user: any, roles: any) => {
  return roles.some((role : any) => user.roles.includes(role));
};
