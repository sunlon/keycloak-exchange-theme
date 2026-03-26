/**
 * WARNING: Before modifying this file, run the following command:
 * 
 * $ npx keycloakify own --path "login/mocks/getKcContextMock.ts"
 * 
 * This file is provided by @oussemasahbeni/keycloakify-login-shadcn version 250004.0.15.
 * It was copied into your repository by the postinstall script: `keycloakify sync-extensions`.
 */

/* eslint-disable */

import { createGetKcContextMock } from "@keycloakify/login-ui/KcContext/getKcContextMock";
import { kcEnvDefaults, themeNames } from "../../kc.gen";
import type { KcContextExtension, KcContextExtensionPerPage } from "../KcContext";

const kcContextExtension: KcContextExtension = {
    themeName: themeNames[0],
    client: {
        baseUrl: "https://my-theme.keycloakify.dev"
    },
    darkMode: true,
    properties: {
        ...kcEnvDefaults
    }
};
const kcContextExtensionPerPage: KcContextExtensionPerPage = {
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
        ],
        isSetupOptional: true
    },
    "email-authenticator-setup.ftl":{
        url: { loginAction: "#" },
            message: {
                summary: "An error occurred while setting up the email authenticator. Please try again.",
            },
            isAppInitiatedAction: true
    },

    "email-authenticator-setup-form.ftl":{
        url: { loginAction: "#" },
            message: {
                summary: "An error occurred while setting up the email authenticator. Please try again.",
            },
            isAppInitiatedAction: true
    },
    "email-code-form.ftl":{
        url: {
                loginAction: "/login-action"
            },
            messagesPerField: {
                existsError: () => false
            },
            maxAttemptsReached: false,
            auth: {
            showTryAnotherWayLink: true,
            }
    },

    "mobile_number_form.ftl":{
        url: { loginAction: "/login-action" },
        realm: { displayName: "Test Realm" },
        countryList: [],
        mobileInputFieldPlaceholder: "Enter your mobile number",
    
    },


    "login-sms.ftl":{
        url: {
                loginAction: "/login-action"
            },
            messagesPerField: {
                existsError: () => false
            },
            maxAttemptsReached: false,
            auth: {
            showTryAnotherWayLink: true,
            }
    },

    "telegram_mobile_number_form.ftl":{
        url: { loginAction: "/login-action" },
        realm: { displayName: "Test Realm" },
        countryList: [],
        mobileInputFieldPlaceholder: "Enter your mobile number",
    
    },

    "login-telegram.ftl":{
        url: {
                loginAction: "/login-action"
            },
            messagesPerField: {
                existsError: () => false
            },
            maxAttemptsReached: false,
            auth: {
            showTryAnotherWayLink: true,
            }
    },

    
};

export const { getKcContextMock } = createGetKcContextMock({
    kcContextExtension,
    kcContextExtensionPerPage,
    overrides: {},
    overridesPerPage: {}
});
