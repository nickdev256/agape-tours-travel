const supabase = require("../config/supabase");

const subscribe = async (req, res) => {

  try {

    const { email } = req.body;

    if (!email) {

      return res.status(400).json({
        success: false,
        message: "Email address is required."
      });

    }

    const normalizedEmail = email
      .trim()
      .toLowerCase();

    // Check whether the email already exists
    const { data: existingSubscriber, error: searchError } =
      await supabase
        .from("newsletter_subscribers")
        .select("id, email, is_subscribed")
        .eq("email", normalizedEmail)
        .maybeSingle();

    if (searchError) {
      throw searchError;
    }

    // Existing subscriber
    if (existingSubscriber) {

      if (existingSubscriber.is_subscribed) {

        return res.status(409).json({
          success: false,
          message: "This email is already subscribed."
        });

      }

      // Re-subscribe an unsubscribed email
      const { error: updateError } = await supabase
        .from("newsletter_subscribers")
        .update({
          is_subscribed: true,
          subscribed_at: new Date().toISOString(),
          unsubscribed_at: null
        })
        .eq("id", existingSubscriber.id);

      if (updateError) {
        throw updateError;
      }

      return res.status(200).json({
        success: true,
        message: "Welcome back! You are subscribed again."
      });

    }

    // Create new subscriber
    const { data, error } = await supabase
      .from("newsletter_subscribers")
      .insert([
        {
          email: normalizedEmail,
          is_subscribed: true,
          subscribed_at: new Date().toISOString()
        }
      ])
      .select()
      .single();

    if (error) {
      throw error;
    }

    return res.status(201).json({
      success: true,
      message: "You have successfully subscribed!",
      subscriber: {
        id: data.id,
        email: data.email
      }
    });

  } catch (error) {

    console.error(
      "Newsletter subscription error:",
      error
    );

    return res.status(500).json({
      success: false,
      message: "Unable to subscribe at the moment. Please try again."
    });

  }

};

const getSubscribers = async (req, res) => {

  try {

    const { data, error } = await supabase
      .from("newsletter_subscribers")
      .select("*")
      .order("subscribed_at", {
        ascending: false
      });

    if (error) {
      throw error;
    }

    return res.status(200).json({
      success: true,
      count: data.length,
      subscribers: data
    });

  } catch (error) {

    console.error(
      "Get subscribers error:",
      error
    );

    return res.status(500).json({
      success: false,
      message: "Unable to retrieve subscribers."
    });

  }

};

module.exports = {
  subscribe,
  getSubscribers
};