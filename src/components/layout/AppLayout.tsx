import { Outlet, useLocation } from "react-router-dom";
import BatchSearchPage from "@/src/pages/BatchSearchPage";
import { BrandHeader } from "@/src/components/ui/BrandHeader";
import { Spinner } from "@/src/components/ui/Spinner";
import { useAppPreferences } from "@/src/hooks/useAppPreferences";

export default function AppLayout() {
  const settings = useAppPreferences();
  const { pathname } = useLocation();

  if (!settings) {
    return (
      <div className="flex h-screen w-screen items-center justify-center bg-background">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen w-screen overflow-hidden bg-background">
      {pathname === "/" ? (
        <BatchSearchPage />
      ) : (
        <>
          <BrandHeader />
          <main className="flex-1 min-h-0 overflow-y-auto">
            <Outlet />
          </main>
        </>
      )}
    </div>
  );
}
