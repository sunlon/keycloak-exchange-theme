/**
 * WARNING: Before modifying this file, run the following command:
 * 
 * $ npx keycloakify own --path "login/pages/select-authenticator/Page.stories.tsx"
 * 
 * This file is provided by @keycloakify/login-ui-storybook version 250004.2.0.
 * It was copied into your repository by the postinstall script: `keycloakify sync-extensions`.
 */

/* eslint-disable */

import { createKcPageStory, type Meta, type StoryObj } from "../../mocks/KcPageStory";

const { KcPageStory } = createKcPageStory({ pageId: "enforce-mfa.ftl" });

const meta = {
    title: "login/enforce-mfa.ftl",
    component: KcPageStory
} satisfies Meta<typeof KcPageStory>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        kcContext: {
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
        isSetupOptional: false
        }
    }
};

export const WithDifferentAuthenticationMethods: Story = {
    args: {
        kcContext: {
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
        }
    }
};

export const WithRealmTranslations: Story = {
    args: {
        kcContext: {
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
        }
    }
};

/**
 * WithoutAuthenticationSelections:
 * - Purpose: Tests when no authentication methods are available for selection.
 * - Scenario: The component renders without any authentication options, providing a default message or fallback.
 * - Key Aspect: Ensures that the component gracefully handles the absence of available authentication methods.
 */
export const WithoutAuthenticationSelections: Story = {
    args: {
        kcContext: {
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
        }
    }
};
