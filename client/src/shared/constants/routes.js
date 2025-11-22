import { lazy } from "react"
//layouts 
const MainLayout = lazy(() => import("../../layout/main/MainLayout"))
const AuthLayout = lazy(() => import("../../layout/auth/AuthLayout"))
//routes
const LoginPage = lazy(() => import("../../pages/auth/login/LoginPage"))
const RegisterPage = lazy(() => import("../../pages/auth/register/RegisterPage"))
const HomePage = lazy(() => import("../../pages/home/HomePage"))
const DashboardPage = lazy(() => import("../../pages/dashboard/DashboardPage"))
const AppraisalsPage = lazy(() => import("../../pages/Appraisals/Appraisals"))
const AppraisalTemplatesPage = lazy(() => import("../../pages/AppraisalTemplates/AppraisalTemplates"))
const EnergyPointRulesPage = lazy(() => import("../../pages/EnergyPointRules/EnergyPointRules"))
const EnergyPointLogsPage = lazy(() => import("../../pages/EnergyPointLogs/EnergyPointLogs"))
const ManualReviewsPage = lazy(() => import("../../pages/ManualReviews/ManualReviews"))
const LeaderboardPage = lazy(() => import("../../pages/Leaderboard/Leaderboard"))
const routes = [
  {
    path: "/",
    element: MainLayout,
    children: [
      { path: "", element: HomePage },
      { path: "dashboard", element: DashboardPage },
      { path: "appraisal-templates", element: AppraisalTemplatesPage },
      { path: "appraisals", element: AppraisalsPage },
      { path: "energy-point-rules", element: EnergyPointRulesPage },
      { path: "energy-point-logs", element: EnergyPointLogsPage },
      { path: "manual-reviews", element: ManualReviewsPage },
      { path: "leaderboard", element: LeaderboardPage }
    ]
  },
  {
    path: "/auth",
    element: AuthLayout,
    children: [
      {
        path: "login", element: LoginPage
      },
      {
        path: "register", element: RegisterPage
      }
    ]
  },
]

export default routes
