import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config";

function getOAuthUrl() {
  const kimiAuthUrl = import.meta.env.VITE_KIMI_AUTH_URL;
  const appID = import.meta.env.VITE_APP_ID;
  const redirectUri = `${window.location.origin}/api/oauth/callback`;
  const state = btoa(redirectUri);

  const url = new URL(`${kimiAuthUrl}/api/oauth/authorize`);
  url.searchParams.set("client_id", appID);
  url.searchParams.set("redirect_uri", redirectUri);
  url.searchParams.set("response_type", "code");
  url.searchParams.set("scope", "profile");
  url.searchParams.set("state", state);

  return url.toString();
}

export default function Login() {
  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div
        className="absolute inset-0 z-0"
        style={{
          background: 'linear-gradient(135deg, #3E2723 0%, #1a1209 50%, #2E1A0F 100%)',
        }}
      />
      <div className="relative z-10 flex flex-col items-center gap-6">
        <div className="text-center">
          <img
            src="/images/logo.png"
            alt="Варим кофе и не только"
            className="w-24 h-24 mx-auto mb-4 drop-shadow-lg"
          />
          <h1 className="text-2xl font-medium text-[#FFF3E0] mb-2">
            {siteConfig.title}
          </h1>
          <p className="text-sm text-[#D7CCC8] max-w-xs">
            {siteConfig.description}
          </p>
        </div>
        <Card className="w-full max-w-sm bg-[#3E2723]/80 border-[#D7CCC8]/20 backdrop-blur-sm">
          <CardHeader className="text-center">
            <CardTitle className="text-[#FFF3E0] text-lg">Добро пожаловать</CardTitle>
          </CardHeader>
          <CardContent>
            <Button
              className="w-full bg-[#B71C1C] hover:bg-[#8e1515] text-white"
              size="lg"
              onClick={() => {
                window.location.href = getOAuthUrl();
              }}
            >
              Войти через Kimi
            </Button>
          </CardContent>
        </Card>
        <p className="text-xs text-[#D7CCC8]/60 text-center max-w-xs">
          Войдите, чтобы сохранять заметки о кофе, меню и рецепты
        </p>
      </div>
    </div>
  );
}
