/**
 * WARNING: Before modifying this file, run the following command:
 * 
 * $ npx keycloakify own --path "login/KcContext.ts"
 * 
 * This file is provided by @oussemasahbeni/keycloakify-login-shadcn version 250004.0.15.
 * It was copied into your repository by the postinstall script: `keycloakify sync-extensions`.
 */

/* eslint-disable */

import {
    type ExtendKcContext,
    createUseKcContext
} from "@keycloakify/login-ui/KcContext";
import type { KcEnvName, ThemeName } from "../kc.gen";

export type KcContextExtension = {
    themeName: ThemeName;
    properties: Record<KcEnvName, string> & {};
    // NOTE: Here you can declare more properties to extend the KcContext
    // See: https://docs.keycloakify.dev/faq-and-help/some-values-you-need-are-missing-from-in-kccontext
    client: {
        baseUrl?: string;
    };
    darkMode?: boolean;
};

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export type KcContextExtensionPerPage = {
    "enforce-mfa.ftl":{
        url: { loginAction: "#" },
        mfa: [
            {
            "enabled": true,
            "providerId": "email-authenticator-setup",
            "alias": "email-authenticator-setup",
            "id": "fe3fe4e1-551d-4a25-8868-c9e0954396e6",
            "priority": 1001,
            "defaultAction": false,
            "name": "Set up Email Authenticator",
            "config": {
            },
        },
        {
            "enabled": false,
            "providerId": "mobile_number_config",
            "alias": "mobile_number_config",
            "id": "a41e2fbc-ed13-459e-a5e8-77f19d940453",
            "priority": 1003,
            "defaultAction": true,
            "name": "Set up Mobile Number",
            "config": {
            },
        },
        {
            "enabled": true,
            "providerId": "CONFIGURE_TOTP",
            "alias": "CONFIGURE_TOTP",
            "id": "9d9f080d-d01d-41ec-998d-240cf5c08823",
            "priority": 10,
            "defaultAction": false,
            "name": "Configure OTP",
            "config": {
                "add-recovery-codes": "true",
                "max_auth_age": "300",
            },
        },
        //   { providerId: "otp" },
        //   { providerId: "webauthn" }
        ],
        isSetupOptional: boolean
    },

    "email-authenticator-setup.ftl":{
        url: { loginAction: "#" },
        message?: {
            summary: string;
        };
        isAppInitiatedAction?: boolean;
    },
    "email-authenticator-setup-form.ftl":{
        url: { loginAction: "#" },
            message: {
                summary?:string,
            },
            isAppInitiatedAction?: boolean
    },

    "email-code-form.ftl":{
       url: { loginAction: string };
            messagesPerField: {
            existsError: () => boolean
            };
            maxAttemptsReached?: boolean;
            auth: {
            showTryAnotherWayLink?: boolean,
            }
    },

    "mobile_number_form.ftl":{
        url: { loginAction: string };
        realm: { displayName: string };
        countryList?: {
            code: string;
            label: string;
        }[];
        mobileInputFieldPlaceholder?: string;
        
    },

    "login-sms.ftl":{
       url: { loginAction: string };
            messagesPerField: {
            existsError: () => boolean
            };
            maxAttemptsReached?: boolean;
            auth: {
            showTryAnotherWayLink?: boolean,
            }
    },
    "telegram_mobile_number_form.ftl":{
        url: { loginAction: string };
        realm: { displayName: string };
        countryList?: {
            code: string;
            label: string;
        }[];
        mobileInputFieldPlaceholder?: string;
        
    },

    "login-telegram.ftl":{
       url: { loginAction: string };
            messagesPerField: {
            existsError: () => boolean
            };
            maxAttemptsReached?: boolean;
            auth: {
            showTryAnotherWayLink?: boolean,
            }
    },


 
    
};

export type KcContext = ExtendKcContext<KcContextExtension, KcContextExtensionPerPage>;

export const { useKcContext, KcContextProvider } = createUseKcContext<KcContext>();
