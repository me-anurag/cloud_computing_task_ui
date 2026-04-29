export const config = {
  api: {
    bodyParser: false,
  },
};

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const response = await fetch("http://16.171.250.14/upload", {
      method: "POST",
      headers: {
        "content-type": req.headers["content-type"],
      },
      body: req,
      duplex: "half"
    });

    const data = await response.json();

    return res.status(200).json(data);

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      error: "Failed to connect backend"
    });
  }
}