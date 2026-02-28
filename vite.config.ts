import { keycloakify } from "keycloakify/vite-plugin";
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from "node:path";
import tailwindcss from "@tailwindcss/vite";
// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(), 
    tailwindcss() , 
    keycloakify({
    themeName: "exchange-theme",
    accountThemeImplementation: "Single-Page",
    groupId: "com.exchange.keycloak",
    themeVersion: "1.0.0",
    startKeycloakOptions: {
      extensionJars: [
        "https://github.com/netzbegruenung/keycloak-mfa-plugins/releases/download/v26.5.3/netzbegruenung.enforce-mfa-v26.5.3.jar",
        "https://github.com/netzbegruenung/keycloak-mfa-plugins/releases/download/v26.5.3/netzbegruenung.sms-authenticator-v26.5.3.jar",
        "https://github.com/netzbegruenung/keycloak-mfa-plugins/releases/download/v26.5.3/netzbegruenung.app-authenticator-v26.5.3.jar",
        "https://github.com/mesutpiskin/keycloak-2fa-email-authenticator/releases/download/v26.1.1/keycloak-2fa-email-authenticator-v26.1.1.jar"
      ],
    },
    keycloakVersionTargets: {
           "22-to-25":false,
           "all-other-versions":"exchange-theme.jar"
        }
  })],
  resolve: {
        alias: {
            "@": path.resolve(__dirname, "src")
        }
      }
});