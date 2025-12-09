import { ErrorComponent, ThemedLayout, ThemedSider, useNotificationProvider } from '@refinedev/antd';
import { Authenticated, Refine } from '@refinedev/core';
import { RefineKbar, RefineKbarProvider } from '@refinedev/kbar';
import '@refinedev/antd/dist/reset.css';
import routerProvider, { CatchAllNavigate, NavigateToResource, UnsavedChangesNotifier } from '@refinedev/react-router';
import { App as AntdApp } from 'antd';
import { BrowserRouter, Outlet, Route, Routes } from 'react-router';
import { authProvider } from './authProvider';
import { Header } from './components/header';
import { ColorModeContextProvider } from './contexts/color-mode';
import { dataProvider } from './dataProvider';
import { AdminCreate, AdminEdit, AdminList } from './pages/admin';
import { Login } from './pages/login';
import { UpdatePassword } from './pages/updatePassword';
import { UserEdit, UserList, UserShow } from './pages/users';

function App() {
  return (
    <BrowserRouter>
      <RefineKbarProvider>
        <ColorModeContextProvider>
          <AntdApp>
            <Refine
              dataProvider={dataProvider}
              notificationProvider={useNotificationProvider}
              routerProvider={routerProvider}
              authProvider={authProvider}
              resources={[
                {
                  name: 'user',
                  list: '/users',
                  edit: '/users/edit/:id',
                  show: '/users/show/:id',
                  meta: { canDelete: true },
                },
                {
                  name: 'admin',
                  list: '/admins',
                  create: '/admins/create',
                  edit: '/admins/edit/:id',
                  meta: { canDelete: true },
                },
                {
                  name: 'update-password',
                  list: '/update-password',
                },
              ]}
              options={{ syncWithLocation: true, warnWhenUnsavedChanges: true, title: { text: 'Admin' } }}
            >
              <Routes>
                <Route
                  element={
                    <Authenticated key="authenticated-inner" fallback={<CatchAllNavigate to="/login" />}>
                      <ThemedLayout Header={Header} Sider={(props) => <ThemedSider {...props} fixed />}>
                        <Outlet />
                      </ThemedLayout>
                    </Authenticated>
                  }
                >
                  <Route index element={<NavigateToResource resource="user" />} />
                  <Route index path="/update-password" element={<UpdatePassword />} />
                  <Route path="/users">
                    <Route index element={<UserList />} />
                    <Route path="edit/:id" element={<UserEdit />} />
                    <Route path="show/:id" element={<UserShow />} />
                  </Route>
                  <Route path="/admins">
                    <Route index element={<AdminList />} />
                    <Route path="create" element={<AdminCreate />} />
                    <Route path="edit/:id" element={<AdminEdit />} />
                  </Route>
                  <Route path="*" element={<ErrorComponent />} />
                </Route>
                <Route
                  element={
                    <Authenticated key="authenticated-outer" fallback={<Outlet />}>
                      <NavigateToResource />
                    </Authenticated>
                  }
                >
                  <Route path="/login" element={<Login />} />
                </Route>
              </Routes>
              <RefineKbar />
              <UnsavedChangesNotifier />
            </Refine>
          </AntdApp>
        </ColorModeContextProvider>
      </RefineKbarProvider>
    </BrowserRouter>
  );
}

export default App;
