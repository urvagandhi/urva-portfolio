import { verifyAdminSession } from './token.js';

/**
 * Server-side props resolver for the Outreach Telemetry Portal.
 * Enforces HTTP 404 status code cloaking for unauthenticated visitors.
 */
export async function getServerSideProps(context) {
  const { req, res } = context;
  const requirePasskey = process.env.REQUIRE_DASHBOARD_PASSKEY !== 'false' && Boolean(process.env.DASHBOARD_SECRET_KEY);
  const isAuth = !requirePasskey || verifyAdminSession(req);

  if (!isAuth && res) {
    res.statusCode = 404;
  }

  return {
    props: {
      initialAuth: Boolean(isAuth),
      requirePasskey
    }
  };
}
