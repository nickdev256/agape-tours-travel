const supabase = require("../config/supabase");

const getServices = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("services")
      .select(
        "id, title, description, image_url, icon, link_path"
      )
      .eq("is_published", true)
      .order("display_order", { ascending: true })
      .order("id", { ascending: true });

    if (error) throw error;

    return res.json({
      success: true,
      services: data,
    });
  } catch (error) {
    console.error("Get services error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to load services.",
    });
  }
};

module.exports = { getServices };