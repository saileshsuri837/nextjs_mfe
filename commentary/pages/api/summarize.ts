import type { NextApiRequest, NextApiResponse } from "next";

type ResponseData = {
  summary?: string;
  error?: string;
};

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<ResponseData>
) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  return res.status(200).json({
    summary: `[DEMO MODE] Sarcastic Summary: Oh wow, ANOTHER incredible cricket moment! How THRILLING! *yawns sarcastically* The batting team is doing what batting teams do - batting. Revolutionary stuff here folks!`
  });
}
