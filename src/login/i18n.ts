/**
 * WARNING: Before modifying this file, run the following command:
 * 
 * $ npx keycloakify own --path "login/i18n.ts"
 * 
 * This file is provided by @oussemasahbeni/keycloakify-login-shadcn version 250004.0.15.
 * It was copied into your repository by the postinstall script: `keycloakify sync-extensions`.
 */

/* eslint-disable */

import { i18nBuilder } from "@keycloakify/login-ui/i18n";
import type { ThemeName } from "../kc.gen";


/** @see: https://docs.keycloakify.dev/features/i18n */
const { I18nProvider, useI18n } = i18nBuilder
    .withThemeName<ThemeName>()
    .withCustomTranslations({
        en: {
            welcomeMessage:
                "Welcome to Acme inc - Your gateway to seamless planning and organization.",
            loginAccountTitle: "Login to your account",
            registerTitle: "Register a new account",
            email: "Email",
            enterCredentials: "Enter your credentials below to login",
            noAccount: "Don't have an account?",
            doRegister: "Sign up",
            "organization.selectTitle": "Choose Your Organization",
            "organization.pickPlaceholder": "Pick an organization to continue",
            loginChooseMfa: "Choose your authentication method",
            skipSetup: "Skip setup",

            "email-authenticator-setup=":"Set up Email Authenticator",
            "email-authenticator-setup-help-text":"Enter the verification code sent to your email address.",
            "mobile_number_config":"Mobile Number",
            "mobile_number_config-help-text": "Enter your mobile phone number to receive a verification code.",
    "CONFIGURE_TOTP":"TOTP App",
            "CONFIGURE_TOTP-help-text":
    "Scan the QR code with your authenticator app or enter the secret key manually.",
    "webauthn-register":"Security Key or Passkey",
            "webauthn-register-help-text":
    "Use your security key or device to register a passkey for your account.",




    resendCode: "Resend Code",
    emailOtpForm: "Please enter the six digit code that was delivered to your email.",
    emailCodeSubject: "{0} access code",
    emailCodeBody: "Access code: {0}.\n\nThis code will expire within {1} seconds.",

"email-authenticator-display-name": "Email Authenticator",
"email-authenticator-help-text": "Receive a one-time verification code by email.",
"requiredAction.email-authenticator-setup": "Set up Email Authenticator",
"email-authenticator-setup-title": "Set up Email Authenticator",
"email-authenticator-setup-description": "Use this option to receive one-time verification codes via email during sign-in.",
"email-authenticator-setup-button": "Enable Email Authenticator",
"email-authenticator-setup-cancelled": "Email authenticator setup cannot be cancelled.",
"email-authenticator-setup-error": "We couldn't enable Email Authenticator. Try again or contact support.",
"email-authenticator-setup-missing-email": "Add an email address to your account before enabling Email Authenticator.",
"email-authenticator-resend-cooldown": "Please wait {0} seconds before requesting a new code.",
"email-authenticator-setup-verify-title": "Verify your email",
"email-authenticator-setup-verify-description": "Enter the verification code sent to your email address.",
"email-authenticator-setup-verify-button": "Verify",
"email-authenticator-setup-send-error": "Failed to send verification email. Please try again.",
"email-authenticator-setup-code-expired": "The verification code has expired. Please request a new one.",
"email-authenticator-setup-code-invalid": "The verification code is incorrect. Please try again.",
"email-authenticator-setup-code-missing": "Please enter the verification code.",
"email-authenticator-setup-too-many-attempts": "Too many incorrect attempts. Please request a new code.",

smsAuthText:"Your SMS code is %1$s and is valid for %2$d minutes.",

smsAuthTitle:"SMS Code",
smsAuthLabel:"SMS Code",
smsAuthInstruction:"Enter the code we sent to your device.",

smsAuthSmsNotSent:"The SMS could not be sent, because of {0}",
smsAuthCodeExpired:"The SMS code has expired.",
smsAuthCodeInvalid:"Invalid SMS code entered, please enter it again.",

smsPhoneNumberTitle:"Please enter your phone number",
smsPhoneNumberLabel:"Phone Number",
smsPhoneNumberInstructions:"Enter the phone number, including your country code, for 2FA SMS Authentication.",

smsPhoneUpdate:"Receive a one time code via SMS on your phone.",
smsAuthenticator:"SMS Authenticator",



telegramAuthText:"Your telegram code is %1$s and is valid for %2$d minutes.",

telegramAuthTitle:"Telegram Code",
telegramAuthLabel:"Telegram Code",
telegramAuthInstruction:"Enter the code we sent to your device.",

telegramAuthtelegramNotSent:"The telegram could not be sent, because of {0}",
telegramAuthCodeExpired:"The telegram code has expired.",
telegramAuthCodeInvalid:"Invalid telegram code entered, please enter it again.",

telegramPhoneNumberTitle:"Please enter your phone number",
telegramPhoneNumberLabel:"Phone Number",
telegramPhoneNumberInstructions:"Enter the phone number, including your country code, for 2FA telegram Authentication.",

telegramPhoneUpdate:"Receive a one time code via telegram on your phone.",
telegramAuthenticator:"telegram Authenticator",


doSubmitMobile:"Get SMS Code",

numberFormatFailedToParse:"Failed to parse the phone number, please enter it again.",
numberFormatNoMatchingFilters:"Phone number format is not allowed. Please use a regular mobile or fixed line number.",
numberFormatNumberInvalid:"Phone number invalid, please enter it again.",

"mobile-number-display-name":"SMS Authenticator",

        },
        ar: {
            welcomeMessage: "مرحبًا بك في Acme inc - بوابتك إلى التخطيط والتنظيم السلس.",
            loginAccountTitle: "تسجيل الدخول  إلى حسابك",
            registerTitle: "تسجيل حساب جديد",
            email: "البريد الإلكتروني",
            enterCredentials: "أدخل بيانات الاعتماد الخاصة بك أدناه لتسجيل الدخول",
            doRegister: "إنشاء حساب",
            noAccount: "ليس لديك حساب؟",
            "organization.selectTitle": "اختر مؤسستك",
            "organization.pickPlaceholder": "اختر مؤسسة للمتابعة",
            loginChooseMfa: "Choose your authentication method",
            skipSetup: "Skip setup",
            "email-authenticator-setup=":"Set up Email Authenticator",
            "email-authenticator-setup-help-text":"Enter the verification code sent to your email address.",
            "mobile_number_config":"Mobile Number",
            "mobile_number_config-help-text": "Enter your mobile phone number to receive a verification code.",
    "CONFIGURE_TOTP":"TOTP App",
            "CONFIGURE_TOTP-help-text":
    "Scan the QR code with your authenticator app or enter the secret key manually.",
    "webauthn-register":"Security Key or Passkey",
            "webauthn-register-help-text":
    "Use your security key or device to register a passkey for your account.",
    resendCode: "Resend Code",
    emailOtpForm: "Please enter the six digit code that was delivered to your email.",
    emailCodeSubject: "{0} access code",
    emailCodeBody: "Access code: {0}.\n\nThis code will expire within {1} seconds.",

"email-authenticator-display-name": "Email Authenticator",
"email-authenticator-help-text": "Receive a one-time verification code by email.",
"requiredAction.email-authenticator-setup": "Set up Email Authenticator",
"email-authenticator-setup-title": "Set up Email Authenticator",
"email-authenticator-setup-description": "Use this option to receive one-time verification codes via email during sign-in.",
"email-authenticator-setup-button": "Enable Email Authenticator",
"email-authenticator-setup-cancelled": "Email authenticator setup cannot be cancelled.",
"email-authenticator-setup-error": "We couldn't enable Email Authenticator. Try again or contact support.",
"email-authenticator-setup-missing-email": "Add an email address to your account before enabling Email Authenticator.",
"email-authenticator-resend-cooldown": "Please wait {0} seconds before requesting a new code.",
"email-authenticator-setup-verify-title": "Verify your email",
"email-authenticator-setup-verify-description": "Enter the verification code sent to your email address.",
"email-authenticator-setup-verify-button": "Verify",
"email-authenticator-setup-send-error": "Failed to send verification email. Please try again.",
"email-authenticator-setup-code-expired": "The verification code has expired. Please request a new one.",
"email-authenticator-setup-code-invalid": "The verification code is incorrect. Please try again.",
"email-authenticator-setup-code-missing": "Please enter the verification code.",
"email-authenticator-setup-too-many-attempts": "Too many incorrect attempts. Please request a new code.",


smsAuthText:"Your SMS code is %1$s and is valid for %2$d minutes.",

smsAuthTitle:"SMS Code",
smsAuthLabel:"SMS Code",
smsAuthInstruction:"Enter the code we sent to your device.",

smsAuthSmsNotSent:"The SMS could not be sent, because of {0}",
smsAuthCodeExpired:"The SMS code has expired.",
smsAuthCodeInvalid:"Invalid SMS code entered, please enter it again.",

smsPhoneNumberTitle:"Please enter your phone number",
smsPhoneNumberLabel:"Phone Number",
smsPhoneNumberInstructions:"Enter the phone number, including your country code, for 2FA SMS Authentication.",

smsPhoneUpdate:"Receive a one time code via SMS on your phone.",
smsAuthenticator:"SMS Authenticator",


telegramAuthText:"Your telegram code is %1$s and is valid for %2$d minutes.",

telegramAuthTitle:"Telegram Code",
telegramAuthLabel:"Telegram Code",
telegramAuthInstruction:"Enter the code we sent to your device.",

telegramAuthtelegramNotSent:"The telegram could not be sent, because of {0}",
telegramAuthCodeExpired:"The telegram code has expired.",
telegramAuthCodeInvalid:"Invalid telegram code entered, please enter it again.",

telegramPhoneNumberTitle:"Please enter your phone number",
telegramPhoneNumberLabel:"Phone Number",
telegramPhoneNumberInstructions:"Enter the phone number, including your country code, for 2FA telegram Authentication.",

telegramPhoneUpdate:"Receive a one time code via telegram on your phone.",
telegramAuthenticator:"Telegram Authenticator",

doSubmitMobile:"Get SMS Code",

numberFormatFailedToParse:"Failed to parse the phone number, please enter it again.",
numberFormatNoMatchingFilters:"Phone number format is not allowed. Please use a regular mobile or fixed line number.",
numberFormatNumberInvalid:"Phone number invalid, please enter it again.",

"mobile-number-display-name":"SMS Authenticator",

        },
    
    })
    .build();

export { I18nProvider, useI18n };
