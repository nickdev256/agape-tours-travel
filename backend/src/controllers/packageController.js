const supabase = require("../config/supabase");

const COLUMNS = [
  "id",
  "title",
  "slug",
  "description",
  "duration",
  "price_ugx",
  "image_url",
  "icon",
  "transport_included",
  "tour_guide",
  "accommodation",
  "photography_stops",
  "featured",
  "is_published",
  "display_order",
].join(", ");

function validatePackage(body) {
  const title = String(body.title || "").trim();
  const slug = String(body.slug || "").trim().toLowerCase();
  const duration = String(body.duration || "").trim();
  const description = String(body.description || "").trim();
  const imageUrl = String(body.image_url || "").trim();
  const icon = String(body.icon || "paw").trim();
  const price = Number(body.price_ugx);
  const order = Number(body.display_order ?? 0);

  if (!title || title.length > 150) {
    return { error: "Enter a title of up to 150 characters." };
  }

  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    return { error: "Slug must contain lowercase letters, numbers and hyphens." };
  }

  if (!duration || duration.length > 100) {
    return { error: "Enter a duration of up to 100 characters." };
  }

  if (!Number.isSafeInteger(price) || price < 0) {
    return { error: "Enter a valid price in UGX." };
  }

  if (!Number.isSafeInteger(order) || order < 0) {
    return { error: "Display order must be a whole number of zero or more." };
  }

  if (!["paw", "water", "mountain", "globe", "crown"].includes(icon)) {
    return { error: "Select a valid icon." };
  }

  if (imageUrl) {
    try {
      const url = new URL(imageUrl);
      if (!["http:", "https:"].includes(url.protocol)) throw new Error();
    } catch {
      return { error: "Image URL must start with http:// or https://." };
    }
  }

  return {
    value: {
      title,
      slug,
      description: description || null,
      duration,
      price_ugx: price,
      image_url: imageUrl || null,
      icon,
      transport_included: body.transport_included === true,
      tour_guide: body.tour_guide === true,
      accommodation: body.accommodation === true,
      photography_stops: body.photography_stops === true,
      featured: body.featured === true,
      is_published: body.is_published === true,
      display_order: order,
    },
  };
}

function sendDatabaseError(res, error) {
  console.error("Package database error:", error);

  if (error.code === "23505") {
    return res.status(409).json({
      success: false,
      message: "That slug is already in use. Choose another.",
    });
  }

  return res.status(500).json({
    success: false,
    message: "Unable to save tour package.",
  });
}

async function getPackages(req, res) {
  try {
    const { data, error } = await supabase
      .from("tour_packages")
      .select(COLUMNS)
      .eq("is_published", true)
      .order("display_order", { ascending: true })
      .order("id", { ascending: true });

    if (error) throw error;

    return res.json({ success: true, packages: data || [] });
  } catch (error) {
    console.error("Get packages error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to load tour packages.",
    });
  }
}

async function getAdminPackages(req, res) {
  try {
    const { data, error } = await supabase
      .from("tour_packages")
      .select(COLUMNS)
      .order("display_order", { ascending: true })
      .order("id", { ascending: true });

    if (error) throw error;

    return res.json({ success: true, packages: data || [] });
  } catch (error) {
    console.error("Get CMS packages error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to load CMS packages.",
    });
  }
}

async function createPackage(req, res) {
  const parsed = validatePackage(req.body || {});

  if (parsed.error) {
    return res.status(400).json({ success: false, message: parsed.error });
  }

  const { data, error } = await supabase
    .from("tour_packages")
    .insert(parsed.value)
    .select(COLUMNS)
    .single();

  if (error) return sendDatabaseError(res, error);

  return res.status(201).json({ success: true, package: data });
}

async function updatePackage(req, res) {
  const parsed = validatePackage(req.body || {});

  if (parsed.error) {
    return res.status(400).json({ success: false, message: parsed.error });
  }

  const { data, error } = await supabase
    .from("tour_packages")
    .update(parsed.value)
    .eq("id", req.params.id)
    .select(COLUMNS)
    .maybeSingle();

  if (error) return sendDatabaseError(res, error);

  if (!data) {
    return res.status(404).json({
      success: false,
      message: "Package not found.",
    });
  }

  return res.json({ success: true, package: data });
}

async function deletePackage(req, res) {
  const { data, error } = await supabase
    .from("tour_packages")
    .delete()
    .eq("id", req.params.id)
    .select("id")
    .maybeSingle();

  if (error) return sendDatabaseError(res, error);

  if (!data) {
    return res.status(404).json({
      success: false,
      message: "Package not found.",
    });
  }

  return res.json({ success: true });
}

module.exports = {
  getPackages,
  getAdminPackages,
  createPackage,
  updatePackage,
  deletePackage,
};