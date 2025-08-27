import { fetch, ProxyAgent } from "undici";

export interface Options {
  /**
   * client_id
   */
  clientId: string;

  /**
   * client_secret
   */
  clientSecret: string;

  /**
   * access_token
   */
  token?: string;

  /**
   * 过期时间
   */
  expiredAt?: number;

  /**
   * 代理服务器连接信息
   */
  proxy?: string;
}

export interface TwitchToken {
  /**
   * access_token
   */
  token: string;

  /**
   * 登录时间戳（毫秒） + expires_in * 1000
   */
  expiredAt: number;
}

export class Client {
  /**
   * client_id
   */
  clientId: string;

  /**
   * client_secret
   */
  clientSecret: string;

  /**
   * Twitch Token
   */
  twitchToken?: TwitchToken;

  /**
   * 代理服务器
   */
  dispatcher?: ProxyAgent;

  constructor({ clientId, clientSecret, token, expiredAt, proxy }: Options) {
    this.clientId = clientId;
    this.clientSecret = clientSecret;
    if (token !== undefined && expiredAt !== undefined) {
      this.twitchToken = {
        token,
        expiredAt,
      } satisfies TwitchToken;
    }
    if (proxy !== undefined) {
      this.dispatcher = new ProxyAgent(proxy);
    }
  }

  /**
   * accessToken剩余时间
   */
  get expiresIn(): number {
    if (this.twitchToken === undefined) {
      return 0;
    }
    return this.twitchToken.expiredAt - Date.now().valueOf();
  }

  /**
   * 调用 twitch 接口生成 accessToken
   *
   * @returns
   */
  async generateTwitchToken(): Promise<TwitchToken> {
    const url = "https://id.twitch.tv/oauth2/token";
    const params = new URLSearchParams({
      client_id: this.clientId,
      client_secret: this.clientSecret,
      grant_type: "client_credentials",
    } satisfies TwitchTokenRequest);

    const resp = await fetch(url, {
      method: "POST",
      body: params,
      dispatcher: this.dispatcher,
    });

    const body = (await resp.json()) as TwitchTokenResponse;
    console.debug("登录完成，响应报文：", body);

    const { access_token: token, expires_in } = body;
    const expiredAt = Date.now().valueOf() + expires_in * 1000;

    this.twitchToken = {
      token,
      expiredAt,
    } satisfies TwitchToken;

    return this.twitchToken;
  }

  async ensureAccessToken(): Promise<string> {
    if (this.twitchToken !== undefined && this.expiresIn > 60000) {
      return this.twitchToken.token;
    }
    const { token } = await this.generateTwitchToken();
    return token;
  }

  async search<T>(endpoint: string, query: string = ""): Promise<T[]> {
    const accessToken = await this.ensureAccessToken();

    const url = `https://api.igdb.com/v4/${endpoint}`;
    const headers = {
      Authorization: `Bearer ${accessToken}`,
      "Client-ID": this.clientId,
    };

    const resp = await fetch(url, {
      method: "POST",
      headers,
      body: query,
    });

    const body = (await resp.json()) as T[];
    return body;
  }
}
