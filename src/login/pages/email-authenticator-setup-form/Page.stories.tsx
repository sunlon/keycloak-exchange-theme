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

const { KcPageStory } = createKcPageStory({ pageId: "email-authenticator-setup-form.ftl" });

const meta = {
    title: "login/email-authenticator-setup-form.ftl",
    component: KcPageStory
} satisfies Meta<typeof KcPageStory>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        kcContext: {
            url: { loginAction: "#" },
            message: {
                summary: "An error occurred while setting up the email authenticator. Please try again.",
            },
            isAppInitiatedAction: true
        }
    }
};

export const WithDifferentAuthenticationMethods: Story = {
    args: {
        kcContext: {
            url: { loginAction: "#" },
            message: {
                summary: "An error occurred while setting up the email authenticator. Please try again.",
            },
            isAppInitiatedAction: true
        }
    }
};

export const WithRealmTranslations: Story = {
    args: {
        kcContext: {
            url: { loginAction: "#" },
            message: {
                summary: "An error occurred while setting up the email authenticator. Please try again.",
            },
            isAppInitiatedAction: true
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
            message: {
                summary: "An error occurred while setting up the email authenticator. Please try again.",
            },
            isAppInitiatedAction: true
        }
    }
};
