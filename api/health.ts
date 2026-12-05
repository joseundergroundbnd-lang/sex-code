interface ApiReq {
  method?: string;
}

interface ApiRes {
  status: (code: number) => ApiRes;
  json: (body: unknown) => void;
}

export default function handler(req: ApiReq, res: ApiRes) {
  if (req.method !== 'GET') {
    return res.status(405).json({error: 'Method not allowed'});
  }
  return res.status(200).json({
    ok: true,
    geminiConfigured: Boolean(
      process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== 'MY_GEMINI_API_KEY',
    ),
  });
}
