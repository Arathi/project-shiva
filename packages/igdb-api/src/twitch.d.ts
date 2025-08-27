declare interface TwitchTokenRequest {
  client_id: string;
  client_secret: string;
  grant_type: "client_credentials";
}

declare interface TwitchTokenResponse {
  access_token: string;
  expires_in: number;
  token_type: "bearer";
}
