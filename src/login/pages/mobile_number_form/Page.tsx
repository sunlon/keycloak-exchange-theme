/**
 * WARNING: Before modifying this file, run the following command:
 * 
 * $ npx keycloakify own --path "login/pages/login-otp/Page.tsx"
 * 
 * This file is provided by @oussemasahbeni/keycloakify-login-shadcn version 250004.0.15.
 * It was copied into your repository by the postinstall script: `keycloakify sync-extensions`.
 */

/* eslint-disable */

// import { Button } from "@/components/ui/button";
// import { FieldError } from "@/components/ui/field";


import { useI18n } from "@/login/i18n";
import { useKcContext } from "@/login/KcContext";

// import { kcSanitize } from "keycloakify/lib/kcSanitize";
// import { useState } from "react";

import { assert } from "tsafe/assert";
import { Template } from "../../components/Template";
import { useState } from "react";
 
export function Page() {
    const { kcContext } = useKcContext();

    assert(kcContext.pageId === "mobile_number_form.ftl");
const { url,
    
    countryList,
    mobileInputFieldPlaceholder } = kcContext;
    const { msg } = useI18n();
   const [disabled, setDisabled] = useState(false);
    // const [isSubmitting, setIsSubmitting] = useState(false);
    return (
        <Template
            // displayMessage={!messagesPerField.existsError("emailCode")}
            headerNode={msg("smsAuthenticator")}
        >

        
      <div className="w-full max-w-md bg-white  ">

        {/* Header */}
        {/* <h1 className="text-2xl font-semibold text-gray-800 text-center mb-4">
          {msg("smsPhoneNumberTitle", realm.displayName)}
        </h1> */}

        {/* Info */}
        <p className="text-sm text-gray-600 text-center mb-6">
          {msg("smsPhoneNumberInstructions")}
        </p>

        {/* Form */}
        <form
          id="kc-sms-code-login-form"
          action={url.loginAction}
          method="post"
          onSubmit={() => setDisabled(true)}
          className="space-y-6"
        >
          {/* Phone Label */}
          <div>
            <label
              htmlFor="code"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              {msg("smsPhoneNumberLabel")}
            </label>

            <div className="flex gap-2">
              {/* Country Select */}
              {countryList && countryList.length > 0 && (
                <select
                 id="country-code-select" name="country_code"
                  className="border border-gray-300 rounded-lg px-2 py-2 text-sm focus:ring-2 focus:ring-blue-300"
                >
                  {countryList.map((country: any) => (
                    <option key={country.code} value={country.code}>
                      {country.label}
                    </option>
                  ))}
                </select>
              )}

              {/* Phone Input */}
              <input
                type="tel"
                id="code"
  name="mobile_number"
  pattern="^\+?[0-9]{8,15}$"
                placeholder={mobileInputFieldPlaceholder ?? ""}
                autoFocus
            
                className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-300 outline-none"
              />
            </div>
          </div>

          {/* Back + Submit */}
          <div className="flex flex-col gap-4">

            <a
              href="/"
              className="text-sm text-gray-500 hover:text-blue-600 text-center underline"
            >
              {msg("backToApplication")}
            </a>

            <button
              type="submit"
              name="phonenumber"
         value="true"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 rounded-lg transition disabled:opacity-60"
              disabled={disabled}
            >
              {msg("doSubmitMobile")}
            </button>

          </div>
        </form>
      </div>
    

            

            
        </Template>
    );
}
