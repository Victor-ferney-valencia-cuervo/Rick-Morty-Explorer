import { createRootRoute, Outlet } from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/router-devtools";
import { PageLayout } from "@/design-system/templates/PageLayout";

export const Route = createRootRoute({
  component: () => (
    <PageLayout>
      <Outlet />
      {import.meta.env.DEV && <TanStackRouterDevtools position="bottom-right" />}
    </PageLayout>
  ),
});
