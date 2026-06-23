import crypto from "crypto";

export const verifyHmac = (payload: object, signature: string) => {
  const expected = crypto
    .createHmac("sha256", process.env.WEBHOOK_SECRET!)
    .update(JSON.stringify(payload))
    .digest("hex");

  return expected === signature;
};
