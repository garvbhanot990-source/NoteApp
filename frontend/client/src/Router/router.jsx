import {
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import Home from "../pages/home";
import MainLayout from "../layouts/mainlayouts";
import dashboard from "../pages/dashboard";
import Settings from "../pages/settings";
import NotFound from "../pages/notfound";

const rootRoute = createRootRoute({
  component: MainLayout,
  notFoundComponent: NotFound,
});

const homeRoute = createRoute({
  getParentRoute: function () {
    return rootRoute;
  },
  path: "/",
  component: Home,
});

const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/dashboard",
  component: dashboard,
});

const settingsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/settings",
  component: Settings,
});

const routeTree = rootRoute.addChildren([homeRoute, dashboardRoute, settingsRoute]);
const router = createRouter({ routeTree });

export default router;
