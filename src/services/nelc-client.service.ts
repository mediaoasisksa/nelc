import axios from "axios";
import { logger } from "../utils/logger";

const endpoint = process.env.NELC_LRS_ENDPOINT!;
const auth = `Basic ${process.env.NELC_AUTH_BASE64}`;

export async function sendToNELC(statement: any, retries = 3): Promise<any> {
  try {
    const response = await axios.post(endpoint, statement, {
      headers: {
        "Content-Type": "application/json",
        Authorization: auth
      },
      timeout: 10000
    });

    logger.info("NELC_SUCCESS", { statement });
    return response;
  } catch (err: any) {
    logger.error("NELC_ERROR", {
      error: err.message,
      response: err.response?.data,
      retriesLeft: retries
    });

    if (retries > 0) {
      await new Promise(res => setTimeout(res, 2000));
      return sendToNELC(statement, retries - 1);
    }

    throw err;
  }
}
