const supabase = require("../config/supabase");

async function requireAdmin(req, res, next) {
  try {
    const match = /^Bearer\s+(.+)$/i.exec(
      req.headers.authorization || ""
    );

    if (!match) {
      return res.status(401).json({
        success: false,
        message: "Please sign in.",
      });
    }

    const { data: authData, error: authError } =
      await supabase.auth.getUser(match[1]);

    if (authError || !authData?.user) {
      return res.status(401).json({
        success: false,
        message: "Your session is invalid or has expired.",
      });
    }

    const { data: admin, error: lookupError } = await supabase
      .from("cms_admins")
      .select("user_id, status")
      .eq("user_id", authData.user.id)
      .maybeSingle();

    if (lookupError) throw lookupError;

    if (admin?.status !== "active") {
      return res.status(403).json({
        success: false,
        message: "Your CMS account is pending approval.",
      });
    }

    req.admin = {
      id: authData.user.id,
      email: authData.user.email,
    };

    next();
  } catch (error) {
    console.error("Admin verification error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to verify admin access.",
    });
  }
}

module.exports = requireAdmin;