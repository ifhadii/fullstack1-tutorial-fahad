import { BrowserRouter, Route, Routes } from "react-router-dom"
import routes from "@constants/routes";
import { Suspense } from "react";

function renderRoutes(routeArray) {
  return routeArray.map((route, index) => {
    const Element = route.element;
    if (route.children) {
      return (
        <Route key={index} path={route.path} element={<Element />}>
          {renderRoutes(route.children)}
        </Route>
      );
    }
    return <Route key={index} path={route.path} element={<Element />} />;
  });
}

const RouteProvider = () => {
  return (
    <BrowserRouter>
      <Suspense fallback={<div>Loading...</div>}>
        <Routes>
          {renderRoutes(routes)}
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}

export default RouteProvider
