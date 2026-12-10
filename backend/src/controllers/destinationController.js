const supabase = require("../config/supabase");

const getDestinations = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("destinations")
      .select(
        "id, name, slug, image_url, location, short_description, description, category, icon"
      )
      .order("name", { ascending: true });

    if (error) throw error;

    return res.status(200).json({
      success: true,
      destinations: data,
    });
  } catch (error) {
    console.error("Get destinations error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to load destinations.",
    });
  }
};

const getDestinationBySlug = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("destinations")
      .select("*")
      .eq("slug", req.params.slug)
      .maybeSingle();

    if (error) throw error;

    if (!data) {
      return res.status(404).json({
        success: false,
        message: "Destination not found.",
      });
    }

    return res.status(200).json({
      success: true,
      destination: data,
    });
  } catch (error) {
    console.error("Get destination error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to load this destination.",
    });
  }
};

module.exports = {
  getDestinations,
  getDestinationBySlug,
};