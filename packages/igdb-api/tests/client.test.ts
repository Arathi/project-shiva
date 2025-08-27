import { config as dotenvConfig } from "dotenv";
import { describe, expect, test } from "vitest";
import dayjs from "dayjs";
import { Client } from "../src";

describe("IGDB客户端测试", async () => {
  dotenvConfig();

  const CLIENT_ID = process.env.CLIENT_ID ?? "";
  const CLIENT_SECRET = process.env.CLIENT_SECRET ?? "";
  const HTTPS_PROXY = process.env.HTTPS_PROXY;

  console.info(`CLIENT_ID = ${CLIENT_ID}`);
  console.info(`CLIENT_SECRET = ${CLIENT_SECRET}`);
  console.info(`HTTPS_PROXY = ${HTTPS_PROXY}`);

  const client = new Client({
    clientId: CLIENT_ID,
    clientSecret: CLIENT_SECRET,
    proxy: HTTPS_PROXY,
  });

  test("获取 Twitch access token", async () => {
    const { token, expiredAt } = await client.generateTwitchToken();
    const expiredFormatted = dayjs(expiredAt).format("YYYY-MM-DD HH:mm:ss.SSS");
    console.info(`token = ${token}`);
    console.info(`过期时间 = ${expiredAt} (${expiredFormatted})`);
  });
});
