/**
 * WARNING: Before modifying this file, run the following command:
 * 
 * $ npx keycloakify own --path "login/pages/login-otp/Page.tsx"
 * 
 * This file is provided by @oussemasahbeni/keycloakify-login-shadcn version 250004.0.15.
 * It was copied into your repository by the postinstall script: `keycloakify sync-extensions`.
 */

/* eslint-disable */

import { Button } from "@/components/ui/button";
// import { FieldError } from "@/components/ui/field";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { Label } from "@/components/ui/label";

import { useI18n } from "@/login/i18n";
import { useKcContext } from "@/login/KcContext";
import { REGEXP_ONLY_DIGITS_AND_CHARS } from "input-otp";
// import { kcSanitize } from "keycloakify/lib/kcSanitize";
// import { useState } from "react";

import { assert } from "tsafe/assert";
import { Template } from "../../components/Template";
 
export function Page() {
    const { kcContext } = useKcContext();

    assert(kcContext.pageId === "login-telegram.ftl");
const { url,messagesPerField, maxAttemptsReached } = kcContext;
    const { msg } = useI18n();
const hasError = messagesPerField?.existsError("code");
 
    // const [isSubmitting, setIsSubmitting] = useState(false);
    return (
        <Template
            displayMessage={!messagesPerField.existsError("code")}
            headerNode={msg("telegramAuthTitle")}
        >

            <form
          id="kc-telegram-code-login-form"
          action={url.loginAction}
          method="post"
          // onSubmit={() => setDisabled(true)}
          className="space-y-6"
        >
          {/* OTP Input */}
          <div>
            <label
              htmlFor="emailCode"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              {msg("telegramAuthInstruction")}
            </label>
            <div className="space-y-2">
                    <Label htmlFor="otp" className="text-sm font-medium  block">
                        {msg("telegramAuthLabel")}
                    </Label>

            <div className="flex w-72 ">
               

                        <InputOTP
                            maxLength={6}
                            pattern={REGEXP_ONLY_DIGITS_AND_CHARS}
                           id="code"
                            name="code"
                            autoFocus
                        >
                            <InputOTPGroup>
                                <InputOTPSlot index={0} className="h-12 w-12 text-lg" />
                                <InputOTPSlot index={1} className="h-12 w-12 text-lg" />
                                <InputOTPSlot index={2} className="h-12 w-12 text-lg" />
                                <InputOTPSlot index={3} className="h-12 w-12 text-lg" />
                                <InputOTPSlot index={4} className="h-12 w-12 text-lg" />
                                <InputOTPSlot index={5} className="h-12 w-12 text-lg" />
                            </InputOTPGroup>
                        </InputOTP>
                    </div>


     

            {hasError && (
              <p
                id="input-error-otp-code"
                className="text-red-600 text-sm mt-2"
              >
                {messagesPerField.get("emailCode")}
              </p>
            )}
          </div>
          </div>

          {/* Buttons */}
          <div className="flex flex-col gap-3">

            {/* Login */}
            {!maxAttemptsReached && (
              
              <Button
                type="submit"
                name="login"
                value="true"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 rounded-lg transition"
              >
                {msg("doLogIn")}
              </Button>
            )}

            {/* Resend */}
            {/* <Button
              type="submit"
              name="resend"
              value="true"
              className={`w-full font-medium py-2.5 rounded-lg transition
                ${
                  maxAttemptsReached
                    ? "bg-blue-600 text-white hover:bg-blue-700"
                    : "bg-gray-200 text-gray-800 hover:bg-gray-300"
                }
              `}
            >
              {msg("resendCode")}
            </Button> */}

            {/* Cancel */}
            <button
              type="submit"
              name="cancel"
              value="true"
              className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2.5 rounded-lg transition"
            >
              {msg("doCancel")}
            </button>

          </div>
        </form>

          
        </Template>
    );
}
